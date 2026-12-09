import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
// El HTML ya trae pintada la página (se genera en el build) para que se vea antes de que llegue este JS.
// Si ese cuadro no es de esta ruta o de este idioma, index.html lo escondió: se descarta. React reemplaza
// el contenido de #root al montar, así que el cuadro correcto se cambia por el interactivo sin saltos.
if (document.documentElement.classList.contains("sin-pre")) {
  root.textContent = "";
  document.documentElement.classList.remove("sin-pre");
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
