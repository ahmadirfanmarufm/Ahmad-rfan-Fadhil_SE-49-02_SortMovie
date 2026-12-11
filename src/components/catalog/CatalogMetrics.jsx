
export default function CatalogMetrics({ hasil }) {
    if (!hasil) return null;

    return (
        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <div className="rounded-lg border border-zinc-800 p-4">
                <div className="text-zinc-400">Waktu eksekusi</div>
                <div className="mt-1 text-xl font-semibold">
                    {hasil.waktu.toFixed(3)} ms
                </div>
            </div>

            <div className="rounded-lg border border-zinc-800 p-4">
                <div className="text-zinc-400">Perbandingan</div>
                <div className="mt-1 text-xl font-semibold">
                    {hasil.metrics.perbandingan.toLocaleString("id-ID")}
                </div>
            </div>

            <div className="rounded-lg border border-zinc-800 p-4">
                <div className="text-zinc-400">Pertukaran</div>
                <div className="mt-1 text-xl font-semibold">
                    {hasil.metrics.tukar.toLocaleString("id-ID")}
                </div>
            </div>
        </div>
    );
}
