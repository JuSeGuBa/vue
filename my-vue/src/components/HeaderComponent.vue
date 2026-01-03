<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useUserStore } from "../stores/user"; // ✅ nombre correcto

const emit = defineEmits<{
  (e: "login", name: string): void;
}>();

const userName = ref("Sebas");

const login = () => {
  emit("login", userName.value);
};

const userStore = useUserStore();

onMounted(() => {
  userStore.getUser();
});
</script>

<template>
  <div>
    <header class="header">
      <h1>Movies</h1>

      <div class="login">
        <p v-if="userStore.user">{{ userStore.user.name }}</p>
        <button @click="userStore.getUser()">LOGIN</button>
      </div>

      <nav>
        <ul class="nav-list">
          <li>
            <router-link class="link" to="/">Home</router-link>
          </li>
          <li>
            <router-link class="link" to="/movies">Movies</router-link>
          </li>
          <li>
            <router-link class="link" to="/create">Create Movies</router-link>
          </li>
        </ul>
      </nav>
    </header>
  </div>
</template>

<style></style>
