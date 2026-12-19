
const ALGORITHM_OPTIONS = [
    { key: "selection", name: "Selection Sort" },
    { key: "quick", name: "Quick Sort" },
];

function formatWaktu(value) {
    if (!Number.isFinite(value)) return "-";
    return `${value.toFixed(5)} ms`;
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

    if (tableData.length === 0) {
        return <p>Belum ada hasil benchmark.</p>;
    }

    return (
        <section className="rounded-xl border border-zinc-800 p-5">
            <h2 className="text-lg font-semibold text-white">
                Tabel Hasil Benchmark
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
                Perbandingan estimasi waktu teoretis dan
                waktu eksekusi aktual pada {kasus}.
            </p>

            <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-zinc-900 text-zinc-400">
                        <tr>
                            <th className="px-4 py-3">Ukuran (n)</th>
                            <th className="px-4 py-3">Algoritma</th>
                            <th className="px-4 py-3">Waktu Teoretis</th>
                            <th className="px-4 py-3">Waktu Aktual</th>
                            <th className="px-4 py-3">Perbandingan Aktual</th>
                            <th className="px-4 py-3">Pertukaran</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tableData.map((item) =>
                            ALGORITHM_OPTIONS.map((algorithm) => {
                                const actual = item[algorithm.key];
                                const theoretical =
                                    item.theoretical[algorithm.key];

                                return (
                                    <tr
                                        key={`${item.ukuran}-${algorithm.key}`}
                                        className="border-t border-zinc-800"
                                    >
                                        <td className="px-4 py-3">
                                            {item.ukuran.toLocaleString("id-ID")}
                                        </td>

                                        <td className="px-4 py-3">
                                            {algorithm.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            {formatWaktu(theoretical.timeMs)}
                                        </td>

                                        <td className="px-4 py-3">
                                            {formatWaktu(actual.waktuMs)}
                                        </td>

                                        <td className="px-4 py-3">
                                            {formatAngka(actual.perbandingan)}
                                        </td>

                                        <td className="px-4 py-3">
                                            {formatAngka(actual.tukar)}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
                Waktu teoretis dihitung menggunakan C(n) × Cop.
                Waktu aktual merupakan median hasil pengukuran benchmark.
            </p>
        </section>
    );
}
