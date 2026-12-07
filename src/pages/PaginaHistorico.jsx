import { useEffect, useState } from "react";
import { useAnalises } from "../context/AnalisesContext.jsx";
import Aviso from "../components/Aviso.jsx";
import EstadoVazio from "../components/EstadoVazio.jsx";
import ListaAnalises from "../components/ListaAnalises.jsx";
import BotaoComConfirmacao from "../components/BotaoComConfirmacao.jsx";

// CONSULTAR (lista) e EXCLUIR. O filtro é estado LOCAL; a lista vem do estado GLOBAL.
export default function PaginaHistorico() {
  const { itens, status, erro, carregar, excluir, limpar } = useAnalises();
  const [filtro, setFiltro] = useState("");

  // ao abrir a tela, busca a lista na API
  useEffect(() => {
    carregar();
  }, [carregar]);

  const termo = filtro.trim().toLowerCase();
  const visiveis = itens.filter((a) => (a.url + " " + a.classification).toLowerCase().includes(termo));

  let conteudo;
  if (status === "erro") {
    conteudo = (
      <>
        <Aviso tipo="erro">{erro}</Aviso>
        <div className="espaco">
          <button type="button" onClick={carregar}>Tentar novamente</button>
        </div>
      </>
    );
  } else if (status === "carregando" && itens.length === 0) {
    conteudo = <Aviso>Carregando histórico...</Aviso>;
  } else if (itens.length === 0) {
    conteudo = (
      <EstadoVazio titulo="O histórico está vazio" acao={<a className="button" href="#/">Analisar uma URL</a>}>
        Nenhuma análise foi salva ainda.
      </EstadoVazio>
    );
  } else {
    conteudo = (
      <>
        <p role="status">
          {visiveis.length === 0
            ? "Nenhuma análise corresponde ao filtro."
            : "Exibindo " + visiveis.length + " de " + itens.length + " análise(s)."}
        </p>
        <ListaAnalises analises={visiveis} aoExcluir={excluir} />
      </>
    );
  }

  return (
    <section className="card">
      <h2>Histórico de análises</h2>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="filtro">Filtrar por URL ou classificação:</label>
          <input
            type="search"
            id="filtro"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            placeholder="Ex.: login ou suspeita"
            autoComplete="off"
          />
        </div>
        {itens.length > 0 && (
          <BotaoComConfirmacao
            rotulo="Limpar histórico"
            rotuloConfirmar="Sim, apagar tudo"
            rotuloExecutando="Apagando..."
            classe="secondary"
            aoConfirmar={limpar}
          />
        )}
      </div>

      {conteudo}
    </section>
  );
}
