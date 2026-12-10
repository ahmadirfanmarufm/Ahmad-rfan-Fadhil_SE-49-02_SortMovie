
import { selectionSort } from "../src/algoritma/selectionSort.js";

const movies = [
  { title: "Film A", release_date: "2000-01-01" },
  { title: "Film B", release_date: "1995-01-01" },
  { title: "Film C", release_date: "2010-01-01" },
  { title: "Film D", release_date: "1990-01-01" },
];

const ascending = selectionSort(movies, { order: "asc" });
const descending = selectionSort(movies, { order: "desc" });

console.log("Ascending:");
console.log(ascending.sortedMovies.map((movie) => movie.release_date));

console.log("Descending:");
console.log(descending.sortedMovies.map((movie) => movie.release_date));

console.log("Metrics:");
console.log(ascending.metrics);

console.log("Original data unchanged:");
console.log(movies.map((movie) => movie.release_date));
