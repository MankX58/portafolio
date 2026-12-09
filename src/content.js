// Todo el contenido del sitio. Los textos bilingües son { es, en }; usa t() de prefs.jsx para leerlos.

export const me = {
  name: "Manuel Gutiérrez Villegas",
  short: "Manuel Gutiérrez",
  email: "manuelguvi500@gmail.com",
  github: "https://github.com/MankX58",
  linkedin: "https://www.linkedin.com/in/manuel-gutierrez-villegas-80616a264",
  cv: { es: "/cv/CV-Manuel-Gutierrez-ES.pdf", en: "/cv/CV-Manuel-Gutierrez-EN.pdf" },
  role: { es: "Desarrollador Web Full-stack", en: "Full-stack Web Developer" },
  location: { es: "Medellín, Colombia (UTC-5)", en: "Medellín, Colombia (UTC-5)" },
  status: {
    es: "Disponible para práctica o rol junior, remoto o híbrido",
    en: "Open to internship or junior roles, remote or hybrid",
  },
  headline: {
    es: ["Construyo software", "que la gente usa."],
    en: ["I build software", "people actually use."],
  },
  intro: {
    es: "Full-stack con enfoque front-end: React, Next.js, TypeScript, Node.js y Python. Mantengo una tienda en producción, construyo herramientas con IA para retos reales y enseño programación en la Universidad de Medellín.",
    en: "Full-stack developer with a front-end focus: React, Next.js, TypeScript, Node.js and Python. I maintain a production store, build AI tools for real challenges and teach programming at Universidad de Medellín.",
  },
  about: {
    es: [
      "Empecé a programar en 2021 haciendo páginas para mí. Hoy estudio Ingeniería de Sistemas en la Universidad de Medellín, y casi todo lo que construyo nace de un problema que tengo cerca: el Excel de un negocio, mis notas del semestre, las asesorías de la universidad.",
      "También enseño. Explicarle un ciclo for a alguien que lo ve por primera vez me obligó a entender de verdad lo que hago, y me dejó una costumbre: escribir código que otra persona pueda leer sin mí al lado.",
    ],
    en: [
      "I started coding in 2021, building pages for myself. Today I study Systems Engineering at Universidad de Medellín, and almost everything I build starts with a problem close to me: a business's spreadsheet, my own grades, my university's tutoring.",
      "I also teach. Explaining a for loop to someone seeing it for the first time forced me to truly understand what I do, and left me with a habit: writing code another person can read without me next to them.",
    ],
  },
  offscreen: { es: "Fuera de la pantalla: taekwondo, gimnasio y pintura.", en: "Off screen: taekwondo, the gym and painting." },
};

export const facts = [
  { value: 2021, kind: "year", label: { es: "programando por mi cuenta", en: "coding on my own since" } },
  { value: 7, label: { es: "apps desplegadas con URL pública", en: "apps deployed with a public URL" } },
  { value: 1, label: { es: "tienda en producción con pagos reales", en: "production store with real payments" } },
  { value: "B2", label: { es: "de inglés certificado, leo documentación a diario", en: "certified English, I read docs daily" } },
];

