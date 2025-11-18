<template>
  <div>
    <h3>Visualizador de Caixa</h3>
    <ul>
      <li
        v-for="cash in cashItems"
        :key="cash.id"
      >
        {{ cash.currency }} - Valor: {{ cash.amount }}
        <button @click="cloneCash(cash)">Clonar</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  clone: [data: any];
}>();

const cashItems = ref([
  { id: 1, currency: "USD", amount: 1000 },
  { id: 2, currency: "EUR", amount: 500 },
]);

function cloneCash(cash: any) {
  emit("clone", { ...cash });
}
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

button {
  padding: 5px 10px;
  background-color: #28a745;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #218838;
}
</style>
