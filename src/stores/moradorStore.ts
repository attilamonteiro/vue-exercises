import { defineStore } from "pinia";
import CustomStore from "devextreme/data/custom_store";
import { Morador } from "src/types/models"; // Assumindo que criou a interface

// Movemos o mock para fora do defineStore para persistir na memória enquanto a aba estiver aberta
const mockMoradores: Morador[] = [
  {
    id: 1,
    condominioId: 10,
    nome: "Carlos Silva",
    cpf: "123.456.789-00",
    apartamento: "101",
    veiculos: [{ placa: "ABC-1234", modelo: "Civic", cor: "Preto" }],
  },
];

export const useMoradorStore = defineStore("morador", () => {
  // Simula o GET (Leitura)
  const getMoradoresDx = (condominioId: number) => {
    return new CustomStore({
      key: "id",
      load: async () => {
        console.log("🔄 Buscando dados atualizados...");
        await new Promise((r) => setTimeout(r, 300)); // Delay fake
        return {
          data: mockMoradores.filter((m) => m.condominioId === condominioId),
          totalCount: mockMoradores.length,
        };
      },
    });
  };

  // Simula o POST (Criação) - O Passo Novo
  const addMorador = async (novoMorador: Omit<Morador, "id">) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newId = mockMoradores.length + 1;
        mockMoradores.push({ ...novoMorador, id: newId });
        console.log('✅ Morador salvo no "Banco":', novoMorador);
        resolve();
      }, 500);
    });
  };

  return { getMoradoresDx, addMorador };
});