// featured: aparece grande en la portada. Todos tienen página propia en /proyectos/:slug.
export const projects = [
  {
    slug: "esman-parfum",
    featured: true,
    label: { es: "Freelance: en producción para un negocio real", en: "Freelance: in production for a real business" },
    name: "Ésman Parfum",
    year: "2026",
    kind: { es: "Freelance, e-commerce en producción", en: "Freelance, production e-commerce" },
    tagline: {
      es: "Tienda de perfumes con pagos en línea y un panel que reemplazó el Excel de contabilidad del dueño.",
      en: "Perfume store with online payments and an admin panel that replaced the owner's accounting spreadsheet.",
    },
    image: "/shots/esman-preview.jpg",
    thumb: "/shots/esman.png",
    gallery: ["/shots/esman-inicio.jpg", "/shots/esman-catalogo.png", "/shots/esman-producto.jpg", "/shots/esman-carrito.jpg", "/shots/esman-pedido.jpg", "/shots/esman-seguimiento.jpg", "/shots/esman-cotizar.jpg", "/shots/esman-login.jpg"],
    live: "https://esmanparfum.vercel.app",
    repo: "https://github.com/MankX58/esmanparfum",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Neon Postgres", "Auth0", "Wompi", "Vercel"],
    metrics: [
      { value: "82", label: { es: "perfumes en catálogo", en: "perfumes in catalog" } },
      { value: "9", label: { es: "módulos de administración", en: "admin modules" } },
      { value: "4", label: { es: "medios de pago", en: "payment methods" } },
      { value: "59", label: { es: "commits", en: "commits" } },
    ],
    problem: {
      es: "Las ventas llegaban por WhatsApp e Instagram, casi siempre desde el celular, y toda la contabilidad (compras, ventas, gastos y clientes) vivía en un Excel que el dueño llenaba a mano. Muchos pedidos son bajo encargo: el cliente paga, el dueño compra al proveedor y envía.",
      en: "Sales came in through WhatsApp and Instagram, almost always from a phone, and all the bookkeeping (purchases, sales, expenses and customers) lived in a spreadsheet the owner filled in by hand. Many orders are made to order: the customer pays, the owner buys from the supplier and ships.",
    },
    built: {
      es: [
        "Catálogo con búsqueda y filtros por género, marca y tamaño, pensado primero para celular.",
        "Checkout con Wompi (tarjeta, PSE, Nequi, Bancolombia) que confirma el pedido solo, y pago por transferencia con QR que el administrador confirma a mano.",
        "Seguimiento de pedido con barra de progreso y fecha estimada de entrega calculada en hora de Colombia.",
        "Panel de administración: pedidos, ventas, compras, caja, clientes, códigos de descuento, precios, cotizaciones y productos.",
        "SEO técnico: sitemap, robots, datos estructurados JSON-LD, imágenes Open Graph y feed para Google Merchant Center.",
      ],
      en: [
        "Mobile-first catalog with search and filters by gender, brand and size.",
        "Checkout with Wompi (card, PSE, Nequi, Bancolombia) that confirms orders automatically, plus QR bank transfer the admin confirms manually.",
        "Order tracking with a progress bar and an estimated delivery window computed in Colombia's time zone.",
        "Admin panel: orders, sales, purchases, cash, customers, discount codes, pricing, quotes and products.",
        "Technical SEO: sitemap, robots, JSON-LD structured data, Open Graph images and a Google Merchant Center feed.",
      ],
    },
    decisions: {
      es: [
        ["Cada pedido guarda precio, costo y total del momento", "Si un precio cambia mañana, los reportes de ayer siguen cuadrando."],
        ["Un sistema de diseño escrito antes que el código", "DESIGN.md define los tokens; la paleta por defecto de Tailwind está desactivada y cada texto cumple contraste 4.5:1."],
        ["Bases de datos separadas para desarrollo y producción", "Uso ramas de Neon: nunca pruebo contra los datos reales del negocio."],
        ["Código legible para alguien de nivel intermedio", "El dueño debe poder pedir cambios a otra persona sin depender de mí."],
      ],
      en: [
        ["Every order stores price, cost and total at the moment of sale", "If a price changes tomorrow, yesterday's reports still add up."],
        ["A design system written before the code", "DESIGN.md defines the tokens; Tailwind's default palette is disabled and all text meets 4.5:1 contrast."],
        ["Separate databases for development and production", "I use Neon branches: I never test against the business's real data."],
        ["Code an intermediate developer can read", "The owner should be able to hand changes to someone else without depending on me."],
      ],
    },
  },
  {
    slug: "mi-semestre",
    featured: true,
    label: { es: "Producto propio con usuarios en la UdeM y la UNAL", en: "My own product, used at UdeM and UNAL" },
    name: "Mi Semestre",
    year: "2026",
    kind: { es: "Plataforma académica, producto propio", en: "Academic platform, my own product" },
    tagline: {
      es: "Arma tu horario desde el banco de materias de la universidad y lleva materias, profesores, notas, exámenes, faltas y agenda en un solo lugar. Ya la usan estudiantes de la Universidad de Medellín y la Universidad Nacional.",
      en: "Build your schedule from the university's course catalog and keep courses, professors, grades, exams, absences and your agenda in one place. Already used by students at Universidad de Medellín and Universidad Nacional.",
    },
    image: "/shots/semestre-preview.jpg",
    gallery: ["/shots/semestre-hoy.jpg", "/shots/semestre-horario.jpg", "/shots/semestre-agenda.jpg", "/shots/semestre-enfoque.jpg", "/shots/semestre-notas.jpg", "/shots/semestre-faltas.jpg"],
    live: "https://misemestre.vercel.app",
    repo: "https://github.com/manelguvi300-max/student-planner-and-grades",
    stack: ["Next.js 16", "React 19", "TypeScript", "Server Actions", "Drizzle ORM", "PostgreSQL", "Better Auth", "pdf.js", "PWA", "Tailwind CSS 4"],
    metrics: [
      { value: "2", label: { es: "universidades donde ya se usa: UdeM y UNAL", en: "universities where it's used: UdeM and UNAL" } },
      { value: "10", label: { es: "módulos, de «Hoy» a «Semestres»", en: "modules, from 'Today' to 'Semesters'" } },
      { value: "10.000+", label: { es: "líneas de TypeScript", en: "lines of TypeScript" } },
      { value: "155", label: { es: "commits", en: "commits" } },
    ],
    problem: {
      es: "En la Universidad de Medellín el final vale 25 % y una materia se cancela si superas el límite de faltas, que depende de las horas de trabajo directo de cada una. Yo llevaba todo eso en la cabeza o en notas sueltas, y a fin de semestre siempre llegaba la misma duda: ¿cuánto necesito sacar en el final? ¿Cuántas faltas me quedan? Y antes de empezar, armar el horario cruzando a mano la oferta de materias y grupos.",
      en: "At Universidad de Medellín the final exam is worth 25%, and a course is cancelled if you exceed an absence limit that depends on each course's contact hours. I kept all of that in my head or in scattered notes, and the same question always came up at the end of the term: what do I need on the final? How many absences do I have left? And before the term even started, building a schedule by hand from the course and section offering.",
    },
    built: {
      es: [
        "Armar horario: lee en el navegador el PDF de oferta de horarios de la universidad y propone combinaciones de grupos sin cruces según tus preferencias (sin huecos, salir temprano, no madrugar, días libres). El PDF nunca sale del dispositivo.",
        "Hoy: qué clase está en curso, cuál sigue, la agenda del día y avisos de notas o faltas.",
        "Horario, materias, profesores y asesorías: clases editables, contacto de cada docente y sus horarios de asesoría; exportación del horario a PDF y a Google, Apple u Outlook (.ics).",
        "Notas con acumulado, promedio ponderado por créditos y la nota que necesitas para tu meta; faltas con límites por horas de clase, manuales o solo conteo.",
        "Agenda de exámenes, tareas y entregas con vista de lista o calendario, categorías propias y recordatorios.",
        "Enfoque: temporizador de estudio por materia con objetivo diario y racha. Varios semestres por cuenta, tema claro u oscuro, instalable como app (PWA) y sincronización al volver la conexión.",
      ],
      en: [
        "Schedule builder: parses the university's course-offering PDF in the browser and suggests conflict-free section combinations based on your preferences (no gaps, finish early, no early mornings, free days). The PDF never leaves the device.",
        "Today: which class is on now, what's next, the day's agenda and grade or absence alerts.",
        "Schedule, courses, professors and office hours: editable classes, each professor's contact and office hours; export the schedule to PDF and to Google, Apple or Outlook (.ics).",
        "Grades with running totals, credit-weighted GPA and the grade you need for your goal; absences with limits from class hours, manual limits or count only.",
        "An agenda of exams, assignments and deadlines in list or calendar view, with custom categories and reminders.",
        "Focus: a per-course study timer with a daily goal and streak. Multiple semesters per account, light or dark theme, installable as an app (PWA) and sync when the connection comes back.",
      ],
    },
    decisions: {
      es: [
        ["Hecho para mí, adoptado por otros", "Lo compartí con compañeros y se fue pasando: hoy lo usan estudiantes de la Universidad de Medellín y la Universidad Nacional, y la respuesta ha sido muy buena."],
        ["Las reglas de la universidad viven en funciones puras", "neededOnFinal() y absenceLimit() (límite = ⌊horas × 0,20 / 2⌋) están en un solo archivo. Si la universidad cambia una regla, se cambia una línea."],
        ["Autoguardado con debounce de 700 ms", "Cada cambio se guarda solo, sin botón de guardar, pero sin una petición por cada tecla. El indicador «Sincronizado» siempre dice en qué estado está."],
        ["Nadie perdió sus datos al pasar a la nube", "La primera versión guardaba en localStorage. Al iniciar sesión por primera vez, la app migra esos datos a Postgres y marca la migración como hecha."],
        ["Un registro por usuario con columnas JSONB", "Horario, notas, exámenes y faltas se leen en una sola consulta. Para datos que siempre se cargan juntos, es más simple que seis tablas con joins."],
        ["La sesión se valida en el servidor", "Las Server Actions leen la sesión de Better Auth antes de tocar la base de datos: cada usuario solo puede leer y escribir lo suyo."],
        ["Arranqué rápido con IA y lo hice mío", "Generé el primer esqueleto de interfaz con v0 y después iteré a mano la lógica: faltas, notas, materias de varios días y la versión móvil."],
      ],
      en: [
        ["Built for me, adopted by others", "I shared it with classmates and it spread: today students at Universidad de Medellín and Universidad Nacional use it, and the feedback has been very positive."],
        ["University rules live in pure functions", "neededOnFinal() and absenceLimit() (limit = ⌊hours × 0.20 / 2⌋) sit in a single file. If the university changes a rule, one line changes."],
        ["Autosave with a 700 ms debounce", "Every change saves itself, with no save button, but without one request per keystroke. The 'Synced' indicator always shows the current state."],
        ["Nobody lost their data moving to the cloud", "The first version stored data in localStorage. On first sign-in, the app migrates that data to Postgres and marks the migration as done."],
        ["One row per user with JSONB columns", "Schedule, grades, exams and absences load in a single query. For data that's always loaded together, that's simpler than six joined tables."],
        ["The session is checked on the server", "Server Actions read the Better Auth session before touching the database: each user can only read and write their own data."],
        ["Started fast with AI, then made it mine", "I generated the first UI skeleton with v0 and then iterated the logic by hand: absences, grades, multi-day courses and the mobile version."],
      ],
    },
  },
  {
    slug: "blissens",
    featured: true,
    name: "Blissens",
    year: "2026",
    kind: { es: "Convocatoria ESTUD-IA, Medellín", en: "ESTUD-IA call, Medellín" },
    tagline: {
      es: "Panel para una clínica odontológica: lee la agenda en Excel y arma cada día la lista de pacientes por recuperar con la regla 3-7-15.",
      en: "Dashboard for a dental clinic: it reads the Excel schedule and builds the daily list of patients to win back with the 3-7-15 rule.",
    },
    image: "/shots/blissens-preview.jpg",
    thumb: "/shots/blissens-thumb.jpg",
    gallery: ["/shots/blissens-hoy.jpg", "/shots/blissens-agenda.jpg", "/shots/blissens-indicadores.jpg", "/shots/blissens-pacientes.jpg", "/shots/blissens-campanas.jpg"],
    live: "https://blissens-flow.vercel.app",
    repo: "https://github.com/MankX58/blissens",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Better Auth", "Python", "FastAPI", "pandas", "SQLite"],
    metrics: [
      { value: "885", label: { es: "citas procesadas por el ETL", en: "appointments processed by the ETL" } },
      { value: "255", label: { es: "pacientes en seguimiento", en: "patients tracked" } },
      { value: "3", label: { es: "roles con permisos propios", en: "roles with their own permissions" } },
      { value: "90", label: { es: "pruebas en el backend", en: "backend tests" } },
    ],
    problem: {
      es: "La clínica perdía pacientes que cancelaban, no volvían a un control o dejaban el tratamiento en pausa. La información estaba en los Excel del software de agenda, pero nadie tenía tiempo de cruzarla cada mañana para saber a quién llamar primero.",
      en: "The clinic was losing patients who cancelled, skipped a check-up or paused treatment. The data was in the scheduling software's Excel exports, but nobody had time to cross-check it every morning to know whom to call first.",
    },
    built: {
      es: [
        "Lista diaria por semáforo: rojo (0 a 3 días, VIP o riesgo alto), amarillo (día 7) y verde (día 15), ordenada por urgencia, VIP, riesgo y valor del tratamiento.",
        "Contacto en un clic: elige el guion, abre WhatsApp con el mensaje listo y registra la respuesta y el motivo.",
        "Agenda libre calculada sola: horario de cada especialista, menos descansos, citas y vacaciones, con pacientes sugeridos para cada cupo.",
        "Tres roles reales de la clínica (recepción, especialista y gerencia), cada uno con su inicio y solo los datos que le corresponden.",
        "Campañas de WhatsApp por segmento e indicadores para gerencia descargables en Excel.",
      ],
      en: [
        "Daily traffic-light list: red (0-3 days, VIP or high risk), yellow (day 7) and green (day 15), sorted by urgency, VIP, risk and treatment value.",
        "One-click outreach: pick a script, open WhatsApp with the message ready and log the reply and reason.",
        "Free slots computed automatically: each specialist's hours minus breaks, appointments and vacations, with suggested patients per slot.",
        "Three real clinic roles (front desk, specialist and management), each with its own home and only the data it should see.",
        "Segment-based WhatsApp campaigns and management KPIs downloadable as Excel.",
      ],
    },
    decisions: {
      es: [
        ["El backend es la fuente de verdad", "FastAPI aplica las reglas y los permisos por rol y devuelve el panel ya recortado. El navegador no guarda datos de pacientes."],
        ["Recargar el Excel no borra el trabajo", "El ETL conserva contactos, notas, cupos y campañas; si un paciente tiene un evento nuevo, empieza un 3-7-15 limpio y lo anterior queda como historial."],
        ["Las reglas del negocio, escritas y probadas", "La regla 3-7-15, el riesgo y el criterio VIP están documentados en el README y cubiertos por pruebas sobre los Excel reales."],
        ["Modo demostración", "Un interruptor oculta nombres y teléfonos para mostrar el panel sin exponer pacientes."],
      ],
      en: [
        ["The backend is the source of truth", "FastAPI applies business rules and per-role permissions and returns an already-trimmed dashboard. The browser stores no patient data."],
        ["Reloading the Excel doesn't erase work", "The ETL keeps contacts, notes, slots and campaigns; when a patient has a new event, a fresh 3-7-15 starts and the old one becomes history."],
        ["Business rules, written down and tested", "The 3-7-15 rule, risk and VIP criteria are documented in the README and covered by tests over the real spreadsheets."],
        ["Demo mode", "A toggle hides names and phone numbers so the dashboard can be shown without exposing patients."],
      ],
    },
  },
  {
    slug: "mis-finanzas",
    featured: true,
    label: { es: "Producto propio, lo uso a diario", en: "My own product, I use it daily" },
    name: "Mis Finanzas",
    year: "2026",
    kind: { es: "Finanzas personales y tarjeta de crédito", en: "Personal finance and credit card" },
    tagline: {
      es: "Ingresos, gastos, presupuestos y una tarjeta de crédito que separa lo que pagas tú de lo que es de otros, con ciclos de corte y pago calculados solos.",
      en: "Income, expenses, budgets and a credit card that separates what you pay from what belongs to others, with billing and payment cycles computed automatically.",
    },
    image: "/shots/finanzas-preview.jpg",
    gallery: ["/shots/finanzas-resumen.jpg", "/shots/finanzas-movimientos.jpg"],
    live: "https://mis-finanzas-mankx.vercel.app",
    repo: "https://github.com/MankX58/mis-finanzas",
    stack: ["React 18", "Vite", "Gráficos SVG propios", "Neon Auth", "Neon Postgres", "Vercel Functions", "jose (JWT)"],
    metrics: [
      { value: "5", label: { es: "secciones: resumen, movimientos, tarjeta, presupuesto, ajustes", en: "sections: summary, transactions, card, budget, settings" } },
      { value: "6", label: { es: "gráficos hechos a mano en SVG", en: "hand-made SVG charts" } },
      { value: "0", label: { es: "librerías de gráficos", en: "charting libraries" } },
      { value: "1", label: { es: "cuenta, sincronizada entre celular y PC", en: "account, synced across phone and laptop" } },
    ],
    problem: {
      es: "Mi tarjeta de crédito la uso también para compras de otras personas. El banco me cobra todo junto, así que nunca sabía cuánto de ese total era realmente mío, ni en qué ciclo caía cada compra o quién me debía qué.",
      en: "I also use my credit card for other people's purchases. The bank bills everything together, so I never knew how much of the total was actually mine, which cycle each purchase fell into or who owed me what.",
    },
    built: {
      es: [
        "Tarjeta con día de corte y de pago: cada compra cae sola en su ciclo y la app muestra «Pagas tú este ciclo», lo de otras personas y lo que cobra el banco, por separado.",
        "Compras marcadas como de otra persona: no suman a tu deuda, se agrupan por persona y se marcan como pagadas por ciclo.",
        "Resumen con ingresos y gastos de 6 meses, calendario de gasto, «tu semana tipo» y el pulso del ciclo hasta la fecha de pago.",
        "Movimientos agrupados por día con búsqueda, filtros por tipo, mes y categoría, y deshacer al borrar.",
        "Presupuestos por categoría con proyección a fin de mes y límite diario.",
      ],
      en: [
        "A card with billing and payment days: each purchase lands in its cycle automatically and the app shows 'You pay this cycle', what belongs to others and what the bank charges, separately.",
        "Purchases marked as someone else's: they don't add to your debt, they're grouped by person and marked as paid per cycle.",
        "A summary with 6 months of income and expenses, a spending calendar, 'your typical week' and the cycle pulse up to the payment date.",
        "Transactions grouped by day with search, filters by type, month and category, and undo on delete.",
        "Per-category budgets with an end-of-month projection and a daily limit.",
      ],
    },
    decisions: {
      es: [
        ["Lo que pagas tú siempre es el número grande", "La regla del producto: lo ajeno se muestra aparte, nunca mezclado con tu deuda."],
        ["Gráficos propios en SVG, sin librería", "Cada gráfico es interactivo, sigue el tema de la app y tiene vista de tabla para quien prefiere leer los números."],
        ["Fechas de corte que no fallan", "Si el día de corte no existe en un mes corto, se usa el último día; un script revisa la lógica de ciclos con casos límite."],
        ["De localStorage a la nube sin perder nada", "La primera versión vivía en el navegador. Ahora inicias sesión con Neon Auth y una función de Vercel verifica el JWT contra el JWKS antes de leer o guardar tus datos en Postgres."],
      ],
      en: [
        ["What you pay is always the big number", "The product rule: other people's spending is shown apart, never mixed into your debt."],
        ["Hand-made SVG charts, no library", "Every chart is interactive, follows the app's theme and has a table view for people who prefer reading numbers."],
        ["Billing dates that don't break", "If the billing day doesn't exist in a short month, the last day is used; a script checks the cycle logic against edge cases."],
        ["From localStorage to the cloud without losing anything", "The first version lived in the browser. Now you sign in with Neon Auth and a Vercel function verifies the JWT against the JWKS before reading or saving your data in Postgres."],
      ],
    },
  },
  {
    slug: "chatbot-ia",
    label: { es: "Reto académico, trabajo en equipo", en: "Academic challenge, team project" },
    name: "Chatbot IA",
    year: "2026",
    kind: { es: "IA, reto académico Universidad de Medellín", en: "AI, Universidad de Medellín challenge" },
    tagline: {
      es: "Soporte tecnológico para la universidad: responde con IA, mide qué tan seguro está y, si no lo está, escala a un agente humano con un ticket.",
      en: "IT support for the university: it answers with AI, measures how confident it is and, when it isn't, escalates to a human agent with a ticket.",
    },
    image: "/shots/chatbot.png",
    thumb: "/shots/chatbot-thumb.jpg",
    gallery: ["/shots/chatbot-chat.jpg", "/shots/chatbot-agente.jpg"],
    live: "https://chatbot-ia-blond.vercel.app",
    repo: "https://github.com/MankX58/Chatbot-IA",
    stack: ["React 19", "Vite", "Vercel Functions", "DeepSeek API", "PostgreSQL", "Auth0"],
    metrics: [
      { value: "3", label: { es: "roles: estudiante, agente, admin", en: "roles: student, agent, admin" } },
      { value: "60+", label: { es: "entradas en la base de conocimiento", en: "knowledge base entries" } },
      { value: "4", label: { es: "paneles: chat, tickets, agente, analítica", en: "panels: chat, tickets, agent, analytics" } },
      { value: "39", label: { es: "commits", en: "commits" } },
    ],
    problem: {
      es: "Las preguntas de soporte de la universidad (correo institucional, Canvas, WiFi, SIGAA, carné) se repiten todo el semestre y llegan por canales lentos. Un bot que responde cualquier cosa no sirve: inventa. Hacía falta uno que sepa cuándo no sabe.",
      en: "The university's support questions (institutional email, Canvas, WiFi, SIGAA, student ID) repeat all term long and arrive through slow channels. A bot that answers anything is useless: it makes things up. It needed one that knows when it doesn't know.",
    },
    built: {
      es: [
        "Chat con IA (DeepSeek) apoyado en una base de conocimiento de la UdeM: servicios, 27 pregrados con su código SNIES, posgrados y trámites, contrastada con fuentes oficiales.",
        "Puntaje de confianza: si la respuesta no se apoya en la base de conocimiento, el bot lo reconoce en vez de inventar.",
        "Escalamiento a soporte humano: crea un ticket con prioridad y el contexto de la conversación, y el estudiante puede seguir respondiendo ahí.",
        "Panel de agente para atender tickets y panel de analítica para administración.",
        "Aprendizaje continuo: las soluciones de tickets resueltos y los chats calificados con 4 o 5 estrellas vuelven a la base de conocimiento.",
      ],
      en: [
        "AI chat (DeepSeek) grounded in a UdeM knowledge base: services, 27 undergraduate programs with their SNIES code, graduate programs and procedures, checked against official sources.",
        "Confidence score: if an answer isn't backed by the knowledge base, the bot says so instead of making it up.",
        "Escalation to human support: it opens a ticket with priority and the conversation's context, and the student can keep replying there.",
        "Agent panel to handle tickets and an analytics panel for admins.",
        "Continuous learning: solutions from resolved tickets and chats rated 4 or 5 stars flow back into the knowledge base.",
      ],
    },
    decisions: {
      es: [
        ["La llave de la IA vive en una función serverless", "El navegador habla con /api/chat en Vercel; solo esa función conoce la llave de DeepSeek."],
        ["Confianza calculada, no supuesta", "Normalizo y tokenizo la pregunta, quito palabras vacías y la comparo con el problema, el tema y la solución de cada entrada (55 / 20 / 25 %)."],
        ["Roles desde Auth0", "Lo que ve cada usuario depende de un claim de roles de Auth0, con listas de correos por entorno como respaldo para pruebas."],
        ["Una bitácora de decisiones en el repo", "AI_LOG.md registra cada cambio importante, por qué se hizo y cómo se validó (build y lint)."],
      ],
      en: [
        ["The AI key lives in a serverless function", "The browser talks to /api/chat on Vercel; only that function knows the DeepSeek key."],
        ["Confidence computed, not assumed", "I normalize and tokenize the question, drop stopwords and compare it against each entry's problem, topic and solution (55 / 20 / 25%)."],
        ["Roles from Auth0", "What each user sees depends on an Auth0 roles claim, with per-environment email lists as a fallback for testing."],
        ["A decision log in the repo", "AI_LOG.md records each major change, why it was made and how it was validated (build and lint)."],
      ],
    },
  },
  {
    slug: "permanece",
    label: { es: "Proyecto Universidad de Medellín, con demo en vivo", en: "Universidad de Medellín project, live demo" },
    name: "Permanece+",
    year: "2026",
    kind: { es: "Full-stack, proyecto Universidad de Medellín", en: "Full-stack, Universidad de Medellín project" },
    tagline: {
      es: "Asesorías académicas entre estudiantes, mentores y docentes: solicitar, agendar, registrar asistencia y medir si de verdad ayudan a no desertar.",
      en: "Academic tutoring between students, mentors and teachers: request, schedule, take attendance and measure whether it actually helps students stay.",
    },
    image: "/shots/permanece.jpg",
    thumb: "/shots/permanece-thumb.jpg",
    gallery: ["/shots/permanece-panel.jpg", "/shots/permanece-banco.jpg", "/shots/permanece-solicitudes.jpg"],
    live: "https://permanece.vercel.app",
    repo: "https://github.com/MankX58/permanece-",
    stack: ["React 19", "Vite", "Express 5", "PostgreSQL (Neon)", "Auth0", "Tailwind CSS 4", "ExcelJS", "Vercel"],
    metrics: [
      { value: "5", label: { es: "roles: estudiante a administrador", en: "roles: student to admin" } },
      { value: "8", label: { es: "secciones", en: "sections" } },
      { value: "1", label: { es: "API REST propia con Express 5", en: "custom REST API with Express 5" } },
      { value: "31", label: { es: "commits", en: "commits" } },
    ],
    problem: {
      es: "En la universidad las asesorías existen, pero se coordinan por chats sueltos: el estudiante no sabe cuáles hay para su programa, el mentor no lleva registro y la coordinación no puede saber si las asesorías mejoran el promedio o reducen el riesgo de deserción.",
      en: "Tutoring exists at the university, but it's coordinated through scattered chats: students don't know what's available for their program, mentors keep no records and coordinators can't tell whether tutoring improves grades or reduces dropout risk.",
    },
    built: {
      es: [
        "Banco de asesorías filtrado por el programa del estudiante, con cupos e inscripción.",
        "Solicitud de asesoría cuando no hay una disponible; el mentor la acepta o propone otro horario y el estudiante confirma.",
        "Registro de asistencia y resumen de lo trabajado al terminar, y valoración de la sesión por parte del estudiante.",
        "Panel de coordinación con la demanda por materia y el impacto: promedio y riesgo de deserción de quienes recibieron asesorías frente a quienes no, exportable a Excel.",
        "Calendario, notificaciones, centro de ayuda y política de privacidad con consentimiento.",
      ],
      en: [
        "Tutoring catalog filtered by the student's program, with seats and sign-up.",
        "Session requests when nothing is available; the mentor accepts or proposes another time and the student confirms.",
        "Attendance and a summary of what was covered at the end, plus a session rating from the student.",
        "Coordinator dashboard with demand per course and impact: GPA and dropout risk of tutored vs. non-tutored students, exportable to Excel.",
        "Calendar, notifications, help center and a privacy policy with consent.",
      ],
    },
    decisions: {
      es: [
        ["La API valida cada token", "Express verifica el JWT de Auth0 en cada petición y aplica el rol desde la base de datos, no desde el cliente."],
        ["Un solo servidor para local y producción", "La función de Vercel reutiliza la misma app de Express, así lo que pruebo en local es lo que se publica."],
        ["Impacto con cuidado", "Si un grupo tiene menos de 3 personas, el panel no muestra cifras, para no señalar a nadie."],
      ],
      en: [
        ["The API validates every token", "Express verifies the Auth0 JWT on every request and applies the role from the database, not from the client."],
        ["One server for local and production", "The Vercel function reuses the same Express app, so what I test locally is what ships."],
        ["Careful with impact data", "If a group has fewer than 3 people, the dashboard shows no figures, so nobody is singled out."],
      ],
    },
  },
  {
    slug: "dilo-con-hechos",
    featured: true,
    label: { es: "Reto Expl-AI-n 2026 × Universidad de Medellín", en: "Expl-AI-n 2026 challenge × Universidad de Medellín" },
    name: "Dilo con Hechos",
    year: "2026",
    kind: { es: "IA aplicada a la empleabilidad", en: "AI applied to employability" },
    tagline: {
      es: "Un tutor con IA que enseña a jóvenes de Antioquia a convertir su experiencia en logros para la hoja de vida y a defenderlos en una entrevista. Si la IA se cae, la app sigue funcionando.",
      en: "An AI tutor that teaches young people in Antioquia to turn their experience into résumé achievements and defend them in an interview. If the AI goes down, the app keeps working.",
    },
    image: "/shots/dilo.png",
    thumb: "/shots/dilo-thumb.jpg",
    gallery: ["/shots/dilo-diagnostico.jpg", "/shots/dilo-experiencia.jpg", "/shots/dilo-entrevista.jpg"],
    live: "https://dilo-con-hechos.vercel.app",
    repo: "https://github.com/MankX58/Dilo-Con-Hechos",
    stack: ["React 18", "TypeScript", "Vite", "Google Gemini API", "Vercel Functions", "Zod", "Vitest", "Service Worker"],
    metrics: [
      { value: "5", label: { es: "etapas: diagnóstico a resultado", en: "stages: diagnosis to result" } },
      { value: "24", label: { es: "vacantes de práctica en Antioquia", en: "practice job posts in Antioquia" } },
      { value: "31", label: { es: "pruebas con Vitest", en: "Vitest tests" } },
      { value: "0", label: { es: "claves de IA en el navegador", en: "AI keys in the browser" } },
    ],
    problem: {
      es: "Muchas personas en Antioquia tienen experiencia real (la tienda, la finca, el cuidado de alguien, el barrio) pero en la hoja de vida escriben «atendía clientes» y en la entrevista no saben contarlo. El reto Antioquia sin brechas pedía una herramienta con IA que enseñara una competencia concreta y midiera si la persona mejoró.",
      en: "Many people in Antioquia have real experience (the family shop, the farm, caring for someone, the neighborhood), but on their résumé they write 'served customers' and in interviews they can't tell the story. The Antioquia sin brechas challenge asked for an AI tool that teaches one concrete skill and measures whether the person improved.",
    },
    built: {
      es: [
        "Recorrido completo: diagnóstico (línea base), taller de logros, entrevista con método STAR, prueba final sin ayuda y resultado con el antes y el después.",
        "El tutor nunca escribe el logro por la persona: le hace preguntas sobre su propio texto para sacar cifras, lugar y resultado, y le da retroalimentación.",
        "Entrevista con una pregunta construida sobre el logro que la persona acaba de escribir, con la respuesta partida en S / T / A / R.",
        "Accesibilidad: letra grande, alto contraste, escuchar al tutor y dictar por voz. Funciona sin internet después de la primera visita.",
        "24 vacantes de práctica en 9 sectores y 16 municipios, y al final rutas reales de empleo (SPE, APE del SENA, Comfama, Comfenalco).",
      ],
      en: [
        "A full journey: diagnosis (baseline), achievements workshop, STAR interview, an unassisted final test and a before/after result.",
        "The tutor never writes the achievement for the person: it asks questions about their own text to draw out numbers, place and outcome, and gives feedback.",
        "Interview with a question built on the achievement the person just wrote, with the answer split into S / T / A / R.",
        "Accessibility: large text, high contrast, listen to the tutor and dictate by voice. Works offline after the first visit.",
        "24 practice job posts across 9 sectors and 16 towns, plus real job-search channels at the end (SPE, SENA's APE, Comfama, Comfenalco).",
      ],
    },
    decisions: {
      es: [
        ["La IA es una mejora, no una dependencia", "Si no hay clave, se acaba la cuota o Gemini falla, un revisor por criterios local evalúa igual y la cabecera lo dice. La app nunca se queda muda."],
        ["Las claves solo viven en el servidor", "El navegador no envía prompts: manda el nombre de una tarea fija y los textos, validados con Zod y con tope de largo."],
        ["Exprimir la cuota gratuita", "La función rota varias cuentas y modelos; cuando una responde 429 la pausa y pasa a la siguiente. Cada respuesta trae lo que el tutor dirá después, así una persona usa solo 5 solicitudes."],
        ["Medir, no suponer", "La prueba final usa un caso nuevo, sin tutor ni medidor, y se evalúa con criterios fijos: así el resultado muestra aprendizaje real."],
      ],
      en: [
        ["AI is an upgrade, not a dependency", "With no key, no quota left or a Gemini failure, a local rubric-based reviewer still grades and the header says so. The app never goes silent."],
        ["Keys live only on the server", "The browser sends no prompts: just the name of a fixed task and the texts, validated with Zod and length-capped."],
        ["Squeezing the free tier", "The function rotates several accounts and models; when one returns 429 it pauses it and moves on. Each response also carries what the tutor will say next, so one person uses only 5 requests."],
        ["Measure, don't assume", "The final test uses a new case, with no tutor or meter, graded by fixed criteria: the result shows real learning."],
      ],
    },
  },
];

