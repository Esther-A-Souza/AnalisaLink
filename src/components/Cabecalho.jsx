// Cabeçalho com o menu. Recebe por props qual seção está ativa.
const ITENS = [
  { chave: "inicio", href: "#/", texto: "Início" },
  { chave: "analises", href: "#/analises", texto: "Histórico" }
];

export default function Cabecalho({ secao }) {
  return (
    <header>
      <div className="header-content">
        <h1>AnalisaLink</h1>
        <nav aria-label="Navegação">
          <ul className="abas">
            {ITENS.map((item) => (
              <li key={item.chave}>
                <a
                  href={item.href}
                  className={secao === item.chave ? "active" : undefined}
                  aria-current={secao === item.chave ? "page" : undefined}
                >
                  {item.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
