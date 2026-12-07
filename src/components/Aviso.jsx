// Mensagem de estado (carregando ou erro). Usada em TODAS as telas.
export default function Aviso({ tipo = "info", children }) {
  const classe = tipo === "erro" ? "notice notice-erro" : "notice";
  return (
    <p className={classe} role={tipo === "erro" ? "alert" : "status"}>
      {children}
    </p>
  );
}
