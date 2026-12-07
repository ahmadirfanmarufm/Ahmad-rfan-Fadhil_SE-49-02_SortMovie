import { compareMoviesByReleaseDate } from "./compareMovies.js";

export function selectionSort(movies, { order = "asc" } = {}) {
    if(order !== "asc" && order !== "desc") {
        throw new Error('Order harus "asc" atau "desc"');
    }

    const sortedMovies = [...movies]; // biar data gak berubah saat algoritma dijalanin

    let perbandingan = 0;
    let tukar = 0;
    let n = sortedMovies.length;

    for(let x = 0; x < n-1; x++) {
        let selectedIndex = x;

        for(let y = x+1; y < n; y++) {
            perbandingan++;

            const hasilBanding = compareMoviesByReleaseDate(sortedMovies[y], sortedMovies[selectedIndex]);

            const shouldSelect = order === "asc" ? hasilBanding < 0 : hasilBanding > 0;

            if(shouldSelect) {
                selectedIndex = y;
            }
        }

        if(selectedIndex !== x) {
            const temp = sortedMovies[x];
            sortedMovies[x] = sortedMovies[selectedIndex];
            sortedMovies[selectedIndex] = temp;

            tukar++;
        }
    }

    return {
        sortedMovies,
        metrics: {
            perbandingan,
            tukar,
        }
    }
}