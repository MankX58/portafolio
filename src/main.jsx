import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { LazyMotion, MotionConfig } from "motion/react";
import { PrefsProvider } from "./prefs";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Project from "./pages/Project";
import "./index.css";
// La 404 (con su animación) se baja solo si hace falta. El caso va en el archivo principal: es la página
// a la que más se llega por un enlace compartido y así no espera una segunda descarga.
const NotFound = lazy(() => import("./pages/NotFound"));
const features = () => import("./motion-features").then((r) => r.default);

// Sin fundido entre páginas: la nueva aparece al instante y así «atrás» puede devolver la posición exacta.
function AppRoutes() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyectos/:slug" element={<Project />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <MotionConfig reducedMotion="user">
          <LazyMotion features={features} strict>
            <Layout>
              <AppRoutes />
            </Layout>
          </LazyMotion>
        </MotionConfig>
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>,
);
