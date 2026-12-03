# Portafolio · Manuel Gutiérrez Villegas

Portafolio personal de **Manuel Gutiérrez Villegas**, desarrollador web full-stack con enfoque front-end y estudiante de Ingeniería de Sistemas en la Universidad de Medellín.

**Sitio en vivo:** [portafolio-mankx-v2.vercel.app](https://portafolio-mankx-v2.vercel.app) · **GitHub:** [@MankX58](https://github.com/MankX58) · **LinkedIn:** [Manuel Gutiérrez Villegas](https://www.linkedin.com/in/manuel-gutierrez-villegas-80616a264)

Hecho a mano con **React 19, Vite, Tailwind CSS 4, React Router 7 y Motion**, sin plantillas.

## Qué tiene

- **Casos de estudio** de cada proyecto en `/proyectos/:slug`: el problema, lo que construí, las decisiones técnicas y sus cifras.
- **Demo interactiva en la portada:** la calculadora de Mi Semestre (nota que necesitas en el final y faltas que te quedan) con las mismas reglas de la app ([src/components/SemestreDemo.jsx](src/components/SemestreDemo.jsx)).
- **Explorador de habilidades:** eliges una tecnología y se iluminan los proyectos donde se puede comprobar.
- **Bilingüe ES / EN**, tema claro y oscuro, paleta de comandos (`Ctrl K`) y respeto por `prefers-reduced-motion`.
- **CV descargable** en español e inglés desde [public/cv](public/cv).

## Proyectos que muestra

| Proyecto | Qué es | Stack principal |
|---|---|---|
| [Ésman Parfum](https://velare-red.vercel.app) | Tienda de perfumes en producción (proyecto freelance) con pagos (Wompi) y panel de administración | Next.js, TypeScript, Neon Postgres, Auth0 |
| [Dilo con Hechos](https://dilo-con-hechos.vercel.app) | Tutor de empleabilidad con IA, reto Expl-AI-n 2026 × UdeM | React, TypeScript, Gemini API, Vitest |
| [Blissens](https://blissens-flow.vercel.app) | Panel para que una clínica odontológica recupere pacientes, convocatoria ESTUD-IA | React, TypeScript, FastAPI, pandas |
| [Mis Finanzas](https://mis-finanzas-mankx.vercel.app) | Finanzas personales y tarjeta de crédito que separa lo propio de lo ajeno, con gráficos SVG propios | React, Neon Auth, Neon Postgres, Vercel Functions |
| [Permanece+](https://permanece.vercel.app) | Plataforma de asesorías académicas con medición de impacto | React, Express 5, PostgreSQL, Auth0 |
| [Mi Semestre](https://gestion-universitaria-fikx.vercel.app) | Plataforma académica: arma tu horario desde el PDF de oferta, notas, agenda, faltas y profesores ([código](https://github.com/manelguvi300-max/student-planner-and-grades)) | Next.js, Drizzle ORM, Better Auth, pdf.js |
| [Chatbot IA](https://github.com/MankX58/Chatbot-IA) | Soporte tecnológico universitario con IA y escalamiento a humanos | React, Vercel Functions, DeepSeek |

## Correr en local

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev               # http://localhost:5173
npm run build             # genera dist/
npm run preview           # sirve dist/ en local
```

## Cómo está organizado

```text
src/
├── content.js          todo el contenido del sitio (proyectos, habilidades, experiencia, certificados) en ES y EN
├── prefs.jsx           idioma, tema y la función t() para leer textos bilingües
├── components/         Layout (menú y paleta de comandos), SemestreDemo (demo de la portada) y piezas de interfaz
└── pages/              Home, Project (caso de estudio) y NotFound
public/
├── shots/              capturas de los proyectos
└── cv/                 hoja de vida en PDF (ES y EN)
```

### Agregar o editar un proyecto

1. Agrega un objeto al arreglo `projects` de [src/content.js](src/content.js) con `slug`, `name`, `tagline`, `stack`, `metrics`, `problem`, `built` y `decisions`.
2. Pon la captura en `public/shots/` y apúntala en `image` (y `thumb` si quieres una versión liviana).
3. `live` es opcional: si el proyecto no está publicado, se muestra solo el botón de código.
4. Con `featured: true` y un `label` aparece en grande en la portada.

## Despliegue

Vercel detecta Vite solo. [vercel.json](vercel.json) redirige todas las rutas al `index.html` para que funcionen los enlaces directos a cada caso de estudio.

## Contacto

[manuelguvi500@gmail.com](mailto:manuelguvi500@gmail.com) · Medellín, Colombia
