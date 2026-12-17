
import { selectionSort } from "../algoritma/selectionSort.js";
import { quickSort } from "../algoritma/quickSort.js";
import { generateTestCases } from "./generateTestCases.js";

const UKURAN_DATA = [100, 200, 400, 600, 800, 1000, 2000, 5000, 10000];

function getKonfigurasiPengukuran(algoritma, n) {
    if (algoritma === "selection" && n >= 5000) {
        return {
            warmup: 0,
            pengukuran: 1,
        };
    }

    if (algoritma === "quick" && n >= 5000) {
        return {
            warmup: 1,
            pengukuran: 5,
        };
    }

    return {
        warmup: 3,
        pengukuran: 10,
    };
}

function medianManual(data) {
    const hasil = [...data];

    for (let i = 1; i < hasil.length; i++) {
        const nilai = hasil[i];
        let j = i - 1;

        while (j >= 0 && hasil[j] > nilai) {
            hasil[j + 1] = hasil[j];
            j--;
        }

        hasil[j + 1] = nilai;
    }

    const tengah = Math.floor(hasil.length / 2);

    if (hasil.length % 2 === 0) {
        return (hasil[tengah - 1] + hasil[tengah]) / 2;
    }

    return hasil[tengah];
}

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
    const { warmup, pengukuran } =
        getKonfigurasiPengukuran(algoritma, data.length);

    const options = algoritma === "quick" ? { order: "asc", pivot: "last" } : { order: "asc" };

    const fungsiSort = algoritma === "quick" ? quickSort : selectionSort;

    for (let i = 0; i < warmup; i++) {
        fungsiSort(data, options);
    }

    const waktuPengukuran = [];
    let hasilTerakhir;

    for (let i = 0; i < pengukuran; i++) {
        const mulai = performance.now();

        hasilTerakhir = fungsiSort(data, options);

        const selesai = performance.now();
        waktuPengukuran.push(selesai - mulai);
    }

    if (!validasiHasil(data, hasilTerakhir.sortedMovies)) {
        throw new Error(`Hasil pengurutan ${algoritma} tidak valid!`);
    }

    return {
        waktuMs: medianManual(waktuPengukuran),
        perbandingan: hasilTerakhir.metrics.perbandingan,
        tukar: hasilTerakhir.metrics.tukar,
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