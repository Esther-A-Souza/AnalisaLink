import { useState } from "react";
import Aviso from "./Aviso.jsx";

// Botão que pede confirmação antes de executar uma ação demorada (excluir, limpar...).
// Usado em 3 lugares: cartão do histórico, tela de detalhe e "Limpar histórico".
// Props recebidas: textos dos botões, a classe do botão inicial e `aoConfirmar` (função async do pai).
export default function BotaoComConfirmacao({ rotulo, rotuloConfirmar, rotuloExecutando, classe, aoConfirmar }) {
  // Estado LOCAL do componente: cada botão tem o seu.
  const [confirmando, setConfirmando] = useState(false);
  const [executando, setExecutando] = useState(false);
  const [erro, setErro] = useState("");

  async function confirmar() {
    setExecutando(true);
    setErro("");
    try {
      await aoConfirmar();   // quem decide o que fazer é o componente pai
    } catch (e) {
      setErro(e.message);
    } finally {
      setExecutando(false);
      setConfirmando(false);
    }
  }

  if (executando) {
    return (
      <div className="acoes-confirmar">
        <button type="button" disabled>{rotuloExecutando}</button>
      </div>
    );
  }

  if (confirmando) {
    return (
      <div className="acoes-confirmar">
        <span>Tem certeza?</span>
        <button type="button" onClick={confirmar}>{rotuloConfirmar}</button>
        <button type="button" className="secondary" onClick={() => setConfirmando(false)}>Cancelar</button>
      </div>
    );
  }

  return (
    <div className="acoes-confirmar">
      <button type="button" className={classe} onClick={() => setConfirmando(true)}>{rotulo}</button>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
    </div>
  );
}
