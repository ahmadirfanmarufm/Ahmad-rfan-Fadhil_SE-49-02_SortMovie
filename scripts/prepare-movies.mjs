
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, "../data/movies_metadata.csv");

const outputDirectory = path.join(__dirname, "../public/data");

const outputPath = path.join(outputDirectory, "movies.json");

function parseCSV(content) {
  const rows = [];
  let row = [];
  let field = "";
  let insideQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const char = content[i];

    if (insideQuotes) {
      if (char === '"') {
        if (content[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          insideQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      insideQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function isValidReleaseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value);
}

function parseGenres(value) {
  if (!value) return [];

  try {
    const genres = JSON.parse(value);

    if (!Array.isArray(genres)) {
      return [];
    }

    return genres
      .filter((genre) => genre && genre.name)
      .map((genre) => genre.name);
  } catch {
    return [];
  }
}

function prepareMovies(rows) {
  const headers = rows[0].map((header) => header.trim());

  const titleIndex = headers.indexOf("title");
  const originalTitleIndex = headers.indexOf("original_title");
  const idIndex = headers.indexOf("id");
  const releaseDateIndex = headers.indexOf("release_date");
  const genresIndex = headers.indexOf("genres");
  const popularityIndex = headers.indexOf("popularity");
  const posterIndex = headers.indexOf("poster_path");
  const overviewIndex = headers.indexOf("overview");

  const movies = [];

  let invalidDates = 0;
  let missingTitles = 0;

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];

    const releaseDate = row[releaseDateIndex]?.trim() ?? "";

    if (!isValidReleaseDate(releaseDate)) {
      invalidDates++;
      continue;
    }

    const title = row[titleIndex]?.trim() || row[originalTitleIndex]?.trim() || "";

    if (!title) {
      missingTitles++;
      continue;
    }

    const rawPopularity = row[popularityIndex]?.trim() ?? "";
    const parsedPopularity = Number(rawPopularity);

    const id = row[idIndex]?.trim() || "unknown";

    movies.push({
      recordKey: `${id}-${i}`,
      id,
      title,
      release_date: releaseDate,
      genres: parseGenres(row[genresIndex]),
      popularity: Number.isFinite(parsedPopularity)
        ? parsedPopularity
        : null,
      poster_path: row[posterIndex]?.trim() || null,
      overview: row[overviewIndex]?.trim() || "",
    });
  }

  return {
    movies,
    invalidDates,
    missingTitles,
  };
}

function main() {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Dataset not found: ${inputPath}`);
  }

  console.log("Reading movie dataset...");

  const content = fs.readFileSync(inputPath, "utf8");
  const rows = parseCSV(content);

  console.log("Preparing movie records...");

  const result = prepareMovies(rows);

  fs.mkdirSync(outputDirectory, { recursive: true });

  fs.writeFileSync(
    outputPath,
    JSON.stringify(result.movies),
    "utf8"
  );

  console.log("\nDataset preparation completed.");
  console.log(`Original records: ${rows.length - 1}`);
  console.log(`Valid movies: ${result.movies.length}`);
  console.log(`Invalid release dates: ${result.invalidDates}`);
  console.log(`Missing titles: ${result.missingTitles}`);
  console.log(`Output: ${outputPath}`);
}

main();
