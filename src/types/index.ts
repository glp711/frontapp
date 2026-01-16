// Tipos de Usuário
export interface Usuario {
  id: string;
  nome: string;
  cpf: string;
  email?: string;      // Opcional - pode não estar presente
  telefone?: string;   // Opcional - pode não estar presente
  pontos: number;
}

export interface RegistroRequest {
  nome: string;
  cpf: string;
  email: string;      // ✅ ADICIONADO
  telefone: string;   // ✅ ADICIONADO
  senha: string;
}

export interface LoginRequest {
  cpf: string;
  senha: string;
}

// Tipo para o cliente retornado pelo backend (id pode ser number ou string)
export interface ClienteBackend {
  id: number | string;
  nome: string;
  cpf: string;
  email?: string;
  telefone?: string;
  pontos: number;
}

// Resposta real do backend (pode retornar 'cliente' ou 'usuario')
export interface AuthResponseBackend {
  token: string;
  cliente?: ClienteBackend;  // Backend retorna como 'cliente'
  usuario?: ClienteBackend;  // Alguns endpoints podem retornar como 'usuario'
}

// Resposta normalizada para o frontend (sempre 'usuario')
export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

// Tipos de Notas Fiscais
export interface Loja {
  id: string;
  nome: string;
  cnpj: string;
  categoria: string;
}

export interface NotaFiscal {
  id: string;
  chave_acesso: string;
  cpf_cliente: string;
  cnpj_loja: string;
  valor_compra: number;
  pontos_gerados: number;
  data_compra: string;
  data_registro: string;
  loja?: Loja;
}

export interface UploadNotaRequest {
  lojaId: number;
  valor: number;
  chaveAcesso: string;
}

// Tipos de Sorteios
export interface Sorteio {
  id: string;
  titulo: string;
  descricao?: string;
  premio: string;
  pontos_necessarios: number;
  data_sorteio: string;
  status: 'aberto' | 'encerrado' | 'realizado';
  criado_em: string;
}

export interface Participacao {
  id: string;
  numero_sorte: string;
  data_participacao: string;
  sorteio_id: string;
  usuario_id: string;
}

export interface ParticiparSorteioResponse {
  numero_sorte: string;
  participacao: Participacao;
}