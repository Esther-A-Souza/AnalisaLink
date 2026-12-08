import { useEffect } from "react";
import { useAnalise } from "../hooks/useAnalise.js";
import { useAnalises } from "../context/AnalisesContext.jsx";
import { irPara } from "../hooks/useRota.js";
import Aviso from "../components/Aviso.jsx";
import EstadoVazio from "../components/EstadoVazio.jsx";
import DetalheAnalise from "../components/DetalheAnalise.jsx";
import BotaoComConfirmacao from "../components/BotaoComConfirmacao.jsx";

// VISUALIZAR: mostra uma análise e oferece Editar e Excluir.
export default function PaginaDetalhe({ id }) {
  const { analise, carregando, erro } = useAnalise(id);   // estado local da tela (GET /analises/:id)
  const { excluir, selecionar } = useAnalises();           // estado global

  // quando a análise carrega, a aba "Resultado" passa a apontar para ela
  useEffect(() => {
    if (analise) selecionar(String(analise.id));
  }, [analise, selecionar]);

  async function aoExcluir() {
    await excluir(id);
    irPara("/analises");   // sucesso: volta para a lista, que já está atualizada
  }

  if (carregando) {
    return (
      <section className="card">
        <Aviso>Carregando resultado...</Aviso>
      </section>
    );
  }

  if (erro) {
    return (
      <section className="card">
        <EstadoVazio titulo="Não foi possível carregar o resultado" acao={<a className="button" href="#/analises">Voltar ao histórico</a>}>
          {erro}
        </EstadoVazio>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Resultado da análise</h2>
      <DetalheAnalise analise={analise} />
      <p className="notice espaco">Este é apenas um resultado demonstrativo: não garante que a URL seja segura ou maliciosa.</p>
      <div className="history-actions espaco">
        <a className="button" href={"#/analises/" + id + "/editar"}>Editar</a>
        <BotaoComConfirmacao
          rotulo="Excluir"
          rotuloConfirmar="Sim, excluir"
          rotuloExecutando="Excluindo..."
          aoConfirmar={aoExcluir}
        />
        <a className="button secondary" href="#/analises">Voltar ao histórico</a>
      </div>
    </section>
  );
}
