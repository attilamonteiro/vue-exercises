<template>
  <DxTabPanel
    :items="tabs"
    tabs-position="top"
    icon-position="start"
    v-model:selected-index="selectedTabIndex"
  >
    <template #item="{ data }">
      <component
        :is="data.component"
        v-on="data.on || {}"
        v-bind="data.ref ? { ref: data.ref } : {}"
      />
    </template>
  </DxTabPanel>
</template>

<script setup lang="ts">
import { computed, ref as vueRef, watch } from "vue";
import TradeFormExample from "./TradeFormExample.vue";
import AssetViewerExample from "./AssetViewerExample.vue";
import CashViewerExample from "./CashViewerExample.vue";
import WireViewerExample from "./WireViewerExample.vue";

interface TabItem {
  title: string;
  icon: string;
  component: any;
  on?: Record<string, (payload: any) => void>;
}

const selectedTabIndex = vueRef(0);
const tradeFormRef = vueRef<any>(null);

// Watch for query parameter example
watch(selectedTabIndex, () => {
  console.log("Tab changed to:", selectedTabIndex.value);
});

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
  {
    title: "Visualizador de Wires",
    icon: "fa fa-chart-bar",
    component: WireViewerExample,
    on: { clone: handleClone },
  },
]);

function handleClone(cloneData: any) {
  selectedTabIndex.value = 0;
  console.log("Cloning data:", cloneData);
  tradeFormRef.value?.setCloneData?.(cloneData);
}
</script>

<style scoped lang="scss">
:deep(.dx-tabs-wrapper) {
  justify-content: center;
}
</style>
