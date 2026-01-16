/**
 * ✅ VALIDADORES - Validação em Tempo Real
 * 
 * Funções para validar campos enquanto o usuário digita
 * Retorna: { valid: boolean, message?: string }
 */

export interface ValidationResult {
    valid: boolean;
    message?: string;
  }
  
  // ========================================
  // VALIDADORES DE FORMATO
  // ========================================
  
  /**
   * Valida CPF
   * Aceita com ou sem máscara
   */
  export const validateCPF = (cpf: string): ValidationResult => {
    const cleaned = cpf.replace(/\D/g, '');
  
    if (cleaned.length === 0) {
      return { valid: false, message: 'CPF é obrigatório' };
    }
  
    if (cleaned.length < 11) {
      return { valid: false, message: 'CPF deve ter 11 dígitos' };
    }
  
    if (cleaned.length === 11) {
      // Verifica se não é sequência repetida
      if (/^(\d)\1{10}$/.test(cleaned)) {
        return { valid: false, message: 'CPF inválido' };
      }
  
      // TODO: Implementar validação de dígitos verificadores
      // Por ora, aceita qualquer CPF com 11 dígitos não repetidos
      return { valid: true };
    }
  
    return { valid: false, message: 'CPF inválido' };
  };
  
  /**
   * Valida Email
   */
  export const validateEmail = (email: string): ValidationResult => {
    if (email.length === 0) {
      return { valid: false, message: 'Email é obrigatório' };
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!emailRegex.test(email)) {
      return { valid: false, message: 'Email inválido' };
    }
  
    return { valid: true };
  };
  
  /**
   * Valida Telefone
   * Aceita formato: (00) 00000-0000 ou 00000000000
   */
  export const validateTelefone = (telefone: string): ValidationResult => {
    const cleaned = telefone.replace(/\D/g, '');
  
    if (cleaned.length === 0) {
      return { valid: false, message: 'Telefone é obrigatório' };
    }
  
    if (cleaned.length < 10) {
      return { valid: false, message: 'Telefone deve ter no mínimo 10 dígitos (DDD + número)' };
    }
  
    if (cleaned.length === 10 || cleaned.length === 11) {
      return { valid: true };
    }
  
    return { valid: false, message: 'Telefone inválido' };
  };
  
  /**
   * Valida Chave de Acesso (Nota Fiscal)
   * Deve ter exatamente 44 dígitos
   */
  export const validateChaveAcesso = (chave: string): ValidationResult => {
    const cleaned = chave.replace(/\D/g, '');
  
    if (cleaned.length === 0) {
      return { valid: false, message: 'Chave de acesso é obrigatória' };
    }
  
    if (cleaned.length < 44) {
      return { valid: false, message: `Faltam ${44 - cleaned.length} dígitos` };
    }
  
    if (cleaned.length === 44) {
      return { valid: true };
    }
  
    return { valid: false, message: 'Chave de acesso deve ter 44 dígitos' };
  };
  
  // ========================================
  // VALIDADORES DE CONTEÚDO
  // ========================================
  
  /**
   * Valida Senha
   * Mínimo 6 caracteres
   */
  export const validateSenha = (senha: string): ValidationResult => {
    if (senha.length === 0) {
      return { valid: false, message: 'Senha é obrigatória' };
    }
  
    if (senha.length < 6) {
      return { valid: false, message: 'Senha deve ter no mínimo 6 caracteres' };
    }
  
    return { valid: true };
  };
  
  /**
   * Valida Confirmação de Senha
   */
  export const validateConfirmacaoSenha = (
    senha: string,
    confirmacao: string
  ): ValidationResult => {
    if (confirmacao.length === 0) {
      return { valid: false, message: 'Confirme sua senha' };
    }
  
    if (senha !== confirmacao) {
      return { valid: false, message: 'As senhas não coincidem' };
    }
  
    return { valid: true };
  };
  
  /**
   * Valida Nome
   * Mínimo 3 caracteres
   */
  export const validateNome = (nome: string): ValidationResult => {
    if (nome.length === 0) {
      return { valid: false, message: 'Nome é obrigatório' };
    }
  
    if (nome.trim().length < 3) {
      return { valid: false, message: 'Nome deve ter no mínimo 3 caracteres' };
    }
  
    return { valid: true };
  };
  
  /**
   * Valida Valor Monetário
   * Deve ser maior que 0
   */
  export const validateValor = (valor: string | number): ValidationResult => {
    const numericValue = typeof valor === 'string' ? parseFloat(valor) : valor;
  
    if (isNaN(numericValue)) {
      return { valid: false, message: 'Valor inválido' };
    }
  
    if (numericValue <= 0) {
      return { valid: false, message: 'Valor deve ser maior que zero' };
    }
  
    return { valid: true };
  };
  
  // ========================================
  // VALIDADORES COMPOSTOS
  // ========================================
  
  /**
   * Valida formulário de registro completo
   */
  export const validateRegistroForm = (data: {
    nome: string;
    cpf: string;
    email: string;
    telefone: string;
    senha: string;
    confirmarSenha: string;
  }): { valid: boolean; errors: Record<string, string> } => {
    const errors: Record<string, string> = {};
  
    const nomeResult = validateNome(data.nome);
    if (!nomeResult.valid) errors.nome = nomeResult.message!;
  
    const cpfResult = validateCPF(data.cpf);
    if (!cpfResult.valid) errors.cpf = cpfResult.message!;
  
    const emailResult = validateEmail(data.email);
    if (!emailResult.valid) errors.email = emailResult.message!;
  
    const telefoneResult = validateTelefone(data.telefone);
    if (!telefoneResult.valid) errors.telefone = telefoneResult.message!;
  
    const senhaResult = validateSenha(data.senha);
    if (!senhaResult.valid) errors.senha = senhaResult.message!;
  
    const confirmacaoResult = validateConfirmacaoSenha(data.senha, data.confirmarSenha);
    if (!confirmacaoResult.valid) errors.confirmarSenha = confirmacaoResult.message!;
  
    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  };
  
  /**
   * Valida formulário de cadastro de nota
   */
  export const validateNotaForm = (data: {
    lojaId?: number;
    valor: string | number;
    chaveAcesso: string;
  }): { valid: boolean; errors: Record<string, string> } => {
    const errors: Record<string, string> = {};
  
    if (!data.lojaId) {
      errors.lojaId = 'Selecione uma loja';
    }
  
    const valorResult = validateValor(data.valor);
    if (!valorResult.valid) errors.valor = valorResult.message!;
  
    const chaveResult = validateChaveAcesso(data.chaveAcesso);
    if (!chaveResult.valid) errors.chaveAcesso = chaveResult.message!;
  
    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  };
  
  // ========================================
  // HELPERS
  // ========================================
  
  /**
   * Retorna cor do input baseado na validação
   */
  export const getInputColor = (
    value: string,
    validator: (value: string) => ValidationResult,
    touched: boolean = true
  ): string => {
    if (!touched || value.length === 0) return '#D1D5DB'; // Cinza padrão
  
    const result = validator(value);
    return result.valid ? '#10B981' : '#EF4444'; // Verde ou Vermelho
  };
  
  /**
   * Retorna ícone do input baseado na validação
   */
  export const getInputIcon = (
    value: string,
    validator: (value: string) => ValidationResult,
    touched: boolean = true
  ): 'checkmark-circle' | 'close-circle' | null => {
    if (!touched || value.length === 0) return null;
  
    const result = validator(value);
    return result.valid ? 'checkmark-circle' : 'close-circle';
  };