// Cada habilidad apunta a los proyectos donde se puede comprobar.
export const skills = [
  { group: { es: "Front-end", en: "Front-end" }, items: [
    ["React", ["esman-parfum", "mis-finanzas", "dilo-con-hechos", "blissens", "permanece", "mi-semestre", "chatbot-ia"]],
    ["Next.js (App Router, Server Actions)", ["esman-parfum", "mi-semestre"]],
    ["TypeScript", ["esman-parfum", "dilo-con-hechos", "blissens", "mi-semestre"]],
    ["Tailwind CSS", ["esman-parfum", "blissens", "permanece", "mi-semestre"]],
    ["Accesibilidad / a11y", ["esman-parfum", "dilo-con-hechos"]],
    ["SEO técnico", ["esman-parfum"]],
  ] },
  { group: { es: "Back-end y datos", en: "Back-end & data" }, items: [
    ["Node.js / Express", ["permanece", "chatbot-ia"]],
    ["Python / FastAPI", ["blissens"]],
    ["PostgreSQL (Neon)", ["esman-parfum", "mis-finanzas", "permanece", "mi-semestre", "chatbot-ia"]],
    ["Drizzle ORM / SQL", ["mi-semestre"]],
    ["Auth0 / Better Auth / OAuth", ["esman-parfum", "mis-finanzas", "blissens", "permanece", "mi-semestre", "chatbot-ia"]],
    ["Pagos (Wompi)", ["esman-parfum"]],
    ["APIs de IA (Gemini, DeepSeek) y REST", ["dilo-con-hechos", "chatbot-ia"]],
    ["ETL y datos desde Excel (pandas)", ["blissens", "esman-parfum"]],
  ] },
  { group: { es: "Fundamentos", en: "Fundamentals" }, items: [
    ["Python", ["blissens"]],
    ["Pruebas automatizadas (Vitest, pytest)", ["dilo-con-hechos", "blissens", "esman-parfum"]],
  ] },
];

