export interface Morador {
  id: number;
  condominioId: number;
  nome: string;
  cpf: string;
  apartamento: string;
  veiculos: { placa: string; modelo: string; cor: string }[] | null;
}
