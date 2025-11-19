<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center column q-gutter-md">
        <div class="text-h4">Sistema de Condomínios</div>

        <q-btn
          color="secondary"
          label="Gerenciar Condomínio 10 (Solaris)"
          @click="abrirGestao(10)"
          icon="apartment"
        />

        <q-btn
          color="secondary"
          label="Gerenciar Condomínio 20 (Vila Nova)"
          @click="abrirGestao(20)"
          icon="apartment"
        />

        <MoradoresPopup
          :visible="isPopupOpen"
          :condominio-id="selectedCondominioId"
          @close="isPopupOpen = false"
        />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from "vue";
import MoradoresPopup from "./components/MoradoresPopup.vue";
import 'devextreme/dist/css/dx.light.css';
const isPopupOpen = ref(false);
const selectedCondominioId = ref<number | null>(null);

const abrirGestao = (id: number) => {
  selectedCondominioId.value = id;
  isPopupOpen.value = true;
};
</script>
