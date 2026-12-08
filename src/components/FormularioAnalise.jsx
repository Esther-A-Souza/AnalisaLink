import { useState } from "react";
import { analyzeUrl } from "../js/analyzer.js";
import Aviso from "./Aviso.jsx";

// Formulário usado para CRIAR (tela inicial) e para EDITAR (tela de edição): o mesmo componente, props diferentes.
// Campo CONTROLADO: o valor do campo vive no estado do React (url) e o onChange o atualiza a cada tecla.
// Props: valoresIniciais, textos do botão, `aoEnviar` (função async do pai) e `aoCancelar` (opcional).
export default function FormularioAnalise({ valoresIniciais, rotuloBotao, rotuloEnviando, aoEnviar, aoCancelar }) {
  const [url, setUrl] = useState(valoresIniciais?.url ?? "");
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
      await aoEnviar({ url: url.trim() });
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
