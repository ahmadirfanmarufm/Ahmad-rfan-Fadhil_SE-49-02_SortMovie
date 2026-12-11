
"use client";

import Link from "next/link";
import { useState } from "react";

import { getBenchmarkData } from "../../src/benchmark/benchmarkUtils.js";
import BenchmarkSizeSelector from "../../src/components/benchmark/BenchmarkSizeSelector.jsx";
import CaseSelector from "../../src/components/benchmark/CaseSelector.jsx";
import BenchmarkChart from "../../src/components/benchmark/BenchmarkChart.jsx";
import BenchmarkTable from "../../src/components/benchmark/BenchmarkTable.jsx";

export default function BenchmarkPage() {
    const [hasilBenchmark, setHasilBenchmark] = useState([]);
    const [ukuranTerpilih, setUkuranTerpilih] = useState([100, 200, 400, 600, 800, 1000]);
    const [kasusTerpilih, setKasusTerpilih] = useState("average");
    const [status, setStatus] = useState("belum");
    const [error, setError] = useState("");

    function jalankanBenchmark() {
        if (ukuranTerpilih.length < 6) {
            setError("Pilih minimal 6 ukuran data.");
            return;
        }

        setStatus("memproses");
        setError("");

        try {
            const hasil = getBenchmarkData(ukuranTerpilih);

            setHasilBenchmark(hasil);
            setStatus("selesai");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Terjadi kesalahan saat menjalankan benchmark."
            );

            setStatus("gagal");
        }
    }

    return (
        <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/"
                    className="text-sm text-zinc-400 hover:text-white"
                >
                    ← Kembali
                </Link>

                <div className="mt-4">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Algorithm Benchmark
                    </h1>

                    <p className="mt-2 text-zinc-400">
                        Analisis performa Selection Sort dan Quick Sort
                        berdasarkan ukuran dan kondisi input.
                    </p>
                </div>

                <section className="mt-8 space-y-5 rounded-xl border border-zinc-800 p-5">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Pengaturan Pengujian
                        </h2>

                        <p className="mt-1 text-sm text-zinc-400">
                            Tentukan ukuran data sebelum menjalankan benchmark.
                        </p>
                    </div>

                    <BenchmarkSizeSelector
                        selectedSizes={ukuranTerpilih}
                        onChange={setUkuranTerpilih}
                        disabled={status === "memproses"}
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg bg-zinc-900 p-4">
                            <p className="text-sm text-zinc-400">
                                Jumlah pengukuran
                            </p>
                            <p className="mt-1 text-xl font-semibold">
                                3–10 kali
                            </p>
                            <p className="mt-1 text-xs text-zinc-500">
                                Bergantung pada ukuran data
                            </p>
                        </div>

                        <div className="rounded-lg bg-zinc-900 p-4">
                            <p className="text-sm text-zinc-400">
                                Warm-up
                            </p>
                            <p className="mt-1 text-xl font-semibold">
                                1–3 kali
                            </p>
                            <p className="mt-1 text-xs text-zinc-500">
                                Tidak dimasukkan dalam pengukuran
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={jalankanBenchmark}
                        disabled={
                            status === "memproses" ||
                            ukuranTerpilih.length < 6
                        }
                        className="w-full rounded-md bg-blue-500 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                        {status === "memproses"
                            ? "Menjalankan Benchmark..."
                            : status === "selesai"
                                ? "Jalankan Ulang Benchmark"
                                : "Jalankan Benchmark"}
                    </button>

                    {status === "selesai" && (
                        <p className="text-sm text-green-400">
                            Benchmark berhasil diselesaikan.
                        </p>
                    )}

                    {status === "gagal" && (
                        <p className="text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    {status !== "gagal" && error && (
                        <p className="text-sm text-red-400">
                            {error}
                        </p>
                    )}
                </section>

                {hasilBenchmark.length > 0 && (
                    <div className="mt-6 space-y-6">
                        <CaseSelector
                            kasus={kasusTerpilih}
                            onChange={setKasusTerpilih}
                        />

                        <BenchmarkChart
                            data={hasilBenchmark}
                            kasus={kasusTerpilih}
                        />

                        <BenchmarkTable
                            data={hasilBenchmark}
                            kasus={kasusTerpilih}
                        />
                    </div>
                )}

                {hasilBenchmark.length === 0 && status === "belum" && (
                    <div className="mt-6 rounded-xl border border-zinc-800 p-8 text-center">
                        <p className="font-medium text-zinc-300">
                            Belum ada hasil pengujian
                        </p>

                        <p className="mt-2 text-sm text-zinc-500">
                            Pilih minimal enam ukuran data, lalu tekan
                            Jalankan Benchmark.
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}
