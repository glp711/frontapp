import api from './client';
import { RegistroRequest, LoginRequest, AuthResponse, AuthResponseBackend, Usuario } from '../types';

/**
 * Normaliza a resposta do backend, mapeando 'cliente' para 'usuario'
 * Também garante que o id seja string (backend pode retornar number)
 */
const normalizeAuthResponse = (data: AuthResponseBackend): AuthResponse => {
  // O backend pode retornar 'cliente' ou 'usuario'
  const usuarioRaw = data.cliente || data.usuario;
  
  if (!usuarioRaw) {
    throw new Error('Resposta inválida: dados do usuário não encontrados');
  }

  // Normaliza o id para string (backend pode retornar number)
  // Garante que email e telefone sejam strings ou undefined
  const usuario: Usuario = {
    id: String(usuarioRaw.id),
    nome: usuarioRaw.nome,
    cpf: usuarioRaw.cpf,
    pontos: usuarioRaw.pontos,
    email: usuarioRaw.email || undefined,
    telefone: usuarioRaw.telefone || undefined,
  };

  return {
    token: data.token,
    usuario: usuario,
  };
};

/**
 * Registra um novo usuário
 */
export const registrar = async (dados: RegistroRequest): Promise<AuthResponse> => {
  const response = await api.post<AuthResponseBackend>('/api/auth/register', dados);
  return normalizeAuthResponse(response.data);
};

/**
 * Realiza login do usuário
 */
export const login = async (credenciais: LoginRequest): Promise<AuthResponse> => {
  const response = await api.post<AuthResponseBackend>('/api/auth/login', credenciais);
  return normalizeAuthResponse(response.data);
};

/**
 * Busca dados do usuário pelo ID
 */
export const buscarUsuario = async (id: string): Promise<Usuario> => {
  const response = await api.get<Usuario>(`/api/usuarios/${id}`);
  return response.data;
};