export const timeline = [
  {
    when: "2026",
    title: { es: "Desarrollador full-stack freelance", en: "Freelance full-stack developer" },
    org: { es: "Ésman Parfum, e-commerce de perfumes, desde octubre de 2026", en: "Ésman Parfum, perfume e-commerce, since October 2026" },
    body: {
      es: "Diseñé, construí y mantengo en producción la tienda en línea con pagos y el panel de administración que reemplazó el Excel de contabilidad del negocio.",
      en: "I designed, built and maintain in production the online store with payments and the admin dashboard that replaced the business's accounting spreadsheet.",
    },
    link: "/proyectos/esman-parfum",
  },
  {
    when: "2026",
    title: { es: "Retos con IA: ESTUD-IA y Expl-AI-n", en: "AI challenges: ESTUD-IA and Expl-AI-n" },
    org: { es: "Medellín y Universidad de Medellín, noviembre de 2026", en: "Medellín and Universidad de Medellín, November 2026" },
    body: {
      es: "Dos soluciones en un mismo mes: Blissens, un panel para que una clínica odontológica recupere pacientes, y Dilo con Hechos, un tutor con IA de empleabilidad para jóvenes de Antioquia.",
      en: "Two solutions in the same month: Blissens, a dashboard that helps a dental clinic win back patients, and Dilo con Hechos, an AI employability tutor for young people in Antioquia.",
    },
    link: "/proyectos/dilo-con-hechos",
  },
  {
    when: { es: "2026 - hoy", en: "2026 - now" },
    title: { es: "Monitor de programación (voluntario)", en: "Programming tutor (volunteer)" },
    org: { es: "Universidad de Medellín, desde febrero de 2026", en: "Universidad de Medellín, since February 2026" },
    body: {
      es: "Acompaño grupos de 3 a 10 estudiantes que están aprendiendo a programar en Python. Aquí tengo libertad para diseñar: preparo algunos talleres yo mismo, como uno de condicionales y otro de programación orientada a objetos en notebooks, con una versión para el estudiante y otra con las soluciones.",
      en: "I support groups of 3 to 10 students learning to program in Python. Here I have room to design: I prepare some workshops myself, such as one on conditionals and one on object-oriented programming in notebooks, with a student version and a solutions version.",
    },
    highlight: true,
  },
  {
    when: "2025",
    title: { es: "Monitor de programación (voluntario)", en: "Programming section leader (volunteer)" },
    org: { es: "Code in Place, Stanford University × Universidad de los Andes, oct-nov 2025", en: "Code in Place, Stanford University × Universidad de los Andes, Oct-Nov 2025" },
    body: {
      es: "Guié a un grupo de estudiantes aprendiendo Python con el currículo de Stanford, en la edición que certifica la Universidad de los Andes: sesiones semanales sobre condicionales, ciclos, funciones y estructuras de datos, revisión de código y caza de errores de lógica, adaptando cada explicación al nivel de la persona.",
      en: "Led a group of students learning Python on Stanford's curriculum, in the edition certified by Universidad de los Andes: weekly sessions on conditionals, loops, functions and data structures, code review and logic-bug hunting, adapting each explanation to the person's level.",
    },
    highlight: true,
    link: "https://wallet.xertify.co/certificates/CB45FD38A004?v=183ac637-3856-4528-b8d1-204da9913d21",
  },
  {
    when: "2025",
    title: { es: "Asesor comercial / auxiliar operativo", en: "Sales associate / operations assistant" },
    org: { es: "Baby Fresh, Medellín", en: "Baby Fresh, Medellín" },
    body: {
      es: "Facturación y punto de venta en alta rotación. Me dejó algo que uso al programar: ver el software desde el lado de quien lo usa con prisa y con una fila esperando.",
      en: "Billing and point of sale in a high-traffic store. It taught me something I use when coding: seeing software from the side of someone using it in a hurry, with a line waiting.",
    },
  },
  {
    when: { es: "2024 - hoy", en: "2024 - now" },
    title: { es: "Ingeniería de Sistemas", en: "B.Sc. Systems Engineering" },
    org: { es: "Universidad de Medellín, en curso", en: "Universidad de Medellín, in progress" },
    body: {
      es: "Algoritmos, estructuras de datos, bases de datos y desarrollo de software.",
      en: "Algorithms, data structures, databases and software development.",
    },
  },
  {
    when: "2021",
    title: { es: "Primera línea de código", en: "First line of code" },
    org: { es: "Autodidacta", en: "Self-taught" },
    body: {
      es: "Empecé con HTML, CSS y JavaScript construyendo páginas para mí. No he parado.",
      en: "Started with HTML, CSS and JavaScript building pages for myself. Haven't stopped since.",
    },
  },
];

