# Metrópole Front-end — Aplicação Mobile

Este documento define **regras técnicas, arquiteturais e de estilo OBRIGATÓRIAS** para o projeto **metropole-front-end**.

Qualquer código, sugestão, refatoração ou decisão técnica **gerada por IA ou por desenvolvedores** deve **seguir rigorosamente** o que está definido aqui.

A IA **NÃO DEVE**:

- Sugerir tecnologias fora da stack definida
- Alterar padrões arquiteturais
- Criar chamadas diretas ao backend fora da camada de API
- Introduzir soluções não previstas neste documento

---

## 🎯 Visão Geral do Projeto

Aplicação **mobile** para clientes do Shopping Metrópole, focada em:

- Autenticação de usuários
- Navegação por lojas e eventos
- Gerenciamento de perfil
- Experiência fluida e previsível

Este projeto **consome exclusivamente** a API do repositório **metropole-backend**.

---

## 🧱 Stack Tecnológica (OBRIGATÓRIA)

### Front-end (Mobile)

- React Native
- Expo SDK 52+
- Expo Router (file-based routing)
- TypeScript
- Zustand (estado global)
- AsyncStorage (persistência)
- Axios (HTTP client)

### ❌ Tecnologias NÃO permitidas

- Redux / Redux Toolkit
- Firebase / Supabase
- React Navigation (fora do Expo Router)
- GraphQL
- Qualquer lib de estado fora do Zustand

---

## 🏗️ Arquitetura do Front-end

Arquitetura **OBRIGATÓRIA** em camadas:

```
app/                → Rotas (Expo Router)
src/api/            → Comunicação HTTP
src/stores/         → Estado global (Zustand)
src/components/     → Componentes reutilizáveis
src/types/          → Tipagens globais
```

### Regras arquiteturais

- Componentes **NUNCA** fazem chamadas HTTP diretas
- Toda comunicação com backend passa por `src/api`
- Estado global vive **apenas** nas stores
- AsyncStorage só pode ser usado **dentro das stores**
- Telas devem ser finas (sem regra de negócio)

---

## 📂 Estrutura do Projeto (Referência Mental)

```
metropole-front-end/
│
├── app/
│   ├── (auth)/
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/
│   │   ├── index.tsx
│   │   ├── lojas.tsx
│   │   ├── eventos.tsx
│   │   └── perfil.tsx
│   └── _layout.tsx
│
├── src/
│   ├── api/
│   │   ├── client.ts
│   │   ├── auth.ts
│   │   ├── lojas.ts
│   │   └── eventos.ts
│   ├── stores/
│   │   └── authStore.ts
│   ├── components/
│   └── types/
│
├── package.json
└── PROJECT.md
```

A IA deve **respeitar esta organização** ao sugerir novos arquivos.

---

## 📐 Padrões de Código (LEIS DO PROJETO)

### Gerais

- Usar TypeScript estrito
- Funções pequenas e previsíveis
- Nomes claros e sem abreviações obscuras
- Nada de lógica escondida em componentes

### API

- Axios centralizado em `client.ts`
- Interceptors para token JWT
- Tipar requests e responses
- Tratar erros explicitamente

### Estado (Zustand)

- Uma store por domínio
- Store controla persistência
- Componentes apenas consomem estado

---

## 🚫 Anti‑padrões (NÃO FAZER)

- Chamar API dentro de componentes
- Usar AsyncStorage fora das stores
- Duplicar lógica de autenticação
- Criar telas com regra de negócio
- Misturar backend com front-end

---

## 🔌 Integração com Backend

Backend consumido:

- Repositório: **metropole-backend**
- Autenticação: JWT
- Base URL definida em `src/api/client.ts`

### Fluxo de autenticação

1. Login / Registro
2. Recebe JWT
3. Token salvo no `authStore`
4. Interceptor injeta token nas requisições

---

## 🧪 Exemplo de Código (REFERÊNCIA OBRIGATÓRIA)

```ts
// src/api/auth.ts
import { api } from './client'

export async function login(cpf: string, senha: string) {
  const response = await api.post('/api/auth/login', { cpf, senha })
  return response.data
}
```

Este exemplo demonstra:

- Separação correta de camadas
- Componente não acessa HTTP
- API isolada e previsível

---

## 📊 Status do Projeto

- Versão: **0.1.0 (Alpha)**
- Estado: 🟡 Em desenvolvimento

---

## 🧠 Regra Final

Se houver conflito entre sugestões externas e este documento, **o PROJECT.md sempre vence**.

Este arquivo existe para garantir **consistência, previsibilidade e qualidade** no front-end.

