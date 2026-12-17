
export default function CatalogMetrics({
    hasil,
    metrik,
    waktuEksekusi,
    algoritma,
    pivot,
}) {
    if (!hasil || !metrik || waktuEksekusi === null) {
        return null;
    }

    const daftarMetrik = [
        {
            label: "Perbandingan",
            nilai: metrik.perbandingan,
        },
        {
            label: "Pertukaran",
            nilai: metrik.tukar,
        },
        {
            label: "Waktu Eksekusi",
            nilai: `${waktuEksekusi.toFixed(4)} ms`,
        },
        {
            label: "Jumlah Film",
            nilai: hasil.length,
        },
    ];

    return (
        <section className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="mb-4">
                <h2 className="text-lg font-semibold">
                    Hasil Pengurutan
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                    {algoritma === "selection"
                        ? "Selection Sort"
                        : `Quick Sort — Pivot ${pivot}`}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {daftarMetrik.map((item) => (
                    <div
                        key={item.label}
                        className="rounded-lg bg-zinc-800 p-4"
                    >
                        <p className="text-sm text-zinc-400">
                            {item.label}
                        </p>

                        <p className="mt-2 text-xl font-bold">
                            {item.nilai}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
