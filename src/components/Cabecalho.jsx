
export default function Cabecalho({ secao, hrefResultado }) {
  const itens = [
    { chave: "inicio", href: "#/", texto: "Início" },
    { chave: "resultado", href: hrefResultado, texto: "Resultado" },
    { chave: "analises", href: "#/analises", texto: "Histórico" }
  ];

  return (
    <header>
      <div className="header-content">
        <h1>AnalisaLink</h1>
        <nav aria-label="Navegação">
          <ul className="abas">
            {itens.map((item) => (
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
