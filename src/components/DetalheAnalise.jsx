// Os três cartões do resultado: informações, classificação e sinais encontrados.
export default function DetalheAnalise({ analise }) {
  return (
    <div className="pilha">
      <article className="history-item">
        <h3>Informações da URL</h3>
        <p><strong>URL analisada:</strong> {analise.url}</p>
        <p><strong>Protocolo:</strong> {analise.protocol}</p>
        <p><strong>Domínio:</strong> {analise.domain}</p>
        <p><strong>Caminho:</strong> {analise.path}</p>
        <p><strong>Data:</strong> {analise.date}</p>
        {analise.atualizadoEm && <p><strong>Atualizada em:</strong> {analise.atualizadoEm}</p>}
        {analise.observacao && <p><strong>Observação:</strong> {analise.observacao}</p>}
      </article>

      <article className="history-item">
        <h3>Classificação</h3>
        <p><strong>Pontuação de atenção:</strong> {analise.score}/100</p>
        <p><strong>Classificação:</strong> {analise.classification}</p>
      </article>

      <article className="history-item">
        <h3>Sinais encontrados</h3>
        {analise.signals.length === 0 ? (
          <p>Nenhum sinal de atenção foi encontrado.</p>
        ) : (
          <ul>
            {analise.signals.map((sinal, posicao) => (
              <li key={posicao}>{sinal.texto} (+{sinal.pontos})</li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
