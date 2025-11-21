<template>
  <div class="q-pa-md">
    <DxDataGrid 
      :data-source="patients" 
      :show-borders="true"
    >
      <DxColumn data-field="id" :width="50" />
      <DxColumn data-field="name" caption="Nome" />
      <DxColumn data-field="age" caption="Idade" />
      
      <DxColumn type="buttons" :width="120">
        <DxButton icon="event" @click="openHistory" />
      </DxColumn>
    </DxDataGrid>

    <PatientHistoryDialog
      v-model:visible="showDialog"
      :patient-id="selectedPatientId"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
// @ts-ignore
import { DxDataGrid, DxColumn, DxButton } from "devextreme-vue/data-grid";
import PatientHistoryDialog from "./PatientHistoryDialog.vue";

// --- DADOS ---
const patients = [
  { id: 1, name: "Attila Abreu", age: 30 },
  { id: 2, name: "João Silva", age: 45 },
];

// --- ESTADO ---
const showDialog = ref(false);
const selectedPatientId = ref<number | null>(null);

// --- AÇÕES ---
const openHistory = (e: any) => {
  const rowData = e.row?.data; 
  if (rowData) {
    selectedPatientId.value = rowData.id;
    showDialog.value = true;
  }
};

// ZERO lógica de tema aqui!
</script>