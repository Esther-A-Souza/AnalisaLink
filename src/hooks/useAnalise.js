import { useEffect, useState } from "react";
import { buscarAnalise } from "../services/api.js";

// Carrega UMA análise pelo id (GET /analises/:id).
// O estado { analise, carregando, erro } é LOCAL: só a tela que usa o hook precisa dele.
export function useAnalise(id) {
  const [estado, setEstado] = useState({ analise: null, carregando: true, erro: "" });

  useEffect(() => {
    let cancelado = false;   // se o usuário sair da tela antes da resposta, ela é ignorada
    setEstado({ analise: null, carregando: true, erro: "" });

    buscarAnalise(id)
      .then((analise) => {
        if (!cancelado) setEstado({ analise, carregando: false, erro: "" });
      })
      .catch((erro) => {
        if (!cancelado) setEstado({ analise: null, carregando: false, erro: erro.message });
      });

    return () => {
      cancelado = true;
    };
  }, [id]);

  return estado;
}
