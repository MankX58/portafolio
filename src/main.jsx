import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { LazyMotion, MotionConfig } from "motion/react";
import { PrefsProvider } from "./prefs";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import "./index.css";
// La portada va en el archivo principal; el caso de estudio y la 404 se bajan solo si se visitan.
const Project = lazy(() => import("./pages/Project"));
const NotFound = lazy(() => import("./pages/NotFound"));
const features = () => import("./motion-features").then((r) => r.default);

// Sin fundido entre páginas: la nueva aparece al instante y así «atrás» puede devolver la posición exacta.
function AppRoutes() {
  return (
    <Suspense>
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
