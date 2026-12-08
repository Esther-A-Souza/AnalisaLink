import { useAnalise } from "../hooks/useAnalise.js";
import { useAnalises } from "../context/AnalisesContext.jsx";
import { irPara } from "../hooks/useRota.js";
import Aviso from "../components/Aviso.jsx";
import EstadoVazio from "../components/EstadoVazio.jsx";
import FormularioAnalise from "../components/FormularioAnalise.jsx";

// EDITAR: o mesmo formulário da criação, já preenchido com a URL. Ao salvar, a análise é recalculada.
export default function PaginaEditar({ id }) {
  const { analise, carregando, erro } = useAnalise(id);
  const { atualizar } = useAnalises();

  async function aoEnviar(dados) {
    await atualizar(id, dados);        // PATCH /analises/:id (a API recalcula) e atualização do estado global
    irPara("/analises/" + id);         // sucesso: volta para o resultado, agora atualizado
  }

  if (carregando) {
    return (
      <section className="card">
        <Aviso>Carregando análise...</Aviso>
      </section>
    );
  }

  if (erro) {
    return (
      <section className="card">
        <EstadoVazio titulo="Não foi possível carregar a análise" acao={<a className="button" href="#/analises">Voltar ao histórico</a>}>
          {erro}
        </EstadoVazio>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Editar análise</h2>
      <FormularioAnalise
        valoresIniciais={{ url: analise.url }}
        rotuloBotao="Salvar alterações"
        rotuloEnviando="Salvando..."
        aoEnviar={aoEnviar}
        aoCancelar={() => irPara("/analises/" + id)}
      />
    </section>
  );
}
