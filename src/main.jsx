// Ponto de entrada: monta o componente <App /> dentro de <div id="root"> (index.html).
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";    // CSS original do projeto (não foi alterado)
import "./extras.css";   // pequenos acréscimos da Etapa 08
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