export const certs = [
  { name: "Code in Place, Enseñanza y Mentoría de Programación con Python (mentor, 24 h)", by: "Stanford × Universidad de los Andes", year: "2025", url: "https://wallet.xertify.co/certificates/CB45FD38A004?v=183ac637-3856-4528-b8d1-204da9913d21" },
  { name: "React.js Avanzado", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/curso/11223-react-avanzado/diploma/detalle/" },
  { name: "React.js: Navegación con React Router", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/curso/3468-react-router/diploma/detalle/" },
  { name: "React Testing Library", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/curso/11224-react-testing-library/diploma/detalle/" },
  { name: "AWS Well-Architected Foundations", by: "AWS Training & Certification", year: "2026" },
  { name: "Upper Intermediate English B2 (ruta completa)", by: "Platzi English Academy", year: "2026", url: "https://platzi.com/p/manuelguvi500/ruta/12051-intermediate-core2/diploma/detalle/" },
  { name: "Python Orientado a Objetos", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/" },
  { name: "Programación con JavaScript", by: "Meta, Coursera", year: "2024", url: "https://coursera.org/verify/OJ0115L9DI50" },
  { name: "Introducción al desarrollo web: HTML y CSS (1 y 2)", by: "Google", year: "2024" },
  { name: "Curso Práctico de JavaScript y Tailwind CSS", by: "Platzi", year: "2024", url: "https://platzi.com/p/manuelguvi500/" },
  { name: "Programación Básica", by: "Platzi × APPS.CO (MinTIC)", year: "2023" },
  { name: "Gestión de datos en Excel con SQL básico (90 h)", by: "Cencala", year: "2023" },
  { name: "Comunicación Asertiva", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/curso/12062-comunicacion-asertiva/diploma/detalle/" },
  { name: "Liderazgo Empresarial", by: "Platzi", year: "2026", url: "https://platzi.com/p/manuelguvi500/curso/1446-liderazgo-empresarial/diploma/detalle/" },
  { name: "Developing Interpersonal Skills", by: "IBM, Coursera", year: "2024", url: "https://coursera.org/verify/8T2B6MTJJMRP" },
  { name: "Habilidades blandas y comunicativas", by: "SENA" },
];

export const principles = [
  {
    title: { es: "Escribo antes de construir", en: "I write before I build" },
    body: {
      es: "Mis proyectos llevan PRODUCT.md y DESIGN.md: quién lo usa, qué problema resuelve y qué reglas visuales sigue. Así las decisiones no se toman dos veces.",
      en: "My projects ship with PRODUCT.md and DESIGN.md: who uses it, what problem it solves and which visual rules it follows. That way decisions don't get made twice.",
    },
  },
  {
    title: { es: "Despliego temprano", en: "I deploy early" },
    body: {
      es: "Casi todo lo que ves aquí tiene una URL pública y el resto tiene el código abierto. Un proyecto que solo corre en mi computador todavía no existe.",
      en: "Almost everything here has a public URL and the rest has open code. A project that only runs on my laptop doesn't exist yet.",
    },
  },
  {
    title: { es: "Accesible por defecto", en: "Accessible by default" },
    body: {
      es: "Contraste 4.5:1, foco visible y navegación por teclado no son extras. Esta misma página respeta tu preferencia de movimiento reducido.",
      en: "4.5:1 contrast, visible focus and keyboard navigation aren't extras. This very page respects your reduced-motion preference.",
    },
  },
];
