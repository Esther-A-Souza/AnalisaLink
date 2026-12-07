import { AnalisesProvider } from "./context/AnalisesContext.jsx";
import { useRota } from "./hooks/useRota.js";
import Cabecalho from "./components/Cabecalho.jsx";
import EstadoVazio from "./components/EstadoVazio.jsx";
import PaginaInicio from "./pages/PaginaInicio.jsx";
import PaginaHistorico from "./pages/PaginaHistorico.jsx";
import PaginaDetalhe from "./pages/PaginaDetalhe.jsx";
import PaginaEditar from "./pages/PaginaEditar.jsx";

// Componente raiz: escolhe a tela pelo endereço e fornece o estado global a todas elas.
//   #/                      -> criar
//   #/analises              -> consultar (lista) e excluir
//   #/analises/5            -> visualizar
//   #/analises/5/editar     -> editar
export default function App() {
  const partes = useRota();
  const [secao, id, acao] = partes;

  let tela;
  let secaoAtiva;

  if (partes.length === 0) {
    tela = <PaginaInicio />;
    secaoAtiva = "inicio";
  } else if (secao === "analises" && partes.length === 1) {
    tela = <PaginaHistorico />;
    secaoAtiva = "analises";
  } else if (secao === "analises" && partes.length === 2) {
    tela = <PaginaDetalhe key={id} id={id} />;
    secaoAtiva = "analises";
  } else if (secao === "analises" && partes.length === 3 && acao === "editar") {
    tela = <PaginaEditar key={id} id={id} />;
    secaoAtiva = "analises";
  } else {
    tela = (
      <section className="card">
        <EstadoVazio titulo="Tela não encontrada" acao={<a className="button" href="#/">Ir para o início</a>}>
          O endereço informado não existe.
        </EstadoVazio>
      </section>
    );
  }

  return (
    <AnalisesProvider>
      <Cabecalho secao={secaoAtiva} />
      <main>{tela}</main>
    </AnalisesProvider>
  );
}
