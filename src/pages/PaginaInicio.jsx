import { useAnalises } from "../context/AnalisesContext.jsx";
import { irPara } from "../hooks/useRota.js";
import FormularioAnalise from "../components/FormularioAnalise.jsx";

// CRIAR: formulário da tela inicial.
export default function PaginaInicio() {
  const { criar } = useAnalises();

  async function aoEnviar(dados) {
    const nova = await criar(dados);        // POST /analises e atualização do estado global
    irPara("/analises/" + nova.id);         // sucesso: vai para o resultado
  }

  return (
    <section className="card">
      <div className="intro">
        <p>O site “AnalisaLink” é uma ferramenta de análise de URL. Seu objetivo é identificar características visíveis que podem indicar que um endereço exige atenção.</p>
        <p>A aplicação não abre nem acessa os links informados. Também não garante que uma URL seja segura ou maliciosa, apresentando apenas os sinais encontrados durante a análise.</p>
      </div>
      <FormularioAnalise rotuloBotao="Analisar" rotuloEnviando="Analisando..." aoEnviar={aoEnviar} />
    </section>
  );
}
