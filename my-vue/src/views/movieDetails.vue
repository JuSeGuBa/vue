<script setup>
import { useRoute } from "vue-router";
import HeaderComponent from "../components/HeaderComponent.vue";
import { useMovieStore } from "../stores/movie";
import { watch, ref } from "vue";

const route = useRoute();
const movieStore = useMovieStore();

// Variables reactivas
const movieTitle = ref(route.params.movieTitle);
const movie = ref(movieStore.getMovie(movieTitle.value));

// Observa los cambios en el parámetro 'movieTitle'
watch(
  () => route.params.movieTitle,
  (newTitle) => {
    movieTitle.value = newTitle;
    movie.value = movieStore.getMovie(newTitle);
  }
);
</script>

<template>
  <HeaderComponent />

  <div v-if="!movie">
    <h2>La película no existe</h2>
  </div>

  <div v-else>
    <h2>Title: {{ movie.title }}</h2>

    <RouterLink
      :to="{
        name: 'movieDetails',
        params: {
          movieTitle: movie.title.replace(/\s+/g, '-'),
        },
      }"
    >
      Avengers
    </RouterLink>
  </div>
</template>
