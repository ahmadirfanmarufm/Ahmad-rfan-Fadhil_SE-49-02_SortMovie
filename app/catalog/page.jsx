"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { urutkanFilm } from "../../src/strategies/sortingStrategy.js";

const ALGORITMA_OPTIONS = [
    { value: "selection", label: "Selection Sort (iteratif)" },
    { value: "quick", label: "Quick Sort (rekursif)" },
];

const PIVOT_OPTIONS = [
    { value: "first", label: "Pivot Tetap (pertama)" },
    { value: "middle", label: "Pivot Tetap (tengah)" },
    { value: "last", label: "Pivot Tetap (terakhir)" },
    { value: "random", label: "Pivot Acak" },
    { value: "median3", label: "Median-of-Three" },
];

const JUMLAH_OPTIONS = [100, 250, 500, 1000];

function ambilSampelAcak(daftar, jumlah) {
    const salinan = [...daftar];
    const n = Math.min(jumlah, salinan.length);

    for(let i = 0; i < n; i++) {
        const j = i + Math.floor(Math.random() * (salinan.length - i));
        const temp = salinan[i];
        salinan[i] = salinan[j];
        salinan[j] = temp;
    }

    return salinan.slice(0, n);
}

export default function CatalogPage() {
    const [semuaFilm, setSemuaFilm] = useState([]);
    const [status, setStatus] = useState("memuat");
    const [jumlah, setJumlah] = useState(100);
    const [sampel, setSampel] = useState([]);
    const [algoritma, setAlgoritma] = useState("selection");
    const [pivot, setPivot] = useState("median3");
    const [urutan, setUrutan] = useState("asc");
    const [hasil, setHasil] = useState(null);

    useEffect(() => {
        fetch("/data/movies.json")
            .then((res) => {
                if(!res.ok) throw new Error("gagal memuat");
                return res.json();
            })
            .then((data) => {
                setSemuaFilm(data);
                setSampel(ambilSampelAcak(data, 100));
                setStatus("siap");
            })
            .catch(() => setStatus("gagal"));
    }, []);

    function gantiJumlah(nilai) {
        setJumlah(nilai);
        setSampel(ambilSampelAcak(semuaFilm, nilai));
        setHasil(null);
    }

    function acakUlang() {
        setSampel(ambilSampelAcak(semuaFilm, jumlah));
        setHasil(null);
    }

    function urutkan() {
        const mulai = performance.now();
        const { sortedMovies, metrics } = urutkanFilm(sampel, algoritma, { order: urutan, pivot });
        const waktu = performance.now() - mulai;

        setHasil({ daftar: sortedMovies, metrics, waktu });
    }

    const tampil = hasil ? hasil.daftar : sampel;

    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <Link href="/" className="text-sm text-zinc-400 hover:text-white">
                    ← Kembali
                </Link>

                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Explore Movies
                </h1>
                <p className="mt-2 text-zinc-400">
                    Urutkan sampel film berdasarkan tanggal rilis dengan Selection Sort atau Quick Sort.
                </p>

                {status === "memuat" && (
                    <p className="mt-8 text-zinc-400">Memuat data film...</p>
                )}

                {status === "gagal" && (
                    <p className="mt-8 text-red-400">
                        Gagal memuat public/data/movies.json. Pastikan file tersebut ada.
                    </p>
                )}

                {status === "siap" && (
                    <>
                        <div className="mt-8 grid gap-4 rounded-xl border border-zinc-800 p-5 sm:grid-cols-2 lg:grid-cols-5">
                            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                                Jumlah data
                                <select
                                    value={jumlah}
                                    onChange={(e) => gantiJumlah(Number(e.target.value))}
                                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                                >
                                    {JUMLAH_OPTIONS.map((n) => (
                                        <option key={n} value={n}>{n} film</option>
                                    ))}
                                </select>
                            </label>

                            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                                Algoritma
                                <select
                                    value={algoritma}
                                    onChange={(e) => setAlgoritma(e.target.value)}
                                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                                >
                                    {ALGORITMA_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                                Strategi pivot
                                <select
                                    value={pivot}
                                    onChange={(e) => setPivot(e.target.value)}
                                    disabled={algoritma !== "quick"}
                                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-40"
                                >
                                    {PIVOT_OPTIONS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </label>

                            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                                Urutan
                                <select
                                    value={urutan}
                                    onChange={(e) => setUrutan(e.target.value)}
                                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                                >
                                    <option value="asc">Terlama ke terbaru</option>
                                    <option value="desc">Terbaru ke terlama</option>
                                </select>
                            </label>

                            <div className="flex items-end gap-2">
                                <button
                                    onClick={urutkan}
                                    className="flex-1 rounded-md bg-blue-500 px-4 py-2 font-medium hover:bg-blue-600"
                                >
                                    Urutkan
                                </button>
                                <button
                                    onClick={acakUlang}
                                    className="rounded-md border border-zinc-700 px-4 py-2 text-zinc-300 hover:bg-zinc-800"
                                >
                                    Acak
                                </button>
                            </div>
                        </div>

                        {hasil && (
                            <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
                                <div className="rounded-lg border border-zinc-800 p-4">
                                    <div className="text-zinc-400">Waktu eksekusi</div>
                                    <div className="mt-1 text-xl font-semibold">{hasil.waktu.toFixed(3)} ms</div>
                                </div>
                                <div className="rounded-lg border border-zinc-800 p-4">
                                    <div className="text-zinc-400">Perbandingan</div>
                                    <div className="mt-1 text-xl font-semibold">{hasil.metrics.perbandingan.toLocaleString("id-ID")}</div>
                                </div>
                                <div className="rounded-lg border border-zinc-800 p-4">
                                    <div className="text-zinc-400">Pertukaran</div>
                                    <div className="mt-1 text-xl font-semibold">{hasil.metrics.tukar.toLocaleString("id-ID")}</div>
                                </div>
                            </div>
                        )}

                        <div className="mt-6 max-h-[60vh] overflow-auto rounded-xl border border-zinc-800">
                            <table className="w-full text-left text-sm">
                                <thead className="sticky top-0 bg-zinc-900 text-zinc-400">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">No</th>
                                        <th className="px-4 py-3 font-medium">Judul</th>
                                        <th className="px-4 py-3 font-medium">Tanggal rilis</th>
                                        <th className="px-4 py-3 font-medium">Genre</th>
                                        <th className="px-4 py-3 font-medium">Popularitas</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tampil.map((film, i) => (
                                        <tr key={film.recordKey} className="border-t border-zinc-800">
                                            <td className="px-4 py-2 text-zinc-500">{i + 1}</td>
                                            <td className="px-4 py-2">{film.title}</td>
                                            <td className="px-4 py-2 whitespace-nowrap">{film.release_date}</td>
                                            <td className="px-4 py-2 text-zinc-400">{film.genres.join(", ") || "-"}</td>
                                            <td className="px-4 py-2 text-zinc-400">
                                                {film.popularity === null ? "-" : film.popularity.toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}
