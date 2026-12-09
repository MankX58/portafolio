import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import { LazyMotion, MotionConfig } from "motion/react";
import { PrefsProvider } from "./prefs";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Project from "./pages/Project";
// La 404 (con su animación) se baja solo si hace falta. El caso va en el archivo principal: es la página
// a la que más se llega por un enlace compartido y así no espera una segunda descarga.
const NotFound = lazy(() => import("./pages/NotFound"));
const features = () => import("./motion-features").then((r) => r.default);

// El sitio sin el router: el navegador lo monta con BrowserRouter (main.jsx) y el build pinta
// el primer cuadro de cada página con StaticRouter (entry-server.jsx).
// Sin fundido entre páginas: la nueva aparece al instante y así «atrás» puede devolver la posición exacta.
export default function App() {
  return (
    <PrefsProvider>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={features} strict>
          <Layout>
            <Suspense fallback={<div className="min-h-dvh" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/proyectos/:slug" element={<Project />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </LazyMotion>
      </MotionConfig>
    </PrefsProvider>
  );
}
