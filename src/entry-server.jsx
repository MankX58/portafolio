import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

// Solo para el build (vite.config.js): el primer cuadro de una ruta, en español.
export const render = (url) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
