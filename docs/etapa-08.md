# Etapa 08 — Aplicação com framework front-end (React)

## O que foi feito

A interface (antes HTML e JavaScript puro) foi refeita em **React**, usando o **Vite** como ferramenta de desenvolvimento. Ela consome a API própria (Node.js + SQLite) das etapas anteriores e mantém o visual: o `src/style.css` original continua sem alterações.

## Por que React

- Foi um dos frameworks vistos na disciplina, junto com o Angular.
- A interface passa a ser uma função do estado: o programador descreve **como a tela deve ficar** para cada estado, e o React atualiza o HTML sozinho (virtual DOM). Isso elimina o `innerHTML` e o `addEventListener` manuais do front-end anterior.
- É a biblioteca mais usada, com muita documentação.

## Como o React organiza componentes e estado

**Componentes.** Um componente é uma função que recebe **props** (dados de entrada) e devolve **JSX** (o HTML da tela). A aplicação é uma **árvore** de componentes: o `App` contém as telas, as telas contêm componentes menores, e cada um cuida de uma parte da interface.

**Estado.** É o dado que, ao mudar, faz o React redesenhar a tela. Há dois tipos:

| Tipo | Ferramenta | Onde está neste projeto |
|---|---|---|
| **Local** (só um componente precisa) | `useState` | campos do formulário, texto do filtro, "confirmando", "enviando", e `useAnalise` (carregando, erro e dados de **uma** análise) |
| **Global** (várias telas precisam) | Context + `useReducer` | `AnalisesContext`: a lista de análises, o status (`carregando`, `pronto`, `erro`), a **análise selecionada** (usada pela aba Resultado) e as operações de CRUD |
| **Derivado** (calculado, não guardado) | variável comum | a lista filtrada do histórico e a contagem "Exibindo X de Y" |

**O reducer** (`AnalisesContext.jsx`) concentra todas as formas de o estado global mudar: `CARREGANDO`, `CARREGADO`, `FALHOU`, `ADICIONADO`, `ATUALIZADO`, `REMOVIDO`, `LIMPO`, `SELECIONADA`. O fluxo dos dados é **unidirecional**: ação, reducer, novo estado, tela.

**Efeitos** (`useEffect`) ligam o componente ao mundo externo: abrir o histórico dispara a consulta à API; `useAnalise` busca uma análise quando o `id` muda.

**Comunicação entre componentes:**

| Direção | Como | Exemplo |
|---|---|---|
| Pai para filho | **props** | `ListaAnalises` passa a `analise` para cada `CartaoAnalise` |
| Filho para pai | **funções recebidas por props** (callbacks) | `FormularioAnalise` chama `aoEnviar(dados)`; `BotaoComConfirmacao` chama `aoConfirmar()` |
| Entre telas distantes | **contexto** | qualquer componente chama `useAnalises()` para ler ou alterar a lista |

## Árvore de componentes

```text
App                          (escolhe a tela pelo endereço e fornece o estado global)
├── AnalisesProvider         (estado global: lista de análises + CRUD)
├── Cabecalho                (menu com 3 abas: Início, Resultado, Histórico)
└── tela atual
    ├── PaginaInicio         -> FormularioAnalise (criar)
    ├── PaginaHistorico      -> ListaAnalises -> CartaoAnalise (xN) -> BotaoComConfirmacao
    │                           + BotaoComConfirmacao ("Limpar histórico"), Aviso, EstadoVazio
    ├── PaginaDetalhe        -> DetalheAnalise, BotaoComConfirmacao, Aviso, EstadoVazio
    └── PaginaEditar         -> FormularioAnalise (editar), Aviso, EstadoVazio
```

## Componentes reutilizados

| Componente | Responsabilidade | Onde é reutilizado |
|---|---|---|
| `FormularioAnalise` | formulário com validação, "enviando" e erro | criar (`PaginaInicio`) e editar (`PaginaEditar`) |
| `BotaoComConfirmacao` | botão "Tem certeza?" com estado de execução e erro | excluir no cartão, excluir no detalhe, "Limpar histórico" |
| `Aviso` | mensagem de carregando ou de erro | todas as telas e formulários |
| `EstadoVazio` | bloco "nada aqui" / "não foi possível carregar" | histórico vazio, erros de detalhe e de edição, tela inexistente |
| `CartaoAnalise` | um cartão da lista | repetido para cada análise |

## Jornada completa: consultar, visualizar, criar, editar, excluir

| Etapa da jornada | Tela (endereço) | Chamada à API | Como a interface se atualiza |
|---|---|---|---|
| **Consultar** | Histórico (`#/analises`) | `GET /analises` | `CARREGADO` preenche a lista; filtro local |
| **Visualizar** | Detalhe (`#/analises/5`) | `GET /analises/5` | `useAnalise` mostra "Carregando", depois os 3 cartões |
| **Criar** | Início (`#/`) | `POST /analises` | `ADICIONADO` e redireciona para o detalhe |
| **Editar** | Edição (`#/analises/5/editar`) | `GET` e `PATCH /analises/5` (só a URL) | a API **recalcula** a análise; `ATUALIZADO` e a lista já mostra o novo valor |
| **Excluir** | cartão ou detalhe | `DELETE /analises/5` | `REMOVIDO` tira o cartão da tela sem recarregar |

Também há **Limpar histórico**, que exclui todas as análises em paralelo (`Promise.all`).

## Menu com 3 abas

| Aba | Endereço | O que mostra |
|---|---|---|
| **Início** | `#/` | formulário para analisar uma URL (criar) |
| **Resultado** | `#/analises/5` | a **última análise criada ou visualizada**; sem nenhuma, mostra "Nenhuma análise selecionada" com o botão "Analisar uma URL" (`#/resultado`) |
| **Histórico** | `#/analises` | a lista de análises, com filtro, detalhes, edição e exclusão |

