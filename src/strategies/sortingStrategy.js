import { selectionSort } from "../algoritma/selectionSort.js";

export function urutkanFilm(movies, algoritma, pilihan = {}) {
    switch(algoritma) {
        case "selection":
            return selectionSort(movies, pilihan);
        
        case "quick":
            throw new Error("Quick sort lagi dibuat");

        default:
            throw new Error("Algoritma pengurutan tidak dikenal.");
    }
}