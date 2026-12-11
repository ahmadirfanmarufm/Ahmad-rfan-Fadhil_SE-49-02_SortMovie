
export default function MovieTable({ films }) {
    return (
        <div className="mt-6 max-h-[60vh] overflow-auto rounded-xl border border-zinc-800">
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
                    {films.map((film, i) => (
                        <tr
                            key={film.recordKey}
                            className="border-t border-zinc-800"
                        >
                            <td className="px-4 py-2 text-zinc-500">
                                {i + 1}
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
    );
}
