<template>
  <div>
    <h2>Exemplo de Estudo: TabPanel com Vue.js</h2>
    <p>
      Este exemplo demonstra o uso de abas (tabs) em Vue.js sem bibliotecas
      externas, usando v-for e v-show para alternar entre componentes.
    </p>

    <div class="tabs">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        :class="{ active: selectedTabIndex === index }"
        @click="selectedTabIndex = index"
      >
        <i :class="tab.icon"></i> {{ tab.title }}
      </button>
    </div>

    <div class="tab-content">
      <component
        :is="tabs[selectedTabIndex].component"
        v-on="tabs[selectedTabIndex].on || {}"
        v-bind="
          tabs[selectedTabIndex].ref ? { ref: tabs[selectedTabIndex].ref } : {}
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref as vueRef } from "vue";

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
.tabs {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.tabs button {
  background: none;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
  border-bottom: 2px solid transparent;
  transition: border-color 0.3s;
}

.tabs button.active {
  border-bottom-color: #007bff;
  color: #007bff;
}

.tabs button:hover {
  background-color: #f8f9fa;
}

.tab-content {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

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
