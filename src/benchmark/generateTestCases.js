import { quickSort } from "../algoritma/quickSort.js";


function buatRandom(seed = 12345) {
    let state = seed % 2147483647;

    if (state <= 0) state += 2147483646;

    return function random() {
        state = (state * 16807) % 2147483647;
        return (state - 1) / 2147483646;
    };
}

// Sampling tanpa pengembalian menggunakan Fisher-Yates parsial.
function samplingManual(source, n, random) {
    const indices = source.map((_, index) => index);
    const hasil = [];

    for (let i = 0; i < n; i++) {
        const j = i + Math.floor(random() * (indices.length - i));

        [indices[i], indices[j]] = [indices[j], indices[i]];

        hasil.push(source[indices[i]]);
    }

    return hasil;
}

function shuffleManual(data, seed = 12345) {
    const hasil = [...data];
    const random = buatRandom(seed);

    for (let i = hasil.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));

        [hasil[i], hasil[j]] = [hasil[j], hasil[i]];
    }

    return hasil;
}

// Membentuk susunan kandidat Best Case untuk pivot terakhir.
// Keberhasilannya tetap harus diperiksa dengan jumlah perbandingan aktual.
function susunBestCaseQuickSort(data) {
    if (data.length <= 1) return [...data];

    const mid = Math.floor((data.length - 1) / 2);

    return [
        ...susunBestCaseQuickSort(data.slice(0, mid)),
        ...susunBestCaseQuickSort(data.slice(mid + 1)),
        data[mid],
    ];
}

export function generateTestCases(n, sourceMovies, seed = 12345) {
    if (!Number.isInteger(n) || n <= 0) {
        throw new Error("Ukuran data harus bilangan bulat positif.");
    }

    if (!Array.isArray(sourceMovies) || sourceMovies.length === 0) {
        throw new Error("Dataset film asli tidak tersedia.");
    }

    if (n > sourceMovies.length) {
        throw new Error("Ukuran data melebihi jumlah film dalam dataset.");
    }

    const random = buatRandom(seed);
    const sampled = samplingManual(sourceMovies, n, random);

    // Urutkan berdasarkan tanggal untuk mendapatkan data terurut.
    const sorted = quickSort(sampled, {
        order: "asc",
        pivot: "median3",
    }).sortedMovies;

    const shuffled = shuffleManual(sampled, seed);

    const bestQuick = susunBestCaseQuickSort(sorted);

    return {
        metode: "sampling",

        best: {
            selection: [...sorted],
            quick: bestQuick,
        },

        average: {
            selection: [...shuffled],
            quick: [...shuffled],
        },

        worst: {
            selection: [...sorted].reverse(),
            quick: [...sorted].reverse(),
        },
    };
}

