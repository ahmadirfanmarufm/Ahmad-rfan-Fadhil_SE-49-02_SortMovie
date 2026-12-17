
"use client";

const UKURAN_DATA = [100, 200, 400, 600, 800, 1000, 2000, 5000, 10000];

export default function BenchmarkSizeSelector({ selectedSizes = [], onChange, disabled = false }) {
    function toggleSize(size) {
        const isSelected = selectedSizes.includes(size);

        if (isSelected) {
            if (selectedSizes.length <= 2) return;

            onChange(selectedSizes.filter((item) => item !== size));
            return;
        }

        onChange([...selectedSizes, size]);
    }

    return (
        <section className="rounded-xl border border-zinc-800 p-5">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-white">
                    Pilih Ukuran Data
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                    Pilih minimal 2 dari 9 ukuran data yang tersedia.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {UKURAN_DATA.map((size) => {
                    const isSelected = selectedSizes.includes(size);

                    return (
                        <label
                            key={size}
                            className={`flex items-center gap-3 rounded-lg border p-3 transition-colors ${
                                isSelected
                                    ? "border-blue-500 bg-blue-500/10"
                                    : "border-zinc-800 bg-zinc-900"
                            } ${
                                disabled
                                    ? "cursor-not-allowed opacity-50"
                                    : "cursor-pointer hover:border-zinc-600"
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={isSelected}
                                disabled={disabled}
                                onChange={() => toggleSize(size)}
                                className="h-4 w-4 accent-blue-500"
                            />

                            <span className="text-sm font-medium text-white">
                                {size.toLocaleString("id-ID")}
                            </span>
                        </label>
                    );
                })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-sm text-zinc-400">
                    {selectedSizes.length} dari {UKURAN_DATA.length} ukuran dipilih
                </p>

                <p className={`text-sm font-medium ${
                    selectedSizes.length >= 2
                        ? "text-green-400"
                        : "text-amber-400"
                }`}>
                    {selectedSizes.length >= 2
                        ? "Memenuhi syarat"
                        : `Pilih ${2 - selectedSizes.length} lagi`}
                </p>
            </div>
        </section>
    );
}
