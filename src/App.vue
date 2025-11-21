<template>
  <div class="app-layout">
    <header class="app-header q-pa-md">
      <div class="row justify-between items-center">
        <h1 class="text-h5 q-my-none">Medical App</h1>
        
        <DxButton
          :icon="themeStore.isDark ? 'moon' : 'sun'"
          :text="themeStore.isDark ? 'Modo Escuro' : 'Modo Claro'"
          styling-mode="outlined"
          @click="themeStore.toggleTheme"
        />
      </div>
    </header>

    <main>
      <PatientList />
    </main>
  </div>
</template>

<script setup lang="ts">
import { DxButton } from "devextreme-vue/button";
import PatientList from "./views/PatientList.vue";
import { useThemeStore } from "./stores/themeStore";

// Instancia a store
const themeStore = useThemeStore();
</script>

<style scoped>
.app-header {
  border-bottom: 1px solid #ddd;
  margin-bottom: 20px;
}
/* Ajuste de borda para dark mode via CSS nativo ou classe dinâmica */
</style>