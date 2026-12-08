// Comunicação com a API REST do projeto (pasta server/). Todas as chamadas fetch ficam aqui.
// O endereço pode ser trocado criando um arquivo .env com VITE_API_URL=http://localhost:3000
const URL_API = (import.meta.env?.VITE_API_URL ?? "http://localhost:3000") + "/analises";

async function requisicao(url, opcoes) {
  let resposta;
  try {
    resposta = await fetch(url, opcoes);
  } catch (erro) {
    // fetch só falha aqui quando não consegue falar com o servidor
    throw new Error("Não foi possível conectar ao servidor. Verifique se a API está ligada (npm start).");
  }

  // fetch NÃO falha em 400, 404 ou 500: precisamos olhar resposta.ok
  if (!resposta.ok) {
    let mensagem = "O servidor respondeu com erro " + resposta.status + ".";
    try {
      const corpo = await resposta.json();
      if (corpo.erro) {
        const detalhes = (corpo.erro.detalhes || []).map((d) => d.mensagem);
        mensagem = detalhes.length > 0 ? detalhes.join(" ") : corpo.erro.mensagem;
      }
    } catch (erro) {
      // resposta sem JSON: mantém a mensagem padrão
    }
    throw new Error(mensagem);
  }
  if (resposta.status === 204) return null;   // DELETE responde sem corpo
  return resposta.json();
}

const JSON_HEADERS = { "Content-Type": "application/json" };

export function listarAnalises() {
  return requisicao(URL_API);
}

export function buscarAnalise(id) {
  return requisicao(URL_API + "/" + encodeURIComponent(id));
}

export function criarAnalise(dados) {
  return requisicao(URL_API, { method: "POST", headers: JSON_HEADERS, body: JSON.stringify(dados) });
}

// PATCH altera só o que for enviado. Ao enviar a url, a API recalcula pontuação, classificação e sinais.
export function atualizarAnalise(id, dados) {
  return requisicao(URL_API + "/" + encodeURIComponent(id), { method: "PATCH", headers: JSON_HEADERS, body: JSON.stringify(dados) });
}

export function excluirAnalise(id) {
  return requisicao(URL_API + "/" + encodeURIComponent(id), { method: "DELETE" });
}
