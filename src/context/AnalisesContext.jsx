import { createContext, useCallback, useContext, useReducer } from "react";
import * as api from "../services/api.js";

// ESTADO GLOBAL da aplicação: a lista de análises, o estado do carregamento
// e qual análise está selecionada (usada pela aba "Resultado").
// Qualquer componente dentro de <AnalisesProvider> lê e altera este estado com useAnalises().

const estadoInicial = {
  itens: [],          // as análises vindas da API
  status: "ocioso",   // "ocioso" | "carregando" | "pronto" | "erro"
  erro: "",           // mensagem do último erro de carregamento
  ultimoId: null      // id (texto) da última análise criada ou visualizada
};

// O reducer descreve, em um só lugar, TODAS as formas de o estado mudar.
function reducer(estado, acao) {
  switch (acao.tipo) {
    case "CARREGANDO":
      return { ...estado, status: "carregando", erro: "" };
    case "CARREGADO":
      return { ...estado, itens: acao.itens, status: "pronto", erro: "" };
    case "FALHOU":
      return { ...estado, status: "erro", erro: acao.mensagem };
    case "ADICIONADO":
      return { ...estado, itens: [acao.item, ...estado.itens], ultimoId: String(acao.item.id) };
    case "ATUALIZADO":
      return { ...estado, itens: estado.itens.map((i) => (i.id === acao.item.id ? acao.item : i)) };
    case "REMOVIDO":
      return {
        ...estado,
        itens: estado.itens.filter((i) => i.id !== acao.id),
        ultimoId: estado.ultimoId === String(acao.id) ? null : estado.ultimoId
      };
    case "LIMPO":
      return { ...estado, itens: [], ultimoId: null };
    case "SELECIONADA":
      return { ...estado, ultimoId: String(acao.id) };
    default:
      return estado;
  }
}

const AnalisesContext = createContext(null);

export function AnalisesProvider({ children }) {
  const [estado, dispatch] = useReducer(reducer, estadoInicial);

  // CONSULTA: busca a lista na API
  const carregar = useCallback(async () => {
    dispatch({ tipo: "CARREGANDO" });
    try {
      dispatch({ tipo: "CARREGADO", itens: await api.listarAnalises() });
    } catch (erro) {
      dispatch({ tipo: "FALHOU", mensagem: erro.message });
    }
  }, []);

  // As operações abaixo chamam a API e, se der certo, atualizam o estado: a tela muda sozinha.
  // Se a API falhar, o erro continua subindo e quem chamou (o formulário, o botão) mostra a mensagem.
  const criar = useCallback(async (dados) => {
    const item = await api.criarAnalise(dados);
    dispatch({ tipo: "ADICIONADO", item });
    return item;
  }, []);

  const atualizar = useCallback(async (id, dados) => {
    const item = await api.atualizarAnalise(id, dados);
    dispatch({ tipo: "ATUALIZADO", item });
    return item;
  }, []);

  const excluir = useCallback(async (id) => {
    await api.excluirAnalise(id);
    dispatch({ tipo: "REMOVIDO", id });
  }, []);

  const limpar = useCallback(async () => {
    try {
      await Promise.all(estado.itens.map((i) => api.excluirAnalise(i.id)));
      dispatch({ tipo: "LIMPO" });
    } catch (erro) {
      await carregar();   // se alguma exclusão falhou, recarrega para a tela mostrar o que realmente sobrou
      throw erro;
    }
  }, [estado.itens, carregar]);

  // Marca qual análise a aba "Resultado" deve mostrar.
  const selecionar = useCallback((id) => dispatch({ tipo: "SELECIONADA", id }), []);

  const valor = { ...estado, carregar, criar, atualizar, excluir, limpar, selecionar };
  return <AnalisesContext.Provider value={valor}>{children}</AnalisesContext.Provider>;
}

export function useAnalises() {
  const contexto = useContext(AnalisesContext);
  if (!contexto) throw new Error("useAnalises precisa ser usado dentro de <AnalisesProvider>");
  return contexto;
}
