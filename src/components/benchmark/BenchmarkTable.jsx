
"use client";

const ALGORITHM_OPTIONS = [
    {
        key: "selection",
        name: "Selection Sort",
    },
    {
        key: "quick",
        name: "Quick Sort",
    },
];

function formatWaktu(value) {
    if (!Number.isFinite(value)) return "-";
    return `${value.toFixed(4)} ms`;
}

function formatAngka(value) {
    if (!Number.isFinite(value)) return "-";
    return value.toLocaleString("id-ID", {
        maximumFractionDigits: 2,
    });
}

export default function BenchmarkTable({
    data = [],
    kasus = "average",
}) {
    const tableData = data.filter(
        (item) => item.kasus === kasus
    );

    const namaKasus = {
        best: "Best Case",
        average: "Average Case",
        worst: "Worst Case",
    };

    if (tableData.length === 0) {
        return (
            <section className="rounded-xl border border-zinc-800 p-8 text-center">
                <p className="text-sm text-zinc-400">
                    Belum ada data benchmark untuk ditampilkan.
                </p>
            </section>
        );
    }

    return (
        <section className="rounded-xl border border-zinc-800 p-5">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">
                    Tabel Hasil Benchmark
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                    Perbandingan hasil eksperimen dan perhitungan teoretis
                    pada {namaKasus[kasus] || kasus}.
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-sm">
                    <thead className="bg-zinc-900 text-zinc-400">
                        <tr>
                            <th className="px-4 py-3 font-medium">
                                Ukuran (n)
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Algoritma
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Waktu (ms)
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Perbandingan Aktual
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Perbandingan Teoretis
                            </th>
                            <th className="px-4 py-3 font-medium">
                                Pertukaran
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {tableData.map((item) => (
                            ALGORITHM_OPTIONS.map((algorithm) => {
                                const hasil = item[algorithm.key];
                                const theoretical =
                                    item.theoretical[algorithm.key];

                                return (
                                    <tr
                                        key={`${item.ukuran}-${algorithm.key}`}
                                        className="border-t border-zinc-800"
                                    >
                                        <td className="px-4 py-3 text-zinc-300">
                                            {item.ukuran.toLocaleString("id-ID")}
                                        </td>

                                        <td className="px-4 py-3 font-medium text-white">
                                            {algorithm.name}
                                        </td>

                                        <td className="px-4 py-3 whitespace-nowrap text-zinc-300">
                                            {formatWaktu(hasil.waktuMs)}
                                        </td>

                                        <td className="px-4 py-3 text-zinc-300">
                                            {formatAngka(hasil.perbandingan)}
                                        </td>

                                        <td className="px-4 py-3 text-zinc-300">
                                            {formatAngka(theoretical)}
                                        </td>

                                        <td className="px-4 py-3 text-zinc-300">
                                            {formatAngka(hasil.tukar)}
                                        </td>
                                    </tr>
                                );
                            })
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
                Waktu eksekusi merupakan median pengukuran. Perbandingan
                aktual diperoleh dari instrumentasi algoritma, sedangkan
                perbandingan teoretis dihitung menggunakan model matematis.
            </p>
        </section>
    );
}
