
import { selectionSort } from "../algoritma/selectionSort.js";
import { quickSort } from "../algoritma/quickSort.js";
import { generateTestCases } from "./generateTestCases.js";

const UKURAN_DATA = [100, 200, 400, 600, 800, 1000, 2000, 5000, 10000];

function validasiHasil(input, output) {
    if (input.length !== output.length) {
        return false;
    }

    const inputKeys = new Set(input.map((film) => film.recordKey));

    if (inputKeys.size !== input.length) {
        return false;
    }

    const outputKeys = new Set(output.map((film) => film.recordKey));

    if (outputKeys.size !== output.length) {
        return false;
    }

    for (let i = 0; i < output.length; i++) {
        if (!inputKeys.has(output[i].recordKey)) {
            return false;
        }

        if (
            i > 0 &&
            output[i - 1].release_date > output[i].release_date
        ) {
            return false;
        }
    }

    return true;
}

function ukurAlgoritma(algoritma, data) {
    const options = algoritma === "quick" ? { order: "asc", pivot: "last" } : { order: "asc" };

    const fungsiSort = algoritma === "quick" ? quickSort : selectionSort;

    const mulai = performance.now();

    const hasil = fungsiSort(data, options);

    const selesai = performance.now();

    if (!validasiHasil(data, hasil.sortedMovies)) {
        throw new Error(`Hasil pengurutan ${algoritma} tidak valid!`);
    }

    return {
        waktuMs: selesai - mulai,
        perbandingan: hasil.metrics.perbandingan,
        tukar: hasil.metrics.tukar,
    };
}

export function runBenchmark(ukuranData, sourceMovies, kasusUji = ["best", "average", "worst"]) {
    if (!Array.isArray(ukuranData) || ukuranData.length < 2 || ukuranData.length > UKURAN_DATA.length || ukuranData.some((n) => !UKURAN_DATA.includes(n)) || new Set(ukuranData).size !== ukuranData.length) {
        throw new Error(
            "Pilih minimal 2 ukuran data yang valid dan tidak duplikat."
        );
    }

    if (!Array.isArray(sourceMovies) || sourceMovies.length === 0) {
        throw new Error("Dataset film asli tidak tersedia.");
    }

    if (ukuranData.some((n) => n > sourceMovies.length)) {
        throw new Error(
            "Ukuran data melebihi jumlah film dalam dataset asli!"
        );
    }

    const kasusValid = ["best", "average", "worst"];

    if (!Array.isArray(kasusUji) || kasusUji.length === 0 || kasusUji.some((item) => !kasusValid.includes(item)) || new Set(kasusUji).size !== kasusUji.length) {
        throw new Error("Kasus pengujian tidak valid.");
    }

    const ukuranTerurut = [...ukuranData].sort((a, b) => a - b);

    const hasilBenchmark = [];

    for (const n of ukuranTerurut) {
        const testCases = generateTestCases(n, sourceMovies);

        for (const caseName of kasusUji) {
            const data = testCases[caseName];

            const hasilSelection = ukurAlgoritma("selection", data.selection);

            const hasilQuick = ukurAlgoritma("quick", data.quick);

            hasilBenchmark.push({
                ukuran: n,
                kasus: caseName,
                metodeData: testCases.metode,
                selection: hasilSelection,
                quick: hasilQuick,
            });
        }
    }

    return hasilBenchmark;
}