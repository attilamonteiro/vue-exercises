<template>
  <div>
    <h3>Visualizador de Ativos</h3>
    <ul>
      <li
        v-for="asset in assets"
        :key="asset.id"
      >
        {{ asset.name }} - Quantidade: {{ asset.quantity }}
        <button @click="cloneAsset(asset)">Clonar</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  clone: [data: any];
}>();

const assets = ref([
  { id: 1, name: "Ação XYZ", quantity: 100 },
  { id: 2, name: "Fundo ABC", quantity: 50 },
]);

function cloneAsset(asset: any) {
  emit("clone", { ...asset });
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
