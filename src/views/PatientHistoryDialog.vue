<template>
  <DxPopup
    :visible="visible"
    :width="700"
    height="auto"
    :title="`Gerenciar Paciente #${patientId}`"
    @showing="onShowing"
    @hiding="onHiding"
    :modal="true"
    :show-close-button="true"
  >
    <template #content>
      <div class="dialog-content">
        <fieldset class="q-mb-md">
          <legend>Histórico Clínico</legend>
          <DxDataGrid
            :data-source="historyDataSource"
            :show-borders="true"
            height="150"
          >
            <DxColumn data-field="date" caption="Data" data-type="date" />
            <DxColumn data-field="doctor" caption="Médico" />
            <DxColumn data-field="diagnosis" caption="Diagnóstico" />
          </DxDataGrid>
        </fieldset>

        <fieldset>
          <legend>Novo Agendamento</legend>

          <div class="form-grid">
            <div class="field">
              <label>Especialidade:</label>
              <DxSelectBox
                v-model:value="form.specialtyId"
                :data-source="specialtiesList"
                display-expr="name"
                value-expr="id"
                placeholder="Selecione..."
                @value-changed="onSpecialtyChanged"
              />
            </div>

            <div class="field">
              <label>Médico:</label>
              <DxSelectBox
                v-model:value="form.doctorId"
                :data-source="doctorsDataSource"
                display-expr="name"
                value-expr="id"
                placeholder="Selecione..."
                :disabled="!form.specialtyId"
                no-data-text="Selecione uma especialidade primeiro"
                @value-changed="onDoctorChanged"
              />
            </div>

            <div class="field">
              <label>Horário:</label>
              <DxSelectBox
                v-model:value="form.slotId"
                :data-source="slotsDataSource"
                display-expr="time"
                value-expr="id"
                placeholder="Selecione..."
                :disabled="!form.doctorId"
                no-data-text="Selecione um médico primeiro"
              />
            </div>
          </div>

          <div class="actions q-mt-md">
            <DxButton
              text="Limpar Filtros"
              styling-mode="text"
              type="normal"
              class="q-mr-sm"
              @click="handleClear"
            />

            <DxButton
              text="Agendar"
              type="default"
              :disabled="!isFormValid"
              @click="handleSave"
            />
          </div>
        </fieldset>
      </div>
    </template>
  </DxPopup>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { DxPopup } from "devextreme-vue/popup";
import { DxDataGrid, DxColumn } from "devextreme-vue/data-grid";
import { DxSelectBox } from "devextreme-vue/select-box";
import { DxButton } from "devextreme-vue/button";
import { useClinicStore } from "../stores/clinicStore";

// --- PROPS & EMITS ---
const props = defineProps<{
  visible: boolean;
  patientId: number | null;
}>();

const emit = defineEmits(["update:visible"]);

// --- STORE & STATE ---
const clinicStore = useClinicStore();

const historyDataSource = ref<any>(null);
const specialtiesList = ref<any[]>([]);
const doctorsDataSource = ref<any>(null);
const slotsDataSource = ref<any>(null);

const form = ref({
  specialtyId: null,
  doctorId: null,
  slotId: null,
});

const isFormValid = computed(() => {
  return form.value.specialtyId && form.value.doctorId && form.value.slotId;
});

// ============================================================================
// LOGICA DE EVENTOS
// ============================================================================

const onShowing = async () => {
  console.log("🔓 Abrindo modal para Paciente:", props.patientId);
  
  // Reset Inicial
  handleClear(); 

  // Carga Inicial
  specialtiesList.value = await clinicStore.getSpecialties();

  if (props.patientId) {
    historyDataSource.value = await clinicStore.getPatientHistory(props.patientId);
  }
};

const onHiding = () => {
  emit("update:visible", false);
  historyDataSource.value = null;
};

const onSpecialtyChanged = async (e: any) => {
  const newSpecialtyId = e.value;
  
  // Limpa filhos
  form.value.doctorId = null;
  form.value.slotId = null;
  doctorsDataSource.value = null;
  slotsDataSource.value = null;

  if (newSpecialtyId) {
    doctorsDataSource.value = await clinicStore.getDoctorsBySpecialty(newSpecialtyId);
  }
};

const onDoctorChanged = async (e: any) => {
  const newDoctorId = e.value;
  
  // Limpa filhos
  form.value.slotId = null;
  slotsDataSource.value = null;

  if (newDoctorId) {
    slotsDataSource.value = await clinicStore.getSlotsByDoctor(newDoctorId);
  }
};

// --- SOLUÇÃO DO DESAFIO ---
const handleClear = () => {
  // Reseta o objeto do formulário
  form.value = {
    specialtyId: null,
    doctorId: null,
    slotId: null,
  };
  
  // Reseta os datasources dependentes (esconde as listas)
  doctorsDataSource.value = null;
  slotsDataSource.value = null;
  
  // NOTA: Não limpamos specialtiesList pois é a raiz
};

const handleSave = () => {
  console.log("💾 Salvando:", { ...form.value, patientId: props.patientId });
  emit("update:visible", false);
};
</script>

<style scoped>
.dialog-content { padding: 10px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin-top: 10px; }
.field { display: flex; flex-direction: column; gap: 5px; font-weight: bold; }
.actions { display: flex; justify-content: flex-end; align-items: center; }
</style>