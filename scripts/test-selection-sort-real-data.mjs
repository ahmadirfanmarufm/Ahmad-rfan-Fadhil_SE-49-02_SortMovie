import { readFile } from "node:fs/promises";
import { performance } from "node:perf_hooks";
import { urutkanFilm } from "../src/strategies/sortingStrategy.js";

const isiFile = await readFile(new URL("../public/data/movies.json", import.meta.url), "utf-8");

const semuaFilm = JSON.parse(isiFile);

const ukuranData = [100, 200, 300, 500, 750, 1000];

function cekUrutan(daftarFilm, order) {
    let n = daftarFilm.length;
    for(let x = 1; x < n; x++) {
        const banding = daftarFilm[x-1].release_date;
        const pembanding = daftarFilm[x].release_date;
    
        if(order === "asc" && banding > pembanding) {
            return false;
        }

        if(order === "desc" && banding < pembanding) {
            return false;
        }
    }

    return true;
}

console.log("=== Pengujian Selection Sort dengan Dataset Asli ===");
console.log(`Total film dalam dataset: ${semuaFilm.length}`);

for(const n of ukuranData) {
    const sampelFilm = semuaFilm.slice(0, n);

    if(sampelFilm.length !== n) {
        console.log(`GAGAL: Data untuk ukuran ${n} gak cukup`);
        continue;
    }

    const waktuMulai = performance.now();

    const hasil = urutkanFilm(sampelFilm, "selection", { order: "asc" });

    const waktuSelesai = performance.now();

    const valid = cekUrutan(hasil.sortedMovies, "asc");
    const perbandinganSeharusnya = (n * (n-1)) / 2;

    console.log(`\nUkuran data: ${n}`);
    console.log(`Hasil pengurutan: ${valid ? "BENAR" : "SALAH"}`);
    console.log(`Perbandingan: ${hasil.metrics.perbandingan}`);
    console.log(`Perbandingan teoritis: ${perbandinganSeharusnya}`);
    console.log(`Pertukaran: ${hasil.metrics.tukar}`);
    console.log(`Waktu: ${(waktuSelesai - waktuMulai).toFixed(4)} ms`);
}