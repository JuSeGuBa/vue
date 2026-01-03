<script setup>
import HeaderComponent from "../components/HeaderComponent.vue";
import { onUpdated, reactive } from "vue";
import { useMovieStore } from "../stores/movie";
import router from "../router";

const movieStore = useMovieStore();

const movie = reactive({
  title: "",
  duration: 0,
  director: "",
});

const handleSubmit = () => {
  if (!movie.title || !movie.duration || !movie.director) {
    alert("Rellena todo");
    return;
  }

  // Agregar la película al store
  movieStore.addMovie({
    title: movie.title,
  });

  // Limpiar los campos
  movie.title = "";
  movie.duration = 0;
  movie.director = "";

  router.push({ name: "movies" });
};

onUpdated(() => {
  console.log("create movie ONUPTAED");
});
</script>

<template>
  <HeaderComponent />

  <form @submit.prevent="handleSubmit" class="form-container">
    <input v-model="movie.title" placeholder="Título" class="input" type="text" />
    <input
      v-model.number="movie.duration"
      placeholder="Duración (minutos)"
      class="input"
      type="number"
    />
    <input v-model="movie.director" placeholder="Director" class="input" type="text" />
    <button type="submit" class="btn">Agregar</button>
  </form>
</template>

<style scoped>
.form-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 300px;
  margin: 20px auto;
}

.input {
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.btn {
  background-color: #007bff;
  color: white;
  padding: 8px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.btn:hover {
  background-color: #0056b3;
}
</style>
