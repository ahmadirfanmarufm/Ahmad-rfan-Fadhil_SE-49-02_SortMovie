
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-white">
      <div className="flex flex-col items-center gap-5 text-center">
        <span className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
          MovieSort Date
        </span>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Explore Movies.
          <br />
          <span className="text-blue-400">Understand Sorting.</span>
        </h1>

        <p className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
          Explore a movie collection and discover how Selection Sort and
          Quick Sort organize movies based on their release dates.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href="/catalog"
            className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-600"
          >
            Explore Movies
          </a>

          <a
            href="/benchmark"
            className="rounded-lg border border-zinc-700 px-6 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800"
          >
            View Benchmark
          </a>
        </div>
      </div>
    </main>
  );
}
