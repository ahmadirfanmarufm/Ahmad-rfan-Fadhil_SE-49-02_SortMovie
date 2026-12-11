
import { getTheoreticalAnalysis } from "../src/benchmark/theoreticalAnalysis.js";

const sizes = [100, 200, 300, 500, 750, 1000];

for (const n of sizes) {
    console.log(`\nUkuran data: ${n}`);

    for (const caseName of ["best", "average", "worst"]) {
        const result = getTheoreticalAnalysis(n, caseName);

        console.log(caseName, {
            selection: result.selection,
            quick: Number(result.quick.toFixed(2)),
        });
    }
}
