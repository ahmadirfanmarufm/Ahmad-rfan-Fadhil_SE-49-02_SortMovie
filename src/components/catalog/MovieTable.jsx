
"use client";

import { useEffect, useState } from "react";

const DATA_PER_HALAMAN = 100;

export default function MovieTable({ films }) {
    const [halaman, setHalaman] = useState(1);

    const totalHalaman = Math.max(
        1,
        Math.ceil(films.length / DATA_PER_HALAMAN)
    );

    const indeksAwal = (halaman - 1) * DATA_PER_HALAMAN;
    const indeksAkhir = Math.min(
        indeksAwal + DATA_PER_HALAMAN,
        films.length
    );

    const filmDitampilkan = films.slice(indeksAwal, indeksAkhir);

    return (
        <div className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-400">
                <p>
                    Menampilkan {films.length === 0 ? 0 : indeksAwal + 1}
                    {"–"}{indeksAkhir} dari {films.length.toLocaleString("id-ID")} film
                </p>

                <p>
                    Halaman {halaman} dari {totalHalaman}
                </p>
            </div>

            <div className="max-h-[60vh] overflow-auto rounded-xl border border-zinc-800">
                <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-zinc-900 text-zinc-400">
                        <tr>
                            <th className="px-4 py-3 font-medium">No</th>
                            <th className="px-4 py-3 font-medium">Judul</th>
                            <th className="px-4 py-3 font-medium">Tanggal rilis</th>
                            <th className="px-4 py-3 font-medium">Genre</th>
                            <th className="px-4 py-3 font-medium">Popularitas</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filmDitampilkan.map((film, i) => (
                            <tr
                                key={film.recordKey}
                                className="border-t border-zinc-800"
                            >
                                <td className="px-4 py-2 text-zinc-500">
                                    {indeksAwal + i + 1}
                                </td>

                                <td className="px-4 py-2">
                                    {film.title}
                                </td>

                                <td className="whitespace-nowrap px-4 py-2">
                                    {film.release_date}
                                </td>

                                <td className="px-4 py-2 text-zinc-400">
                                    {film.genres.join(", ") || "-"}
                                </td>

                                <td className="px-4 py-2 text-zinc-400">
                                    {film.popularity === null
                                        ? "-"
                                        : film.popularity.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
                <button
                    onClick={() => setHalaman((prev) => prev - 1)}
                    disabled={halaman === 1}
                    className="rounded-md border border-zinc-700 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Sebelumnya
                </button>

                <button
                    onClick={() => setHalaman((prev) => prev + 1)}
                    disabled={halaman === totalHalaman}
                    className="rounded-md border border-zinc-700 px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Berikutnya
                </button>
            </div>
        </div>
    );
}