A aba Resultado também fica ativa durante a edição. A análise selecionada é guardada no estado global (`ultimoId` em `AnalisesContext`), e a aba volta a ficar vazia se essa análise for excluída.

## Estados de carregamento e erros

| Situação | O que o usuário vê | Onde |
|---|---|---|
| Carregando a lista | "Carregando histórico..." | `PaginaHistorico` |
| Carregando uma análise | "Carregando resultado..." ou "Carregando análise..." | `PaginaDetalhe`, `PaginaEditar` |
| Enviando, salvando, excluindo | botão desabilitado com "Analisando...", "Salvando...", "Excluindo...", "Apagando..." | `FormularioAnalise`, `BotaoComConfirmacao` |
| URL inválida (antes de enviar) | mensagem sob o formulário | `FormularioAnalise` (usa `analyzeUrl`, as mesmas regras do servidor) |
| API desligada | "Não foi possível conectar ao servidor..." (e botão "Tentar novamente" no histórico) | `services/api.js` e as telas |
| Erro da API (400, 404...) | a mensagem enviada pela API | `services/api.js` |
| Endereço inexistente | "Tela não encontrada" | `App` |

## Formulários

`FormularioAnalise` usa um **campo controlado**: o valor do campo (`url`) fica no estado do React, e o `onChange` o atualiza a cada tecla. No envio, valida a URL, mostra o erro ou chama `aoEnviar`. O mesmo componente serve para criar e editar: só mudam as props (`valoresIniciais`, textos do botão e `aoEnviar`).

## Estrutura

```text
index.html                     # entrada do Vite (<div id="root">)
vite.config.js
src/
├── main.jsx                   # monta <App /> na página
├── App.jsx                    # escolhe a tela + provider do estado global
├── style.css                  # CSS original do projeto (sem alterações)
├── extras.css                 # pequenos acréscimos (campo de texto, espaçamentos)
├── js/analyzer.js             # regras de análise (também usadas pelo servidor)
├── services/api.js            # todas as chamadas fetch
├── context/AnalisesContext.jsx  # estado global (useReducer + Context)
├── hooks/useRota.js, useAnalise.js
├── components/                # componentes reutilizáveis
└── pages/                     # as 4 telas
```

O roteamento usa o `#` do endereço (hook `useRota`): os links são `<a href="#/analises">` e o botão Voltar do navegador funciona, sem biblioteca extra.

## Como executar

Requisito: Node.js 22.13 ou superior.

```bash
npm install            # instala React e Vite (uma vez)
npm run db:exemplo     # opcional: 3 análises de exemplo
npm start              # terminal 1: API em http://localhost:3000
npm run dev            # terminal 2: aplicação em http://localhost:5173
```

`npm run api` liga a API com 800 ms de atraso (para ver os estados de carregamento). O endereço da API pode ser trocado com a variável `VITE_API_URL` (arquivo `.env`). `npm run build` gera a versão final em `dist/`.

## Roteiro de teste

1. Abra o **Histórico**: aparece "Carregando histórico..." e depois a lista (ou "O histórico está vazio").
2. Em **Início**, envie o campo vazio e `exemplo.com`: mensagens de erro. Envie `http://192.168.0.10/login`: o botão mostra "Analisando..." e abre o **Resultado** (55/100). Vá ao Histórico e volte à aba **Resultado**: ela mostra a última análise.
3. No resultado, clique em **Editar**, troque a URL (por exemplo, `http://banco@site-falso.com/conta/verify`) e salve: a análise é recalculada (60/100) e a lista mostra o novo valor.
4. No **Histórico**, use o filtro (`login`, `suspeita`) e **Excluir** (aparece "Tem certeza?"): o cartão some sem recarregar a página.
5. Pare a API (Ctrl+C) e abra o Histórico ou envie uma URL: aparece o erro de conexão. Religue a API e clique em **Tentar novamente**.

## Requisitos da etapa e onde verificar

| Requisito | Evidência |
|---|---|
| 1. Componentização | `src/components/` e `src/pages/` |
| 2. Reutilização | `FormularioAnalise`, `BotaoComConfirmacao`, `Aviso`, `EstadoVazio` (tabela acima) |
| 3. Comunicação entre componentes | props, callbacks (`aoEnviar`, `aoConfirmar`, `aoExcluir`) e contexto |
| 4. Gerenciamento de estado | `useState` (local) e `useReducer` + Context (global) em `AnalisesContext.jsx` |
| 5. Consumo da API própria | `src/services/api.js` (GET, POST, PATCH, DELETE) |
| 6. Estados de carregamento | tabela de estados |
| 7. Tratamento de erros | `api.js`, `Aviso` e as telas |
| 8. Formulários | `FormularioAnalise` (campos controlados, validação) |
| 9. Atualização da interface após CRUD | ações `ADICIONADO`, `ATUALIZADO`, `REMOVIDO`, `LIMPO` |
| Jornada consultar, visualizar, criar, editar, excluir | tabela da jornada |

## O que mudou em relação à Etapa 7

- Saíram `src/tela-inicial.html`, `resultado.html`, `historico.html`, `src/js/main.js` e `src/js/api.js` (substituídos pelos componentes React e por `src/services/api.js`).
- A API e o banco **não mudaram**. O `src/js/analyzer.js` continua sendo usado pelo servidor e agora também pelo formulário.
- Novo: **editar** a URL de uma análise na interface (usa o `PATCH` da API, que recalcula pontuação, classificação e sinais), e a aba **Resultado** que lembra a última análise.
