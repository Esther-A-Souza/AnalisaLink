import { useEffect, useState } from "react";

// Roteamento simples pelo "#" do endereço: "#/analises/5/editar" vira ["analises", "5", "editar"].
// O botão Voltar do navegador e os links (<a href="#/...">) funcionam sem nenhuma biblioteca.
function lerPartes() {
  return window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
}

export function irPara(caminho) {
  window.location.hash = caminho;
}

export function useRota() {
  const [partes, setPartes] = useState(lerPartes);

  useEffect(() => {
    const aoMudar = () => setPartes(lerPartes());
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);

  return partes;
}
