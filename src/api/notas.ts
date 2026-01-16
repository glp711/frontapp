import api from './client';
import { Loja, NotaFiscal, UploadNotaRequest } from '../types';

/**
 * Lista todas as lojas disponíveis
 */
export const listarLojas = async (): Promise<Loja[]> => {
  const response = await api.get<Loja[]>('/api/notas/lojas');
  return response.data;
};

/**
 * Faz upload de uma nota fiscal e adiciona pontos
 */
export const uploadNota = async (dados: UploadNotaRequest): Promise<NotaFiscal> => {
  const response = await api.post<NotaFiscal>('/api/notas/upload', dados);
  return response.data;
};

/**
 * Busca o histórico de notas fiscais do usuário logado
 */
export const listarMinhasNotas = async (): Promise<NotaFiscal[]> => {
  const response = await api.get<NotaFiscal[]>('/api/notas/minhas');
  return response.data;
};
