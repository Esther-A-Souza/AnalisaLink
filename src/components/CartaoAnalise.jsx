import BotaoComConfirmacao from "./BotaoComConfirmacao.jsx";

// Um cartão da lista do histórico. Recebe a análise por props e avisa o pai (`aoExcluir`) quando excluída.
// O React escapa automaticamente o texto dentro de { }, então uma URL com <script> aparece como texto.
export default function CartaoAnalise({ analise, aoExcluir }) {
  return (
    <article className="history-item">
      <h3>{analise.url}</h3>
      <p><strong>Data:</strong> {analise.date}</p>
      <p><strong>Pontuação:</strong> {analise.score}/100</p>
      <p><strong>Classificação:</strong> {analise.classification}</p>
      {analise.observacao && <p><strong>Observação:</strong> {analise.observacao}</p>}
      <div className="history-actions">
        <a className="button" href={"#/analises/" + analise.id}>Ver detalhes</a>
        <a className="button" href={"#/analises/" + analise.id + "/editar"}>Editar</a>
        <BotaoComConfirmacao
          rotulo="Excluir"
          rotuloConfirmar="Sim, excluir"
          rotuloExecutando="Excluindo..."
          aoConfirmar={() => aoExcluir(analise.id)}
        />
      </div>
    </article>
  );
}
