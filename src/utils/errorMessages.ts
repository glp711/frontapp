export interface ErrorMessage {
  title: string;
  message: string;
  suggestion?: string;
  action?: string;
}

export const getHttpErrorMessage = (statusCode: number, endpoint?: string): ErrorMessage => {
  switch (statusCode) {
    case 400:
      return {
        title: 'Dados inválidos',
        message: 'Os dados enviados estão incorretos ou incompletos.',
        suggestion: 'Verifique os campos e tente novamente.',
      };

    case 401:
      return {
        title: 'Sessão expirada',
        message: 'Sua sessão expirou. Faça login novamente para continuar.',
        action: 'Fazer Login',
      };

    case 403:
      return {
        title: 'Acesso negado',
        message: 'Você não tem permissão para realizar esta ação.',
        suggestion: 'Entre em contato com o suporte se achar que isso é um erro.',
      };

    case 404:
      return {
        title: 'Não encontrado',
        message: 'O recurso solicitado não foi encontrado.',
        suggestion: 'Verifique se a informação ainda existe e tente novamente.',
      };

    case 409:
      return {
        title: 'Conflito',
        message: 'Esta operação não pode ser realizada pois gera um conflito.',
        suggestion: 'Verifique se você já realizou esta ação anteriormente.',
      };

    case 422:
      return {
        title: 'Dados inválidos',
        message: 'Os dados enviados não puderam ser processados.',
        suggestion: 'Verifique se todos os campos estão preenchidos corretamente.',
      };

    case 429:
      return {
        title: 'Muitas tentativas',
        message: 'Você fez muitas requisições em pouco tempo.',
        suggestion: 'Aguarde alguns minutos e tente novamente.',
      };

    case 500:
      return {
        title: 'Erro no servidor',
        message: 'Algo deu errado no nosso servidor.',
        suggestion: 'Tente novamente em alguns instantes. Se o problema persistir, entre em contato com o suporte.',
      };

    case 502:
    case 503:
    case 504:
      return {
        title: 'Servidor indisponível',
        message: 'O servidor está temporariamente indisponível.',
        suggestion: 'Estamos trabalhando para resolver. Tente novamente em alguns minutos.',
      };

    default:
      return {
        title: 'Erro desconhecido',
        message: 'Ocorreu um erro inesperado.',
        suggestion: 'Tente novamente. Se o problema persistir, entre em contato com o suporte.',
      };
  }
};

export const getNetworkErrorMessage = (error: any): ErrorMessage => {
  if (error.message === 'Network Error') {
    return {
      title: 'Sem conexão',
      message: 'Não foi possível conectar ao servidor.',
      suggestion: 'Verifique sua conexão com a internet e tente novamente.',
      action: 'Tentar Novamente',
    };
  }

  if (error.code === 'ECONNABORTED') {
    return {
      title: 'Tempo esgotado',
      message: 'A requisição demorou muito para responder.',
      suggestion: 'Sua conexão pode estar lenta. Tente novamente.',
      action: 'Tentar Novamente',
    };
  }

  return {
    title: 'Erro de conexão',
    message: 'Não foi possível completar a operação.',
    suggestion: 'Verifique sua internet e tente novamente.',
    action: 'Tentar Novamente',
  };
};

export const getValidationErrorMessage = (field: string): ErrorMessage => {
  const messages: Record<string, ErrorMessage> = {
    cpf: {
      title: 'CPF inválido',
      message: 'O CPF digitado não é válido.',
      suggestion: 'Verifique se digitou corretamente (11 dígitos).',
    },
    email: {
      title: 'Email inválido',
      message: 'O email digitado não é válido.',
      suggestion: 'Use o formato: seu@email.com',
    },
    telefone: {
      title: 'Telefone inválido',
      message: 'O telefone digitado não é válido.',
      suggestion: 'Digite o DDD + número (mínimo 10 dígitos).',
    },
    senha: {
      title: 'Senha fraca',
      message: 'A senha deve ter no mínimo 6 caracteres.',
      suggestion: 'Use uma combinação de letras, números e símbolos.',
    },
    chaveAcesso: {
      title: 'Chave de acesso inválida',
      message: 'A chave de acesso deve ter 44 dígitos.',
      suggestion: 'Verifique a chave na nota fiscal e digite novamente.',
    },
    valor: {
      title: 'Valor inválido',
      message: 'O valor deve ser maior que zero.',
      suggestion: 'Digite um valor válido em reais.',
    },
  };

  return (
    messages[field] || {
      title: 'Campo inválido',
      message: 'O campo não foi preenchido corretamente.',
      suggestion: 'Verifique e tente novamente.',
    }
  );
};

