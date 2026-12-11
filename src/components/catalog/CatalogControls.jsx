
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

export default function CatalogControls({
    jumlah,
    algoritma,
    pivot,
    urutan,
    onJumlahChange,
    onAlgoritmaChange,
    onPivotChange,
    onUrutanChange,
    onSort,
    onShuffle,
}) {
    return (
        <div className="mt-8 grid gap-4 rounded-xl border border-zinc-800 p-5 sm:grid-cols-2 lg:grid-cols-5">
            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                Jumlah data
                <select
                    value={jumlah}
                    onChange={(e) => onJumlahChange(Number(e.target.value))}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                >
                    {JUMLAH_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                            {n} film
                        </option>
                    ))}
                </select>
            </label>

            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                Algoritma
                <select
                    value={algoritma}
                    onChange={(e) => onAlgoritmaChange(e.target.value)}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                >
                    {ALGORITMA_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </label>

            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                Strategi pivot
                <select
                    value={pivot}
                    onChange={(e) => onPivotChange(e.target.value)}
                    disabled={algoritma !== "quick"}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-40"
                >
                    {PIVOT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </label>

            <label className="flex flex-col gap-1 text-sm text-zinc-300">
                Urutan
                <select
                    value={urutan}
                    onChange={(e) => onUrutanChange(e.target.value)}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                >
                    <option value="asc">Terlama ke terbaru</option>
                    <option value="desc">Terbaru ke terlama</option>
                </select>
            </label>

            <div className="flex items-end gap-2">
                <button
                    onClick={onSort}
                    className="flex-1 rounded-md bg-blue-500 px-4 py-2 font-medium hover:bg-blue-600"
                >
                    Urutkan
                </button>

                <button
                    onClick={onShuffle}
                    className="rounded-md border border-zinc-700 px-4 py-2 text-zinc-300 hover:bg-zinc-800"
                >
                    Acak
                </button>
            </div>
        </div>
    );
}
