
const COP_SECONDS = 1e-8;

function selectionComparisons(n) {
    return (n * (n - 1)) / 2;
}

function quickBestComparisons(n) {
    if (n <= 1) return 0;

    const left = Math.floor((n - 1) / 2);
    const right = n - 1 - left;

    return (n - 1) + quickBestComparisons(left) + quickBestComparisons(right);
}


function quickAverageComparisons(n) {
    if (n <= 1) return 0;

    const left = Math.floor(n / 4);
    const right = Math.floor((3 * n) / 4);

    return n
        + quickAverageComparisons(left)
        + quickAverageComparisons(right);
}

function quickWorstComparisons(n) {
    return (n * (n - 1)) / 2;
}

function calculateTimeMs(comparisons) {
    return comparisons * COP_SECONDS * 1000;
}

export function getTheoreticalAnalysis(n, caseName) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Ukuran data tidak valid.");
    }

    const selection = selectionComparisons(n);

    let quick;

    switch (caseName) {
        case "best":
            quick = quickBestComparisons(n);
            break;

        case "average":
            quick = quickAverageComparisons(n);
            break;

        case "worst":
            quick = quickWorstComparisons(n);
            break;

        default:
            throw new Error("Jenis kasus tidak dikenal.");
    }

    return {
        copSeconds: COP_SECONDS,

        selection: {
            comparisons: selection,
            timeMs: calculateTimeMs(selection),
        },

        quick: {
            comparisons: quick,
            timeMs: calculateTimeMs(quick),
        },
    };
}
