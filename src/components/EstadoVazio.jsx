// Bloco centralizado para "não há nada aqui" ou "não foi possível carregar".
// `acao` recebe um elemento React (por exemplo, um link) vindo de quem usa o componente.
export default function EstadoVazio({ titulo, acao, children }) {
  return (
    <div className="empty">
      <h2>{titulo}</h2>
      <p>{children}</p>
      {acao}
    </div>
  );
}
