import CartaoAnalise from "./CartaoAnalise.jsx";

// Desenha um <CartaoAnalise> para cada análise. O `key` ajuda o React a saber qual cartão é qual.
export default function ListaAnalises({ analises, aoExcluir }) {
  return (
    <div className="history-list">
      {analises.map((analise) => (
        <CartaoAnalise key={analise.id} analise={analise} aoExcluir={aoExcluir} />
      ))}
    </div>
  );
}
