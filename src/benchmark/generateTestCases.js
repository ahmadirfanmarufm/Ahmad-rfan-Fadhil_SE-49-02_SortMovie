
function buatFilm(index) {
    const tanggal = new Date(
        Date.UTC(2000, 0, 1 + index)
    ).toISOString().slice(0, 10);

    return {
        id: index + 1,
        title: `Movie ${index + 1}`,
        release_date: tanggal,
    };
}

function buatDataBerurutan(n) {
    const movies = [];

    for (let x = 0; x < n; x++) {
        movies.push(buatFilm(x));
    }

    return movies;
}

function shuffleManual(data, seed = 12345) {
    const hasil = [...data];
    let state = seed;

    function random() {
        state = (state * 16807) % 2147483647;
        return (state - 1) / 2147483646;
    }

    for (let x = hasil.length - 1; x > 0; x--) {
        const y = Math.floor(random() * (x + 1));

        const temp = hasil[x];
        hasil[x] = hasil[y];
        hasil[y] = temp;
    }

    return hasil;
}

// Menyusun median pada posisi terakhir setiap subarray.
function susunBestCaseQuickSort(data) {
    function susun(low, high) {
        if (low > high) return [];

        const mid = Math.floor((low + high) / 2);

        const kiri = susun(low, mid - 1);
        const kanan = susun(mid + 1, high);

        const hasil = [];

        // Urutan elemen yang lebih kecil dari pivot.
        for (let i = 0; i < kiri.length; i++) {
            hasil.push(kiri[i]);
        }

        // Rotasi kanan agar hasil partisi Lomuto sesuai urutan yang diinginkan.
        if (kanan.length > 0) {
            hasil.push(kanan[kanan.length - 1]);

            for (let i = 0; i < kanan.length - 1; i++) {
                hasil.push(kanan[i]);
            }
        }

        // Median menjadi pivot terakhir.
        hasil.push(data[mid]);

        return hasil;
    }

    return susun(0, data.length - 1);
}


export function generateTestCases(n, seed = 12345) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Ukuran data harus bilangan bulat non-negatif.");
    }

    const sorted = buatDataBerurutan(n);
    const shuffled = shuffleManual(sorted, seed);

    return {
        best: {
            selection: [...sorted],
            quick: susunBestCaseQuickSort(sorted),
        },

        average: {
            selection: [...shuffled],
            quick: [...shuffled],
        },

        worst: {
            selection: [...sorted].reverse(),
            quick: [...sorted],
        },
    };
}