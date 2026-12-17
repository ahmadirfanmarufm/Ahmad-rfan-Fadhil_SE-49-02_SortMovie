
import { urutkanFilm } from "../strategies/sortingStrategy.js";

self.onmessage = (event) => {
  const { sampel, algoritma, urutan, pivot } = event.data;

  try {
    const waktuMulai = performance.now();

    const hasil = urutkanFilm(sampel, algoritma, {
      order: urutan,
      pivot,
    });

    const waktuSelesai = performance.now();

    self.postMessage({
      success: true,
      sortedMovies: hasil.sortedMovies,
      metrics: hasil.metrics,
      waktuEksekusi: waktuSelesai - waktuMulai,
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message || "Pengurutan gagal.",
    });
  }
};