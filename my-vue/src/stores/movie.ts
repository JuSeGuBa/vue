import { defineStore } from "pinia";
import { ref } from "vue";

interface Movie {
  title: string;
}

export const useMovieStore = defineStore(
  "movie",
  () => {
    const movies = ref<Movie[]>([
      { title: "avengers" },
      { title: "spiderman" },
      { title: "thor" },
    ]);

    const addMovie = (movie: Movie) => movies.value.push(movie);
    const getMovie = (movieTitle: string) => {
      return movies.value.find((movie) => movie.title === movieTitle);
    };
    return {
      movies,
      addMovie,
      getMovie,
    };
  },
  {
    persist: true,
  }
);
