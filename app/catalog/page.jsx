
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { urutkanFilm } from "../../src/strategies/sortingStrategy.js";

import CatalogControls from "../../src/components/catalog/CatalogControls.jsx";
import CatalogMetrics from "../../src/components/catalog/CatalogMetrics.jsx";
import MovieTable from "../../src/components/catalog/MovieTable.jsx";

function ambilSampelAcak(daftar, jumlah) {
    const salinan = [...daftar];
    const n = Math.min(jumlah, salinan.length);

    for (let i = 0; i < n; i++) {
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
                if (!res.ok) {
                    throw new Error("Gagal memuat data film.");
                }

                return res.json();
            })
            .then((data) => {
                setSemuaFilm(data);
                setSampel(ambilSampelAcak(data, 100));
                setStatus("siap");
            })
            .catch(() => {
                setStatus("gagal");
            });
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

        const { sortedMovies, metrics } = urutkanFilm(
            sampel,
            algoritma,
            {
                order: urutan,
                pivot,
            }
        );

        const waktu = performance.now() - mulai;

        setHasil({
            daftar: sortedMovies,
            metrics,
            waktu,
        });
    }

    const tampil = hasil ? hasil.daftar : sampel;

    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="text-sm text-zinc-400 hover:text-white"
                >
                    ← Kembali
                </Link>

                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Explore Movies
                </h1>

                <p className="mt-2 text-zinc-400">
                    Urutkan sampel film berdasarkan tanggal rilis dengan
                    Selection Sort atau Quick Sort.
                </p>

                {status === "memuat" && (
                    <p className="mt-8 text-zinc-400">
                        Memuat data film...
                    </p>
                )}

                {status === "gagal" && (
                    <p className="mt-8 text-red-400">
                        Gagal memuat public/data/movies.json.
                        Pastikan file tersebut ada.
                    </p>
                )}

                {status === "siap" && (
                    <>
                        <CatalogControls
                            jumlah={jumlah}
                            algoritma={algoritma}
                            pivot={pivot}
                            urutan={urutan}
                            onJumlahChange={gantiJumlah}
                            onAlgoritmaChange={(nilai) => {
                                setAlgoritma(nilai);
                                setHasil(null);
                            }}
                            onPivotChange={(nilai) => {
                                setPivot(nilai);
                                setHasil(null);
                            }}
                            onUrutanChange={(nilai) => {
                                setUrutan(nilai);
                                setHasil(null);
                            }}
                            onSort={urutkan}
                            onShuffle={acakUlang}
                        />

                        <CatalogMetrics hasil={hasil} />

                        <MovieTable films={tampil} />
                    </>
                )}
            </div>
        </main>
    );
}
