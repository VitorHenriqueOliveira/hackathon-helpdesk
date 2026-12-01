// Mesmo formato do JSON que a API Java devolve
export type StatusChamado = 'ABERTO' | 'EM_ATENDIMENTO' | 'RESOLVIDO';

export interface Chamado {
  id?: number;
  titulo: string;
  descricao: string;
  solicitante: string;
  status?: StatusChamado;
}
