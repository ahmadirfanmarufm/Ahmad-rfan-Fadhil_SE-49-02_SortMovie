
function selectionSortComparisons(n) {
    return (n * (n - 1)) / 2;
}

// Menghitung perbandingan Quick Sort dengan partisi seimbang.
function quickSortBestComparisons(n) {
    if (n <= 1) return 0;

    const kiri = Math.floor((n - 1) / 2);
    const kanan = n - 1 - kiri;

    return (n - 1)
        + quickSortBestComparisons(kiri)
        + quickSortBestComparisons(kanan);
}

// Menghitung perbandingan Quick Sort untuk pivot terakhir
// pada data yang menghasilkan partisi paling tidak seimbang.
function quickSortWorstComparisons(n) {
    return (n * (n - 1)) / 2;
}

// Perkiraan jumlah perbandingan Quick Sort pada kasus rata-rata.
function quickSortAverageComparisons(n) {
    let harmonic = 0;

    for (let i = 1; i <= n; i++) {
        harmonic += 1 / i;
    }

    return 2 * (n + 1) * harmonic - 4 * n;
}

export function getTheoreticalAnalysis(n, caseName) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Ukuran data harus bilangan bulat non-negatif.");
    }

    const selection = selectionSortComparisons(n);

    let quick;

    switch (caseName) {
        case "best":
            quick = quickSortBestComparisons(n);
            break;

        case "average":
            quick = quickSortAverageComparisons(n);
            break;

        case "worst":
            quick = quickSortWorstComparisons(n);
            break;

        default:
            throw new Error("Jenis kasus tidak dikenal.");
    }

    return {
        selection,
        quick,
    };
}
