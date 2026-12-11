
import { generateTestCases } from "../src/benchmark/generateTestCases.js";
import { quickSort } from "../src/algoritma/quickSort.js";

const sizes = [100, 200, 400, 600, 800, 1000, 2000, 5000];

const sample = generateTestCases(7);

console.log(
    "\nUrutan ID Best Case:",
    sample.best.quick.map(movie => movie.id)
);

const sampleResult = quickSort(sample.best.quick, {
    order: "asc",
    pivot: "last",
});

console.log(
    "Perbandingan Best Case n=7:",
    sampleResult.metrics.perbandingan
);

for (const n of sizes) {
    const cases = generateTestCases(n);

    console.log(`\nUkuran data: ${n}`);

    for (const caseName of ["best", "average", "worst"]) {
        const data = cases[caseName].quick;

        const result = quickSort(data, {
            order: "asc",
            pivot: "last",
        });

        const valid = result.sortedMovies.every((movie, index, array) => {
            return index === 0 ||
                array[index - 1].release_date <= movie.release_date;
        });

        console.log(
            `Quick Sort ${caseName}:`,
            valid ? "LULUS" : "GAGAL",
            `| Perbandingan: ${result.metrics.perbandingan}`
        );
    }
}
