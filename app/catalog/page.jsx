
"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";

import CatalogControls from "../../src/components/catalog/CatalogControls.jsx";
import CatalogMetrics from "../../src/components/catalog/CatalogMetrics.jsx";
import MovieTable from "../../src/components/catalog/MovieTable.jsx";

function samplingTanpaPengembalian(daftar, jumlah) {
    const salinan = [...daftar];

    for (let i = 0; i < jumlah; i++) {
        const j = i + Math.floor(
            Math.random() * (salinan.length - i)
        );

        [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
    }

    return salinan.slice(0, jumlah);
}

function ambilSampelAcak(daftar, jumlah) {
    if (!Array.isArray(daftar) || daftar.length === 0) {
        return [];
    }

    return samplingTanpaPengembalian(daftar, jumlah);
}

export default function CatalogPage() {
    const workerRef = useRef(null);
    const [sedangMengurutkan, setSedangMengurutkan] = useState(false);
    const [errorSorting, setErrorSorting] = useState("");

    const [metrik, setMetrik] = useState(null);
    const [waktuEksekusi, setWaktuEksekusi] = useState(null);

    const [semuaFilm, setSemuaFilm] = useState([]);
    const [status, setStatus] = useState("memuat");

    const [jumlah, setJumlah] = useState(100);
    const [sampel, setSampel] = useState([]);

    const [versiData, setVersiData] = useState(0);

    const [algoritma, setAlgoritma] = useState("selection");
    const [pivot, setPivot] = useState("median3");
    const [urutan, setUrutan] = useState("asc");

    const [hasil, setHasil] = useState(null);

    useEffect(() => {
        return () => {
            workerRef.current?.terminate();
        };
    }, []);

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

    function resetHasil() {
        setHasil(null);
        setMetrik(null);
        setWaktuEksekusi(null);
        setErrorSorting("");
    }

    function gantiJumlah(nilai) {
        setJumlah(nilai);
        setSampel(ambilSampelAcak(semuaFilm, nilai));
        setVersiData((versi) => versi + 1);
        resetHasil();
    }

    function acakUlang() {
        setSampel(ambilSampelAcak(semuaFilm, jumlah));
        setVersiData((versi) => versi + 1);
        resetHasil();
    }

    function urutkan() {
        if (sedangMengurutkan || sampel.length === 0) return;

        setSedangMengurutkan(true);
        setErrorSorting("");

        workerRef.current?.terminate();

        const worker = new Worker(
            new URL("../../src/workers/sorting.worker.js", import.meta.url),
            { type: "module" }
        );

        workerRef.current = worker;

        worker.onmessage = (event) => {
            const {
                success,
                sortedMovies,
                metrics,
                waktuEksekusi,
                error,
            } = event.data;

            if (success) {
                setHasil(sortedMovies);
                setMetrik(metrics);
                setWaktuEksekusi(waktuEksekusi);
            } else {
                setErrorSorting(error || "Pengurutan gagal.");
            }

            worker.terminate();
            workerRef.current = null;
            setSedangMengurutkan(false);
        };

        worker.onerror = () => {
            setErrorSorting(
                "Terjadi kesalahan saat menjalankan pengurutan."
            );

            worker.terminate();
            workerRef.current = null;
            setSedangMengurutkan(false);
        };

        worker.postMessage({
            sampel,
            algoritma,
            urutan,
            pivot,
        });
    }

    const tampil = hasil ?? sampel;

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
                            sedangMengurutkan={sedangMengurutkan}
                            errorSorting={errorSorting}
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

                        <CatalogMetrics
                            hasil={hasil}
                            metrik={metrik}
                            waktuEksekusi={waktuEksekusi}
                            algoritma={algoritma}
                            pivot={pivot}
                        />

                        <MovieTable key={versiData} films={tampil}/>
                    </>
                )}
            </div>
        </main>
    );
}
