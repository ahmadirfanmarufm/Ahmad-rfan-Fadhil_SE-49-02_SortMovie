import { runBenchmark } from "./benchmarkRunner.js";
import { getTheoreticalAnalysis } from "./theoreticalAnalysis.js";

export function getBenchmarkData(ukuranData) {
    const experimentalResults = runBenchmark(ukuranData);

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