export function compareMoviesByReleaseDate(movieA, movieB) {
    if(movieA.release_date < movieB.release_date) {
        return -1;
    }

    if(movieA.release_date > movieB.release_date) {
        return 1;
    }

    return 0;
}