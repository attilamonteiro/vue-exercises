<template>
  <div>
    <h3>Formulário de Trade</h3>
    <form @submit.prevent="submitForm">
      <label>
        Ativo:
        <input
          v-model="formData.asset"
          type="text"
          required
        />
      </label>
      <br />
      <label>
        Quantidade:
        <input
          v-model="formData.quantity"
          type="number"
          required
        />
      </label>
      <br />
      <button type="submit">Enviar Trade</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const formData = ref({
  asset: "",
  quantity: 0,
});

function submitForm() {
  console.log("Trade enviado:", formData.value);
  // Reset form
  formData.value = { asset: "", quantity: 0 };
}

function setCloneData(data: any) {
  formData.value = { ...data };
}

// Expose setCloneData for parent
defineExpose({ setCloneData });
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  display: flex;
  flex-direction: column;
}

input {
  margin-top: 5px;
  padding: 5px;
}

button {
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}
</style>
