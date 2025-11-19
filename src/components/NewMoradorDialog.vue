<template>
  <q-dialog
    :model-value="visible"
    persistent
    @hide="close"
  >
    <q-card style="min-width: 400px">
      <q-card-section class="bg-primary text-white">
        <div class="text-h6">Novo Morador</div>
      </q-card-section>

      <q-card-section class="q-pt-md">
        <q-form
          @submit="save"
          class="q-gutter-md"
        >
          <q-input
            v-model="form.nome"
            label="Nome Completo"
            outlined
            dense
            :rules="[(val) => !!val || 'Campo obrigatório']"
          />

          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input
                v-model="form.cpf"
                label="CPF"
                mask="###.###.###-##"
                outlined
                dense
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="form.apartamento"
                label="Apartamento"
                outlined
                dense
              />
            </div>
          </div>

          <q-input
            v-model="veiculoModelo"
            label="Modelo do Veículo (Opcional)"
            outlined
            dense
            placeholder="Ex: Fiat Uno"
          />

          <div class="row justify-end q-mt-md">
            <q-btn
              label="Cancelar"
              color="grey"
              flat
              @click="close"
            />
            <q-btn
              label="Salvar"
              type="submit"
              color="primary"
              :loading="loading"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from "vue";
import { useMoradorStore } from "../stores/moradorStore";

const props = defineProps<{ visible: boolean; condominioId: number }>();
const emit = defineEmits(["close", "saved"]);

const store = useMoradorStore();
const loading = ref(false);

// Estado do formulário
const form = reactive({
  nome: "",
  cpf: "",
  apartamento: "",
});
const veiculoModelo = ref("");

const resetForm = () => {
  form.nome = "";
  form.cpf = "";
  form.apartamento = "";
  veiculoModelo.value = "";
};

// Resetar formulário sempre que abrir
watch(
  () => props.visible,
  (val) => {
    if (val) resetForm();
  }
);

const close = () => {
  emit("close");
};

const save = async () => {
  loading.value = true;
  try {
    // Monta o objeto conforme a interface
    await store.addMorador({
      condominioId: props.condominioId,
      nome: form.nome,
      cpf: form.cpf,
      apartamento: form.apartamento,
      veiculos: veiculoModelo.value
        ? [{ modelo: veiculoModelo.value, placa: "NEW-0000", cor: "Branco" }]
        : null,
    });

    emit("saved"); // Avisa o pai que salvou
  } finally {
    loading.value = false;
  }
};
</script>
