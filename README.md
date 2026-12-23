# DIO — Tela de Cadastro da Plataforma (React + TypeScript)

Aplicação web desenvolvida para o desafio **"Desenvolvendo a Tela de Cadastro da Plataforma Dio com React"**, com base no repositório oficial [`digitalinnovationone/trilha-react-desafio-3`](https://github.com/digitalinnovationone/trilha-react-desafio-3) e inspiração no layout **DIO-CLONE** do Figma.

O projeto foi estruturado com foco em qualidade de portfólio, separação rigorosa de responsabilidades, formulários acessíveis com **React Hook Form** e integração HTTP tipada com **Axios** (com fallback automático para simulação local).

---

## Funcionalidades implementadas

- **Tela de Cadastro completa (`RegisterForm`)**:
  - Validação com React Hook Form para nome completo (nome e sobrenome), formato de e-mail, senha forte (mínimo 8 caracteres com letras e números), confirmação idêntica à senha e aceite obrigatório dos Termos de Uso e Políticas de Privacidade.
  - Botões acessíveis de mostrar/ocultar senha (`aria-label` e `aria-pressed`) e indicador textual/visual de força de senha.
  - Mensagens de erro acessíveis (`role="alert"`, `aria-invalid`, `aria-describedby`) e bloqueio do botão durante `isSubmitting`.
  - Tela de confirmação após o cadastro com navegação direta para a **área logada simulada** ou para a **tela de login**.
- **Login e Área Logada simulada (`LoginForm` e `HomeDashboard`)**:
  - Autenticação com os usuários recém-cadastrados ou com a conta de demonstração (`aluno@dio.me` / `Dio2026`).
  - Persistência opcional da sessão em `localStorage`.
  - Checklist interativo da Trilha React Developer com atualização dinâmica de XP e progresso.
- **UX, Acessibilidade e Responsividade**:
  - Tema escuro inspirado na identidade visual da DIO (`#1E192C`, `#151515`, `#E4105D`, `#23DD7A`).
  - Layout em 2 colunas no desktop e empilhado no mobile.
  - Estados visíveis de foco por teclado (`:focus-visible`) e suporte a `prefers-reduced-motion`.

---

## Arquitetura e árvore de arquivos

```text
.
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── AuthCard.tsx
    │   ├── BrandHero.tsx
    │   ├── FeedbackBanner.tsx
    │   ├── Header.tsx
    │   ├── HomeDashboard.tsx
    │   ├── LoginForm.tsx
    │   └── RegisterForm.tsx
    ├── hooks/
    │   └── useRegistration.ts
    ├── services/
    │   └── api.ts
    ├── types/
    │   └── auth.ts
    └── utils/
        └── validation.ts
```

### Separação de responsabilidades

- `src/types/auth.ts`: contratos TypeScript para formulários, payloads, perfil de usuário, sessão e erros normalizados da API.
- `src/utils/validation.ts`: regras declarativas de validação para o React Hook Form e avaliação de força de senha, mantendo o JSX limpo.
- `src/services/api.ts`: instância `axios.create` configurável via `.env`, normalização de erros (`AuthApiError`) e fallback local com latência realista.
- `src/hooks/useRegistration.ts`: encapsulamento do estado de submissão, feedback, navegação entre `register` / `login` / `home` e persistência opcional em `localStorage`.
- `src/components/`: componentes desacoplados e reutilizáveis (`Header`, `BrandHero`, `AuthCard`, `RegisterForm`, `LoginForm`, `HomeDashboard`, `FeedbackBanner`).

---

## Modo API vs. Modo Simulado (Mock)

O cliente HTTP em `src/services/api.ts` lê as variáveis de ambiente definidas em `.env` (veja `.env.example`):

```env
VITE_API_BASE_URL="http://localhost:8001"
VITE_USE_MOCK_API="false"
```

- **Modo Simulado automático (padrão no preview)**: quando `VITE_USE_MOCK_API="true"`, quando `VITE_API_BASE_URL` não está configurada ou quando o servidor local (`json-server`, por exemplo) não responde, a aplicação ativa automaticamente o fallback local com latência simulada (`~650ms–780ms`) e persistência de usuários em `localStorage`.
- **Modo API real (ex.: `json-server`)**: ao iniciar uma API compatível com `/users` na URL configurada em `VITE_API_BASE_URL` e definir `VITE_USE_MOCK_API="false"`, as operações `GET /users` e `POST /users` são executadas diretamente contra o backend.

> **Conta de teste pré-carregada no modo simulado**: `aluno@dio.me` / `Dio2026` (útil também para testar a validação de e-mail já cadastrado).

---

## Como executar localmente

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente (opcional)

```bash
cp .env.example .env
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

### 4. Validar tipagem TypeScript (lint)

```bash
npm run lint
```

### 5. Gerar build de produção

```bash
npm run build
```

---

## Comandos Git sugeridos para publicação no GitHub

```bash
# Inicializar repositório (caso ainda não exista)
git init

# Adicionar arquivos e criar commit inicial
git add .
git commit -m "feat: tela de cadastro da plataforma DIO com React Hook Form e Axios"

# Definir branch principal e vincular repositório remoto
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/dio-tela-cadastro-react.git

# Enviar para o GitHub
git push -u origin main
```

---

## Referências

- Desafio base DIO: [https://github.com/digitalinnovationone/trilha-react-desafio-3](https://github.com/digitalinnovationone/trilha-react-desafio-3)
- Documentação React Hook Form: [https://react-hook-form.com/](https://react-hook-form.com/)
- Documentação Axios: [https://axios-http.com/](https://axios-http.com/)
