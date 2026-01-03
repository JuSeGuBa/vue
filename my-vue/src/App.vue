<script setup>
import { computed, reactive, ref, watch, watchEffect } from "vue";
import HeaderComponent from "./components/HeaderComponent.vue";
import { RouterView } from "vue-router";
const text = "info edsde varibale en el apdre";
const person = {
  sex: "men",
  age: "18",
};

let number = ref(0);
// setInterval(() => {
//   number.value++;
// }, 1000);}

// const number = ref(0);
// const addOne = () => {
//   number.value++;
// };

let my = true;
const condition2 = false;
const condition = " ";
const myYo = ref("");
const myTu = ref("Sebasssssssssssssssssssssssssss");
const myLegth = computed(() => {
  return myTu.value.length;
});
const setNombre = () => {
  myTu.value = "Juan";
};
// watch(
//   myTu,
//   (newvalue, oldvalue) => {
//     console.log("nombre modificado", newvalue, oldvalue);
//   },
//   {
//     immediate: true,
//   }
// );
// watchEffect(() => {
//   console.log("nombre modificado", myTu.value);
// });j
const animals = [
  { id: 1, name: "dog" },
  { id: 2, name: "cat" },
  { id: 3, name: "bird" },
];
const setName = (e) => {
  myYo.value = e;
};
</script>

<template>
  <RouterView></RouterView>
  <!-- <h1>FORMS</h1>
  <form @submit.prevent="handleSubmit">
    <label for="title">Title</label>
    <input v-model="movie.title" type="text" id="title" />

    <label for="duration">Duration</label>
    <input v-model="movie.duration" type="number" id="duration" />

    <label for="director">Director</label>
    <input v-model="movie.director" type="text" id="director" />
    <button>enviar</button>
  </form> -->
  <!-- <HeaderComponent>
    <template v-slot:top> <h1>aqui hay un slot</h1> </template></HeaderComponent
  >
  <HeaderComponent>
    <template v-slot:bottom>
      <h1>aqui hay un slot pero se llama bottom</h1>
    </template></HeaderComponent
  > -->
  <!-- <HeaderComponent @login="setName"></HeaderComponent> -->
  <!-- <HeaderComponent msg="esto es info desde el padre"></HeaderComponent> -->
  <!-- <HeaderComponent :msg="text"></HeaderComponent> -->
  <!-- <HeaderComponent :msg="text" :person="person"></HeaderComponent> -->
  <!-- <h1 :class="my ? 'blue' : 'red'">puede ser false o true</h1> -->
  <!-- <h1 :class="{ red: my }">Oye esto es obligatorio</h1> -->
  <!-- <input type="text" v-model="myYo" /> -->
  <!-- <h2 @click="addOne">{{ number }}</h2> -->
  <!-- <h1 v-if="condition">La condicion si se cumple</h1>
  <h1 v-else-if="condition2">Condicion 2</h1>
  <h1 v-else>No se cumple las condiciones</h1> -->
  <!-- <div>
    <p v-for="(movie, index) in movies" :key="movie">{{ index + 1 }} - {{ movie }}</p>
  </div>
  <ul>
    <li v-for="animal in animals" :key="animal.id">
      {{ animal.name }}
    </li>
  </ul> -->
</template>

<style></style>
