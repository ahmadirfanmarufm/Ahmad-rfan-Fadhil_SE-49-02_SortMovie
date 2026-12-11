import { compareMoviesByReleaseDate } from "./compareMovies.js";

const PIVOT_VALID = ["first", "middle", "last", "random", "median3"];

export function quickSort(movies, { order = "asc", pivot = "last" } = {}) {
    if(order !== "asc" && order !== "desc") {
        throw new Error('Order harus "asc" atau "desc"');
    }

    if(!PIVOT_VALID.includes(pivot)) {
        throw new Error('Pivot harus "first", "middle", "last", "random", atau "median3"');
    }

    const sortedMovies = [...movies]; // biar data gak berubah saat algoritma dijalanin

    let perbandingan = 0;
    let tukar = 0;

    const harusDiKiri = order === "asc"
        ? (hasil) => hasil < 0
        : (hasil) => hasil > 0;

    function bandingkan(i, j) {
        perbandingan++;
        return compareMoviesByReleaseDate(sortedMovies[i], sortedMovies[j]);
    }

    function tukarPosisi(i, j) {
        if(i === j) return;

        const temp = sortedMovies[i];
        sortedMovies[i] = sortedMovies[j];
        sortedMovies[j] = temp;

        tukar++;
    }

    // cari indeks median dari elemen pertama, tengah, dan terakhir
    function medianDari3(low, high) {
        const mid = Math.floor((low + high) / 2);

        if(bandingkan(low, mid) <= 0) {
            if(bandingkan(mid, high) <= 0) return mid;
            if(bandingkan(low, high) <= 0) return high;
            return low;
        } else {
            if(bandingkan(low, high) <= 0) return low;
            if(bandingkan(mid, high) <= 0) return high;
            return mid;
        }
    }

    function pilihIndexPivot(low, high) {
        switch(pivot) {
            case "first":
                return low;
            case "middle":
                return Math.floor((low + high) / 2);
            case "last":
                return high;
            case "random":
                return low + Math.floor(Math.random() * (high - low + 1));
            case "median3":
                return medianDari3(low, high);
        }
    }

    // partisi Lomuto: pivot dipindah ke ujung kanan, lalu ditaruh di posisi akhirnya
    function partisi(low, high) {
        tukarPosisi(pilihIndexPivot(low, high), high);

        const pivotMovie = sortedMovies[high];
        let i = low;

        for(let j = low; j < high; j++) {
            perbandingan++;

            if(harusDiKiri(compareMoviesByReleaseDate(sortedMovies[j], pivotMovie))) {
                tukarPosisi(i, j);
                i++;
            }
        }

        tukarPosisi(i, high);

        return i;
    }

    function urutkan(low, high) {
        while (low < high) {
            const p = partisi(low, high);

            const ukuranKiri = p - low;
            const ukuranKanan = high - p;

            if (ukuranKiri < ukuranKanan) {
                urutkan(low, p - 1);
                low = p + 1;
            } else {
                urutkan(p + 1, high);
                high = p - 1;
            }
        }
    }

    urutkan(0, sortedMovies.length - 1);

    return {
        sortedMovies,
        metrics: {
            perbandingan,
            tukar,
        }
    }
}
