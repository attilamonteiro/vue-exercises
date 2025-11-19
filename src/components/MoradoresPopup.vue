<template>
  <DxPopup
    :visible="visible"
    :title="`Gerenciar Moradores - Condomínio ${condominioId}`"
    :width="1200"
    height="auto"
    @showing="loadData"
    @hiding="onClose"
    :show-close-button="true"
    :modal="true"
  >
    <template #content>
      <div class="q-pa-md">
        <div class="q-mb-md">
          <DxButton
            text="Novo Morador"
            icon="add"
            type="default"
            styling-mode="contained"
            @click="openNewMoradorForm"
          />
        </div>

        <DxDataGrid
          ref="dataGridRef"
          :data-source="dataSource"
          :show-borders="true"
          :remote-operations="true"
          height="400"
        >
          <DxScrolling mode="virtual" />
          <DxColumn
            data-field="id"
            caption="ID"
            :width="50"
          />
          <DxColumn
            data-field="nome"
            caption="Nome"
          />
          <DxColumn
            data-field="apartamento"
            caption="Apto"
            :width="100"
          />

          <DxColumn
            caption="Veículos"
            data-field="veiculos"
            cell-template="veiculosTemplate"
          />
          <template #veiculosTemplate="{ data }">
            <div v-if="data.data.veiculos">
              <span
                v-for="v in data.data.veiculos"
                :key="v.placa"
                class="text-primary text-bold"
              >
                🚗 {{ v.modelo }}
              </span>
            </div>
            <div
              v-else
              class="text-grey text-italic"
            >
              A pé
            </div>
          </template>
        </DxDataGrid>
      </div>
    </template>
  </DxPopup>

  <NewMoradorDialog
    :visible="showNewForm"
    :condominio-id="condominioId || 0"
    @close="showNewForm = false"
    @saved="onMoradorSaved"
  />
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { DxDataGrid, DxColumn, DxScrolling } from "devextreme-vue/data-grid";
import { DxPopup } from "devextreme-vue/popup";
import { DxButton } from "devextreme-vue/button";
import { useMoradorStore } from "../stores/moradorStore";
import NewMoradorDialog from "./NewMoradorDialog.vue"; // Importação

const props = defineProps<{ visible: boolean; condominioId: number | null }>();
const emit = defineEmits(["close"]);

const store = useMoradorStore();
const dataSource = ref<any>(null);
const dataGridRef = ref<any>(null);
const showNewForm = ref(false);

// Carrega dados
const loadData = () => {
  if (!props.condominioId) return;
  dataSource.value = store.getMoradoresDx(props.condominioId);
};

// Abre Modal de Cadastro
const openNewMoradorForm = () => {
  showNewForm.value = true;
};

// Callback quando o cadastro é salvo com sucesso
const onMoradorSaved = () => {
  showNewForm.value = false;

  // O PULO DO GATO: Atualizar a Grid sem recarregar a página
  if (dataGridRef.value?.instance) {
    console.log("🔄 Recarregando Grid...");
    dataGridRef.value.instance.refresh();
  }
};

const onClose = () => {
  emit("close");
};

watch(
  () => props.condominioId,
  (val) => {
    if (props.visible && val) loadData();
  }
);
</script>
