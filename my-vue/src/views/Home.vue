<script setup>
import { ref } from "vue";
import HeaderComponent from "../components/HeaderComponent.vue";
const counter = ref(1);
</script>
<template>
  <HeaderComponent></HeaderComponent>
  <h1>HOME</h1>
  <h2 id="counter">
    Counter: {{ counter }}
    <button @click="counter++" id="counter-btn">+</button>
  </h2>
</template>
<style></style>
