
import { runBenchmark } from "../src/benchmark/benchmarkRunner.js";

const ukuranData = [
    100, 200, 400, 600, 800, 1000, 2000, 5000
];

const hasil = runBenchmark(ukuranData);

for (const data of hasil) {
    console.log(`\nUkuran: ${data.ukuran} | Kasus: ${data.kasus}`);

    console.log("Selection Sort:", {
        waktuMs: data.selection.waktuMs.toFixed(4),
        perbandingan: data.selection.perbandingan,
        tukar: data.selection.tukar,
    });

    console.log("Quick Sort:", {
        waktuMs: data.quick.waktuMs.toFixed(4),
        perbandingan: data.quick.perbandingan,
        tukar: data.quick.tukar,
    });
}
