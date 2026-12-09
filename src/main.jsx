import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { MotionConfig } from "motion/react";
import { PrefsProvider } from "./prefs";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";
import "./index.css";

// Sin fundido entre páginas: la nueva aparece al instante y así «atrás» puede devolver la posición exacta.
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos/:slug" element={<Project />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <MotionConfig reducedMotion="user">
          <Layout>
            <AppRoutes />
          </Layout>
        </MotionConfig>
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>,
);
