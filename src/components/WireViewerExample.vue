<template>
  <div>
    <h3>Visualizador de Wires</h3>
    <ul>
      <li
        v-for="wire in wireItems"
        :key="wire.id"
      >
        {{ wire.description }} - Status: {{ wire.status }}
        <button @click="cloneWire(wire)">Clonar</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits<{
  clone: [data: any];
}>();

const wireItems = ref([
  { id: 1, description: "Wire para cliente A", status: "Pendente" },
  { id: 2, description: "Wire para cliente B", status: "Aprovado" },
]);

function cloneWire(wire: any) {
  emit("clone", { ...wire });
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
