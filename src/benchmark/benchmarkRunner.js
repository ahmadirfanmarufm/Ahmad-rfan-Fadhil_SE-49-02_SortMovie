import { selectionSort } from "../algoritma/selectionSort.js";
import { quickSort } from "../algoritma/quickSort.js";
import { generateTestCases } from "./generateTestCases.js";

const UKURAN_DATA = [100, 200, 400, 600, 800, 1000, 2000, 5000];

function getKonfigurasiPengukuran(n) {
    if (n > 1000) {
        return {
            warmup: 1,
            pengukuran: 3,
        };
    }

    return {
        warmup: 3,
        pengukuran: 10,
    };
}

// Mengurutkan waktu pengukuran secara manual untuk mencari median.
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

function validasiHasil(movies) {
    for (let i = 1; i < movies.length; i++) {
        if (movies[i - 1].release_date > movies[i].release_date) {
            return false;
        }
    }

    return true;
}

function ukurAlgoritma(algoritma, data) {
    const { warmup, pengukuran } = getKonfigurasiPengukuran(data.length);

    const options = algoritma === "quick"
        ? { order: "asc", pivot: "last" }
        : { order: "asc" };

    const fungsiSort = algoritma === "quick"
        ? quickSort
        : selectionSort;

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

    if (!validasiHasil(hasilTerakhir.sortedMovies)) {
        throw new Error(`Hasil pengurutan ${algoritma} tidak valid.`);
    }

    return {
        waktuMs: medianManual(waktuPengukuran),
        perbandingan: hasilTerakhir.metrics.perbandingan,
        tukar: hasilTerakhir.metrics.tukar,
    };
}


export function runBenchmark(ukuranData = [100, 200, 400, 600, 800, 1000]) {
    if (
        !Array.isArray(ukuranData) ||
        ukuranData.length < 6 ||
        ukuranData.length > 8 ||
        ukuranData.some(
            (n) => !Number.isInteger(n) || n <= 0 || !UKURAN_DATA.includes(n)
        ) ||
        new Set(ukuranData).size !== ukuranData.length
    ) {
        throw new Error(
            "Pilih minimal 6 ukuran data yang valid dan tidak duplikat."
        );
    }

    const hasilBenchmark = [];

    for (const n of ukuranData) {
        const testCases = generateTestCases(n);

        for (const caseName of ["best", "average", "worst"]) {
            const data = testCases[caseName];

            const hasilSelection = ukurAlgoritma(
                "selection",
                data.selection
            );

            const hasilQuick = ukurAlgoritma(
                "quick",
                data.quick
            );

            hasilBenchmark.push({
                ukuran: n,
                kasus: caseName,
                selection: hasilSelection,
                quick: hasilQuick,
            });
        }
    }

    return hasilBenchmark;
}

