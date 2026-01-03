<script setup>
import HeaderComponent from "../components/HeaderComponent.vue";
import { useMovieStore } from "../stores/movie";
import { computed, onMounted, onUnmounted } from "vue";

const movieStore = useMovieStore();

// Asegúrate de que las películas tengan título
const moviesWithTitles = computed(() =>
  movieStore.movies.filter((movie) => movie.title && movie.title.trim() !== "")
);

onMounted(() => {
  console.log("movie component m,ouentd");
});

onUnmounted(() => {
  console.log("movie component UNmonted");
});
</script>

<template>
  <HeaderComponent />

  <div class="movies">
    <ul>
      <li v-for="movie in moviesWithTitles" :key="movie.title" class="movie">
        <h2>
          <RouterLink
            :to="{
              name: 'movieDetails',
              params: {
                movieTitle: movie.title.replace(/\s+/g, '-'), // Sanitiza el título
              },
            }"
          >
            {{ movie.title }}
          </RouterLink>
        </h2>
      </li>
    </ul>
  </div>
</template>
