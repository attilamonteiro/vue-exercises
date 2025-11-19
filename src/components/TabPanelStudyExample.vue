<template>
  <div>
    <h2>Exemplo de Estudo: TabPanel com Vue.js</h2>
    <p>
      Este exemplo demonstra o uso de abas (tabs) em Vue.js usando um componente
      customizado com slots para renderizar o conteúdo.
    </p>

    <CustomTabPanel
      :items="tabs"
      v-model:selected-index="selectedTabIndex"
    >
      <template #item="{ data }">
        <component
          :is="data.component"
          v-on="data.on || {}"
          v-bind="data.ref ? { ref: data.ref } : {}"
        />
      </template>
    </CustomTabPanel>
  </div>
</template>

<script setup lang="ts">
import { computed, ref as vueRef } from "vue";
import CustomTabPanel from "./CustomTabPanel.vue";

// Componentes de exemplo (simplificados para estudo)
import TradeFormExample from "./TradeFormExample.vue";
import AssetViewerExample from "./AssetViewerExample.vue";
import CashViewerExample from "./CashViewerExample.vue";

interface TabItem {
  title: string;
  icon: string;
  component: any;
  on?: Record<string, (payload: any) => void>;
  ref?: any;
}

const selectedTabIndex = vueRef(0);
const tradeFormRef = vueRef<any>(null);

const tabs = computed<TabItem[]>(() => [
  {
    title: "Novo Trade",
    icon: "add",
    component: TradeFormExample,
    ref: tradeFormRef,
  },
  {
    title: "Visualizador de Ativos",
    icon: "fa fa-money-bill-transfer",
    component: AssetViewerExample,
    on: { clone: handleClone },
  },
  {
    title: "Visualizador de Caixa",
    icon: "fa fa-money-bill",
    component: CashViewerExample,
    on: { clone: handleClone },
  },
]);

function handleClone(cloneData: any) {
  // Muda para a aba do formulário
  selectedTabIndex.value = 0;
  // Simula o preenchimento do formulário com dados clonados
  console.log("Dados clonados:", cloneData);
  tradeFormRef.value?.setCloneData?.(cloneData);
}
</script>

<style scoped>
h2 {
  text-align: center;
  margin-bottom: 20px;
}

p {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}
</style>
