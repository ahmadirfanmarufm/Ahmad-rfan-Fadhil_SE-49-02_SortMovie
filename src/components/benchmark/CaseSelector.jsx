"use client";

const CASE_OPTIONS = [
    {
        value: "best",
        label: "Best Case",
        description: "Kondisi input terbaik.",
    },
    {
        value: "average",
        label: "Average Case",
        description: "Kondisi input rata-rata.",
    },
    {
        value: "worst",
        label: "Worst Case",
        description: "Kondisi input terburuk.",
    },
];

export default function CaseSelector({ kasus = "average", onChange }) {
    return(
        <section className="rounded-xl border border-zinc-800 p-5">
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-white">Kondisi pengujian</h2>
                <p className="mt-1 text-sm text-zinc-400">Pilih kondisi input yang ingin dibandingkan</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3" >
                {CASE_OPTIONS.map((option) => {
                    const isSelected = kasus === option.value;

                    return(
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange?.(option.value)}
                            aria-pressed={isSelected}
                            className={`rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                                isSelected ? "border-blue-500 bg-blue-500/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span
                                    className={`font-medium ${isSelected ? "text-blue-400" : "text-white"}`}
                                >
                                    {option.label}
                                </span>

                                <span
                                    className={`h-4 w-4 rounded-full border-2 ${isSelected ? "border-blue-500 bg-blue-500" : "border-zinc-600"}`}
                                />
                            </div>

                            <p className="mt-2 text-sm text-zinc-400">
                                {option.description}
                            </p>
                        </button>
                    )
                })}
            </div>
        </section>
    )
}