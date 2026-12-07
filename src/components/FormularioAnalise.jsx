import { useState } from "react";
import { analyzeUrl } from "../js/analyzer.js";
import Aviso from "./Aviso.jsx";

const LIMITE_OBSERVACAO = 200;

// Formulário usado para CRIAR (tela inicial) e para EDITAR (tela de edição): o mesmo componente, props diferentes.
// Campos CONTROLADOS: o valor de cada campo vive no estado do React (url, observacao).
// Props: valoresIniciais, textos do botão, `aoEnviar` (função async do pai) e `aoCancelar` (opcional).
export default function FormularioAnalise({ valoresIniciais, rotuloBotao, rotuloEnviando, aoEnviar, aoCancelar }) {
  const [url, setUrl] = useState(valoresIniciais?.url ?? "");
  const [observacao, setObservacao] = useState(valoresIniciais?.observacao ?? "");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();   // evita recarregar a página

    // 1. validação local, com as mesmas regras do servidor (src/js/analyzer.js)
    const analise = analyzeUrl(url.trim());
    if (!analise.valid) {
      setErro(analise.message);
      return;
    }

    // 2. envio: carregando -> sucesso (o pai decide o que fazer) ou erro
    setEnviando(true);
    setErro("");
    try {
      await aoEnviar({ url: url.trim(), observacao: observacao.trim() });
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} noValidate>
      <div className="field">
        <label htmlFor="url-user">Digite a URL:</label>
        <input
          type="url"
          id="url-user"
          value={url}
          onChange={(e) => { setUrl(e.target.value); setErro(""); }}
          placeholder="https://exemplo.com"
          autoComplete="off"
        />

        <label htmlFor="observacao">Observação (opcional):</label>
        <input
          type="text"
          id="observacao"
          value={observacao}
          maxLength={LIMITE_OBSERVACAO}
          onChange={(e) => setObservacao(e.target.value)}
          autoComplete="off"
        />
        <small>{observacao.length}/{LIMITE_OBSERVACAO}</small>

        <div className="acoes-form">
          <button type="submit" disabled={enviando}>{enviando ? rotuloEnviando : rotuloBotao}</button>
          {aoCancelar && (
            <button type="button" className="secondary" onClick={aoCancelar} disabled={enviando}>Cancelar</button>
          )}
        </div>
      </div>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
    </form>
  );
}
