import { AnalisesProvider, useAnalises } from "./context/AnalisesContext.jsx";
import { useRota } from "./hooks/useRota.js";
import Cabecalho from "./components/Cabecalho.jsx";
import EstadoVazio from "./components/EstadoVazio.jsx";
import PaginaInicio from "./pages/PaginaInicio.jsx";
import PaginaHistorico from "./pages/PaginaHistorico.jsx";
import PaginaDetalhe from "./pages/PaginaDetalhe.jsx";
import PaginaEditar from "./pages/PaginaEditar.jsx";

// Componente raiz: fornece o estado global a todas as telas.
export default function App() {
  return (
    <AnalisesProvider>
      <Aplicacao />
    </AnalisesProvider>
  );
}

// Escolhe a tela pelo endereço:
//   #/                      -> Início: criar
//   #/resultado             -> Resultado: sem análise selecionada
//   #/analises              -> Histórico: consultar e excluir
//   #/analises/5            -> Resultado: visualizar
//   #/analises/5/editar     -> Resultado: editar
function Aplicacao() {
  const partes = useRota();
  const { ultimoId } = useAnalises();
  const [secao, id, acao] = partes;

  let tela;
  let secaoAtiva;

  if (partes.length === 0) {
    tela = <PaginaInicio />;
    secaoAtiva = "inicio";
  } else if (secao === "resultado" && partes.length === 1) {
    tela = (
      <section className="card">
        <EstadoVazio titulo="Nenhuma análise selecionada" acao={<a className="button" href="#/">Analisar uma URL</a>}>
          Analise uma URL na página inicial ou escolha uma análise no histórico.
        </EstadoVazio>
      </section>
    );
    secaoAtiva = "resultado";
  } else if (secao === "analises" && partes.length === 1) {
    tela = <PaginaHistorico />;
    secaoAtiva = "analises";
  } else if (secao === "analises" && partes.length === 2) {
    tela = <PaginaDetalhe key={id} id={id} />;
    secaoAtiva = "resultado";
  } else if (secao === "analises" && partes.length === 3 && acao === "editar") {
    tela = <PaginaEditar key={id} id={id} />;
    secaoAtiva = "resultado";
  } else {
    tela = (
      <section className="card">
        <EstadoVazio titulo="Tela não encontrada" acao={<a className="button" href="#/">Ir para o início</a>}>
          O endereço informado não existe.
        </EstadoVazio>
      </section>
    );
  }

  // A aba "Resultado" aponta para a última análise criada ou visualizada (ou para a tela vazia).
  const hrefResultado = ultimoId ? "#/analises/" + ultimoId : "#/resultado";

  return (
    <>
      <Cabecalho secao={secaoAtiva} hrefResultado={hrefResultado} />
      <main>{tela}</main>
    </>
  );
}
