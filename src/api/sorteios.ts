import api from './client';
import { Sorteio, Participacao, ParticiparSorteioResponse } from '../types';

/**
 * Lista todos os sorteios disponíveis
 */
export const listarSorteios = async (): Promise<Sorteio[]> => {
  const response = await api.get<Sorteio[]>('/api/sorteios');
  return response.data;
};

/**
 * Busca detalhes de um sorteio específico
 */
export const buscarSorteio = async (id: string): Promise<Sorteio> => {
  const response = await api.get<Sorteio>(`/api/sorteios/${id}`);
  return response.data;
};

/**
 * Participa de um sorteio e retorna o número da sorte
 */
export const participarSorteio = async (id: string): Promise<ParticiparSorteioResponse> => {
  const response = await api.post<ParticiparSorteioResponse>(`/api/sorteios/${id}/participar`);
  return response.data;
};

/**
 * Lista todas as participações de um sorteio específico
 */
export const listarParticipacoes = async (id: string): Promise<Participacao[]> => {
  const response = await api.get<Participacao[]>(`/api/sorteios/${id}/participacoes`);
  return response.data;
};
