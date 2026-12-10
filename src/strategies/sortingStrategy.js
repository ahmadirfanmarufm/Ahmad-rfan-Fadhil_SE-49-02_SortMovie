import { selectionSort } from "../algoritma/selectionSort.js";
import { quickSort } from "../algoritma/quickSort.js";

export function urutkanFilm(movies, algoritma, pilihan = {}) {
    switch(algoritma) {
        case "selection":
            return selectionSort(movies, pilihan);
        
        case "quick":
            return quickSort(movies, pilihan);

        default:
            throw new Error("Algoritma pengurutan tidak dikenal.");
    }
}
