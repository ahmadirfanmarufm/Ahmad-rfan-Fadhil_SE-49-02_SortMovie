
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

const JUMLAH_OPTIONS = [100, 200, 400, 600, 800, 1000, 2000, 5000, 10000];

export default function CatalogControls({
    jumlah,
    algoritma,
    pivot,
    urutan,
    sedangMengurutkan,
    errorSorting,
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
                    disabled={sedangMengurutkan}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-40"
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
                    disabled={sedangMengurutkan}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-40"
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
                    disabled={algoritma !== "quick" || sedangMengurutkan}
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
                    disabled={sedangMengurutkan}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 disabled:opacity-40"
                >
                    <option value="asc">Terlama ke terbaru</option>
                    <option value="desc">Terbaru ke terlama</option>
                </select>
            </label>

            <div className="flex items-end gap-2">
                <button
                    onClick={onSort}
                    disabled={sedangMengurutkan}
                    className="flex-1 rounded-md bg-blue-500 px-4 py-2 font-medium hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {sedangMengurutkan
                        ? "Sedang mengurutkan..."
                        : "Urutkan"}
                </button>

                <button
                    onClick={onShuffle}
                    disabled={sedangMengurutkan}
                    className="rounded-md border border-zinc-700 px-4 py-2 text-zinc-300 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Acak
                </button>
            </div>

            {sedangMengurutkan && (
                <p role="status" className="text-sm text-blue-400 sm:col-span-2 lg:col-span-5">
                    Pengurutan sedang berlangsung. Silakan tunggu.
                </p>
            )}

            {errorSorting && (
                <p role="alert" className="text-sm text-red-400 sm:col-span-2 lg:col-span-5">
                    {errorSorting}
                </p>
            )}
        </div>
    );
}