# My React Form Project (News Explorer)

Aplicacao front-end em React/Vite para buscar noticias recentes, autenticar usuarios e salvar artigos favoritos. Usa a API de noticias (via proxy da nomoreparties.co) e um backend proprio para cadastro e armazenamento de artigos.

## Recursos

- Busca noticias dos ultimos dias por palavra-chave com feedback de carregamento, erro e lista vazia.
- Cadastro e login com JWT armazenado no localStorage.
- Salvamento e remocao de artigos no backend, com rota protegida para noticias salvas.
- Layout responsivo com roteamento por React Router.

## Stack

- React 18 + Vite
- React Router 7
- Form helpers: react-hook-form e Formik
- Estado adicional: Redux e Zustand (disponiveis no projeto)
- ESLint + Prettier

## Instalacao

1. Node.js 18+ e npm instalados.
2. Instale dependencias:
   ```
   npm install
   ```

## Execucao e scripts

- Desenvolvimento: `npm run dev`
- Build de producao: `npm run build`
- Preview do build: `npm run preview`
- Lint: `npm run lint`

## Configuracao de APIs

- Backend (auth, artigos): base URL configurada em `src/utils/auth.jsx` e `src/utils/backend.jsx`.
- API de noticias: chave e proxy definidos em `src/utils/utils.jsx` (`APIAUTH`) e `src/utils/news-api.jsx` (padrao: https://nomoreparties.co/news). Atualize a chave conforme sua conta no NewsAPI.org.

## Estrutura resumida

- `src/index.jsx`: bootstrap do app e React Router.
- `src/components/App/App.jsx`: rotas, contexto do usuario e orquestracao de buscas/autenticacao.
- `src/components/NewsCardList`, `src/components/SavedNews`: listagem e salvamento de artigos.
- `src/components/PopupWihForm`: popups de login, cadastro e confirmacao.
- `src/components/About`: sessao sobre o autor.
- `src/utils`: clientes para auth/backend, cliente da News API e constantes.

## Fluxo basico

1. Usuario busca por um termo; artigos da ultima semana sao exibidos.
2. Para salvar, o usuario faz login ou cria conta; o token JWT fica no localStorage.
3. Na rota `/saved-news`, o usuario gerencia artigos salvos (listar e remover).

## Notas

- Para apontar para um backend local, ajuste a constante `BASE_URL` em `src/utils/auth.jsx` e o `baseUrl` passado para `MainBackend` em `App.jsx`.
- Se trocar a chave de noticias, mantenha o arquivo apenas em ambiente seguro (nao commitar chaves privadas).
