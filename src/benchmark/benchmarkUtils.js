
import { runBenchmark } from "./benchmarkRunner.js";
import { getTheoreticalAnalysis } from "./theoreticalAnalysis.js";

export async function getBenchmarkData(ukuranData) {
    const response = await fetch("/data/movies.json");

    if (!response.ok) {
        throw new Error(`Gagal mengambil dataset film. HTTP ${response.status}.`);
    }

    const sourceMovies = await response.json();

    if (!Array.isArray(sourceMovies) || sourceMovies.length === 0) {
        throw new Error("Dataset film asli tidak valid atau kosong.");
    }

    const experimentalResults = runBenchmark(ukuranData, sourceMovies);

    return experimentalResults.map((result) => {
        const theoretical = getTheoreticalAnalysis(
            result.ukuran,
            result.kasus
        );

        return {
            ...result,
            theoretical: {
                selection: theoretical.selection,
                quick: theoretical.quick,
            },
        };
    });
}
