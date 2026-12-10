import { quickSort } from "../src/algoritma/quickSort.js";

function buatFilm(n, generator) {
    return Array.from({ length: n }, (_, i) => ({
        title: `Film ${i}`,
        release_date: generator(i),
    }));
}

function tanggalAcak(seed) {
    // Tanggal acak yang deterministik (LCG sederhana) agar hasil bisa diulang
    let s = seed;
    return (i) => {
        s = (s * 1103515245 + 12345) & 0x7fffffff;
        const year = 1950 + (s % 70);
        const month = String(1 + ((s >> 4) % 12)).padStart(2, "0");
        const day = String(1 + ((s >> 8) % 28)).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };
}

function cekUrutan(hasil, order) {
    for (let i = 1; i < hasil.length; i++) {
        const a = hasil[i - 1].release_date;
        const b = hasil[i].release_date;
        if (order === "asc" && a > b) return false;
        if (order === "desc" && a < b) return false;
    }
    return true;
}

function sameMultiset(a, b) {
    const hitung = (arr) => {
        const m = new Map();
        for (const f of arr) m.set(f.title, (m.get(f.title) ?? 0) + 1);
        return m;
    };
    const ma = hitung(a), mb = hitung(b);
    if (ma.size !== mb.size) return false;
    for (const [k, v] of ma) if (mb.get(k) !== v) return false;
    return true;
}

let lulus = 0;
let gagal = 0;

function assert(kondisi, pesan) {
    if (kondisi) {
        lulus++;
    } else {
        gagal++;
        console.log("GAGAL:", pesan);
    }
}

// 1. Kebenaran: berbagai ukuran, pivot, dan arah
for (const n of [0, 1, 2, 3, 10, 100, 500, 1000]) {
    for (const pivot of ["first", "middle", "last", "random", "median3"]) {
        for (const order of ["asc", "desc"]) {
            const data = buatFilm(n, tanggalAcak(n + 7));
            const salinanAsli = data.map((f) => ({ ...f }));
            const { sortedMovies } = quickSort(data, { order, pivot });

            assert(cekUrutan(sortedMovies, order), `n=${n} pivot=${pivot} order=${order} tidak terurut`);
            assert(sameMultiset(sortedMovies, data), `n=${n} pivot=${pivot} order=${order} isi berubah`);
            assert(data.every((f, i) => f.title === salinanAsli[i].title), `n=${n} data asli termutasi`);
        }
    }
}

// 2. Duplikat banyak (banyak tanggal sama)
const duplikat = buatFilm(300, (i) => ["2000-01-01", "1999-05-05", "2010-10-10"][i % 3]);
for (const order of ["asc", "desc"]) {
    const { sortedMovies } = quickSort(duplikat, { order, pivot: "median3" });
    assert(cekUrutan(sortedMovies, order) && sameMultiset(sortedMovies, duplikat), `duplikat order=${order}`);
}

// 3. Salah input harus error
try { quickSort([], { order: "xxx" }); assert(false, "order invalid harus error"); } catch { assert(true); }
try { quickSort([], { pivot: "xxx" }); assert(false, "pivot invalid harus error"); } catch { assert(true); }

// 4. Lewat strategy pattern
import { urutkanFilm } from "../src/strategies/sortingStrategy.js";
const lewatStrategy = urutkanFilm(buatFilm(50, tanggalAcak(3)), "quick", { order: "asc", pivot: "first" });
assert(cekUrutan(lewatStrategy.sortedMovies, "asc"), "strategy quick asc");

console.log(`\nHasil: ${lulus} lulus, ${gagal} gagal`);
process.exit(gagal > 0 ? 1 : 0);