export const getBusinessErrorMessage = (errorCode: string): ErrorMessage => {
  const messages: Record<string, ErrorMessage> = {
    CPF_JA_CADASTRADO: {
      title: 'CPF já cadastrado',
      message: 'Este CPF já está registrado no sistema.',
      suggestion: 'Faça login com sua conta existente.',
      action: 'Fazer Login',
    },
    EMAIL_JA_CADASTRADO: {
      title: 'Email já cadastrado',
      message: 'Este email já está em uso.',
      suggestion: 'Use outro email ou faça login com sua conta.',
      action: 'Fazer Login',
    },
    NOTA_JA_CADASTRADA: {
      title: 'Nota já cadastrada',
      message: 'Esta nota fiscal já foi cadastrada anteriormente.',
      suggestion: 'Cada nota só pode ser cadastrada uma vez.',
    },
    PONTOS_INSUFICIENTES: {
      title: 'Pontos insuficientes',
      message: 'Você não tem pontos suficientes para participar deste sorteio.',
      suggestion: 'Cadastre mais notas fiscais para acumular pontos.',
      action: 'Cadastrar Nota',
    },
    JA_PARTICIPOU: {
      title: 'Você já está participando',
      message: 'Você já está participando deste sorteio.',
      suggestion: 'Aguarde o resultado do sorteio.',
    },
    SORTEIO_ENCERRADO: {
      title: 'Sorteio encerrado',
      message: 'As inscrições para este sorteio já foram encerradas.',
      suggestion: 'Veja outros sorteios disponíveis.',
      action: 'Ver Sorteios',
    },
    SORTEIO_NAO_ATIVO: {
      title: 'Sorteio não disponível',
      message: 'Este sorteio não está mais ativo.',
      suggestion: 'Veja outros sorteios disponíveis.',
      action: 'Ver Sorteios',
    },
    LOJA_NAO_ENCONTRADA: {
      title: 'Loja não encontrada',
      message: 'A loja selecionada não foi encontrada.',
      suggestion: 'Selecione outra loja da lista.',
    },
    SENHA_INCORRETA: {
      title: 'Senha incorreta',
      message: 'A senha digitada está incorreta.',
      suggestion: 'Tente novamente ou recupere sua senha.',
      action: 'Esqueci minha senha',
    },
    CPF_NAO_ENCONTRADO: {
      title: 'CPF não encontrado',
      message: 'Não encontramos uma conta com este CPF.',
      suggestion: 'Verifique se digitou corretamente ou crie uma conta.',
      action: 'Criar Conta',
    },
  };

  return (
    messages[errorCode] || {
      title: 'Erro',
      message: 'Ocorreu um erro ao processar sua solicitação.',
      suggestion: 'Tente novamente. Se o problema persistir, entre em contato com o suporte.',
    }
  );
};

export const getFriendlyErrorMessage = (error: any): ErrorMessage => {
  if (error.message === 'Network Error' || error.code === 'ECONNABORTED') {
    return getNetworkErrorMessage(error);
  }

  if (error.response) {
    const { status, data } = error.response;

    if (data?.erro && data?.code) {
      return getBusinessErrorMessage(data.code);
    }

    if (data?.erro && data?.field) {
      return getValidationErrorMessage(data.field);
    }

    return getHttpErrorMessage(status);
  }

  return {
    title: 'Erro inesperado',
    message: 'Algo deu errado.',
    suggestion: 'Tente novamente em alguns instantes.',
    action: 'Tentar Novamente',
  };
};

export const getSuccessMessage = (action: string): string => {
  const messages: Record<string, string> = {
    CADASTRO: 'Conta criada com sucesso! Bem-vindo ao Shopping Metrópole! 🎉',
    LOGIN: 'Login realizado com sucesso!',
    NOTA_CADASTRADA: 'Nota cadastrada com sucesso! Pontos adicionados à sua conta! 🏆',
    PARTICIPACAO: 'Participação confirmada! Boa sorte no sorteio! 🍀',
    PERFIL_ATUALIZADO: 'Perfil atualizado com sucesso!',
    SENHA_ALTERADA: 'Senha alterada com sucesso!',
    LOGOUT: 'Logout realizado com sucesso. Até logo!',
  };

  return messages[action] || 'Operação realizada com sucesso!';
};

