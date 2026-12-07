import { urutkanFilm } from "../src/strategies/sortingStrategy.js";

const daftarFilm = [
  { title: "Film A", release_date: "2000-01-01" },
  { title: "Film B", release_date: "1995-01-01" },
  { title: "Film C", release_date: "2010-01-01" },
  { title: "Film D", release_date: "1990-01-01" },
];

console.log("=== Pengujian Strategy Pattern ===");

// Ascending
const hasilNaik = urutkanFilm(
  daftarFilm,
  "selection",
  { order: "asc" }
);

console.log("\nAscending:");
console.log(
  hasilNaik.sortedMovies.map((film) => film.release_date)
);

// Descending
const hasilTurun = urutkanFilm(
  daftarFilm,
  "selection",
  { order: "desc" }
);

console.log("\nDescending:");
console.log(
  hasilTurun.sortedMovies.map((film) => film.release_date)
);

// Metrik
console.log("\nMetrik:");
console.log(hasilNaik.metrics);

// Pengujian algoritma yang belum ada
console.log("\nPengujian Quick Sort:");

try {
  urutkanFilm(daftarFilm, "quick");
} catch (error) {
  console.log(error.message);
}