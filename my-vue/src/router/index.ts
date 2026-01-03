import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Movies from "../views/Movies.vue";
import CreateMovie from "../views/CreateMovie.vue";
import MovieDetails from "../views/movieDetails.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/movies",
      name: "movies",
      component: Movies,
    },
    {
      path: "/movies/:movieTitle",
      name: "movieDetails",
      component: MovieDetails,
    },
    {
      path: "/create",
      name: "createmovie",
      component: CreateMovie,
    },
  ],
});

export default router;
