/*
  Kiosco Digital Interactivo - CTP Escazú
  Etapa 2: JavaScript estructurado con funciones dinámicas:
  1) Carga de pantallas separadas.
  2) Tarjetas dinámicas de especialidades + búsqueda/filtro.
  3) Detalle dinámico y modal accesible.
  4) Galería/filtro de proyectos.
  5) Test vocacional.
  6) Formulario con validación.
*/

const specialties = [
  {
    id: "moviles",
    name: "Desarrollo de Aplicaciones Móviles",
    initials: "DA",
    category: "Tecnología",
    gradient: "gradient-2",
    mode: "Diurna",
    description:
      "La especialidad de Desarrollo de Aplicaciones Móviles está enfocada en la creación y desarrollo de aplicaciones para dispositivos móviles y sitios web, utilizando herramientas y lenguajes de programación modernos.",
    profile:
      "Para estudiantes que quieren crear apps útiles, prototipos, interfaces y soluciones enfocadas en usuarios reales.",
    skills: [
      "Apps Nativas",
      "Soporte Tecnico",
      "Bases de Datos",
      "Redes",
      "Apps Web",
      "Prototipos",
      "Lógica",
      "Solución de problemas",
    ],
  },

  {
    id: "contabilidad",
    name: "Contabilidad",
    initials: "CO",
    category: "Finanzas",
    gradient: "gradient-4",
    mode: "Diurna y nocturna",
    description:
      "La contabilidad es una técnica que se ocupa de registrar, clasificar y resumir las operaciones mercantiles de un negocio con el fin de interpretar sus resultados. Además, permite conocer la situación económica y financiera de una empresa.",
    profile:
      "Está dirigido a jóvenes interesados en el área financiera y administrativa, con capacidad para el análisis, el orden y la precisión. Personas responsables, organizadas, con interés en aprender sobre leyes, números y gestión empresarial.",
    skills: ["Finanzas", "Presupuestos", "Registros", "Análisis", "Orden"],
  },
  {
    id: "logistica",
    name: "Administración, Logística y Distribución",
    initials: "AL",
    category: "Administración",
    gradient: "gradient-5",
    mode: "Diurna y nocturna",
    description:
      "La especialidad de Administración, Logística y Producción está dirigida a estudiantes interesados en la ingeniería industrial, la organización y el funcionamiento de las empresas.",
    profile:
      "Para estudiantes que disfrutan planificar, coordinar equipos, ordenar procesos y mejorar el funcionamiento de una empresa.",
    skills: [
      "Inventarios",
      "Distribución",
      "Procesos",
      "Importaciones",
      "Compras",
    ],
  },
  {
    id: "salud",
    name: "Salud Ocupacional",
    initials: "SO",
    category: "Seguridad",
    gradient: "gradient-6",
    mode: "Diurna y nocturna",
    description:
      "La especialidad de Salud Ocupacional está orientada a estudiantes interesados en la prevención de riesgos laborales y la promoción de una cultura de seguridad en los espacios de trabajo. Se enfoca en el bienestar de las personas y en la creación de ambientes laborales seguros y saludables.",
    profile:
      "Ideal para estudiantes cuidadosos, responsables y observadores que desean mejorar ambientes de trabajo.",
    skills: ["Prevención", "Seguridad", "Riesgos", "Bienestar", "Protocolos"],
  },
  {
    id: "servicio",
    name: "Ejecutivo Comercial y Servicio al Cliente",
    initials: "EC",
    category: "Administración",
    gradient: "gradient-1",
    mode: "Diurna y nocturna",
    description:
      "La especialidad de Ejecutivo Comercial y Atención al Cliente está orientada a estudiantes interesados en el área de ventas, servicio al cliente y relaciones comerciales. Se enfoca en la gestión de ventas, la atención y fidelización de clientes.",
    profile:
      "Para estudiantes comunicativos, empáticos y seguros que disfrutan tratar con personas.",
    skills: ["Ventas", "Comunicación", "Clientes", "Negociación", "Empatía"],
  },
];



const projects = [
  {
    number: "01",
    title: "Sitio web del colegio",
    category: "Desarrollo",
    text: "En el año 2025 los pasantes de la especialidad de Desarrollo de Apps hicieron una pasantia en donde trabajaron la pagina web de la institución usando la herramienta de WordPress.",
  },
  {
    number: "02",
    title: "Automatización de app",
    category: "Desarrollo",
    text: "Se creo una aplicación automatizada para ayudar a un taller mecanico llamado 'K-LY y Pipo', la aplicación trata sobre agendar citas automaticamente, a día de hoy se sigue utilizando.",
  },
  {
    number: "03",
    title: "Día del Ejecutivo",
    category: "Ejecutivo",
    text: "Se hacen almuerzos, giras a empresas en donde se practica etiqueta, protocolo y charlas sobre el servicio al cliente. Crean eventos de inaguración para los nuevos ingresados a la institución.",
  },
  {
    number: "04",
    title: "Proyectos de Emprendimiento y ExpoTécnica",
    category: "Ejecutivo",
    text: "Ideas de negocio con público meta, costos, servicio y estrategia de promoción. Dicho proyecto se presenta en la ExpoTécnica, donde jueces califican el trabajo escrito y la presentación del servicio o producto.",
  },
  {
    number: "05",
    title: "Día de Salud Ocupacional",
    category: "Salud",
    text: "Día de Salud Ocupacional es una fecha especial para conmemorar la importancia de la Salud Ocupacional, se hacen actividades y se pone en practica el aprendizaje aprendido, tambien se realizan actividades de las medidas de prevencion de la institución.",
  },
  {
    number: "06",
    title: "Actividades de protocolos",
    category: "Salud",
    text: "Identificación de riesgos, protocolos de primeros auxilios con maniquíes y simulacros en situaciones de emergencia. Estas actividades permiten preparar a los estudiantes para actuar de manera eficiente y segura ante accidentes o desastres. ",
  },
  {
    number: "07",
    title: "Giras Didacticas",
    category: "Contabilidad",
    text: "Las giras didácticas de contabilidad ayudan a los estudiantes a comprender de manera práctica cómo se aplican los procesos contables en empresas e instituciones, fortaleciendo el aprendizaje obtenido en clase.",
  },
  {
    number: "08",
    title: "Dia del Contador",
    category: "Contabilidad",
    text: "El Día del Contador es una fecha especial dedicada a reconocer la labor e importancia de los profesionales en contabilidad, quienes contribuyen al control financiero, la organización y el crecimiento de empresas e instituciones.",
  },
  {
    number: "09",
    title: "Simulación de procesos de importación y exportación.",
    category: "Admin",
    text: "La simulación de procesos de importación y exportación permite aprender sobre trámites, documentación y control de mercancías en el comercio internacional.",
  },
  {
    number: "10",
    title: "Elaboración de presupuestos y procesos de compra.",
    category: "Admin",
    text: "La elaboración de presupuestos y procesos de compra permite planificar gastos, controlar recursos y organizar adquisiciones de manera eficiente.",
  },
];

const questions = [
  {
    question: "1. ¿Qué actividad te llama más la atención?",
    options: [
      { text: "Crear páginas web", area: "Desarrollo Web" },
      { text: "Llevar cuentas", area: "Contabilidad" },
      { text: "Trabajar con números y datos", area: "Contabilidad" },
      {
        text: "Organizar procesos",
        area: "Administración, Logística y Distribución",
      },
    ],
  },
  {
    question: "2. ¿Qué proyecto escogerías?",
    options: [
      {
        text: "Una app para estudiantes",
        area: "Desarrollo de Aplicaciones Móviles",
      },
      { text: "Atender clientes", area: "Ejecutivo Comercial y Servicio al Cliente" },
      { text: "Un control de gastos", area: "Contabilidad" },
      { text: "Un plan de seguridad", area: "Salud Ocupacional" },
    ],
  },
  {
    question: "3. ¿Cómo te describís?",
    options: [
      { text: "Responsable", area: "Contabilidad" },
      { text: "Lógico/a", area: "Desarrollo Web" },
      { text: "Ordenado/a", area: "Administración, Logística y Distribución" },
      { text: "Cuidadoso/a", area: "Salud Ocupacional" },
    ],
  },
  {
    question: "4. ¿Qué ambiente te llama más?",
    options: [
      { text: "Computadoras y tecnología", area: "Desarrollo Web" },
      { text: "Oficina y finanzas", area: "Contabilidad" },
      { text: "Empresa y oficina", area: "Ejecutivo Comercial y Servicio al Cliente" },
      {
        text: "Negocios y atención al cliente",
        area: "Ejecutivo Comercial y Servicio al Cliente",
      },
    ],
  },
  {
    question: "5. ¿Qué habilidad querés mejorar?",
    options: [
      { text: "Programar", area: "Desarrollo de Aplicaciones Móviles" },
      { text: "La etiqueta y protocolo", area: "Ejecutivo Comercial y Servicio al Cliente" },
      { text: "Administrar dinero", area: "Contabilidad" },
      {
        text: "Coordinar actividades",
        area: "Administración, Logística y Distribución",
      },
    ],
  },
];

async function loadSections() {
  const containers = document.querySelectorAll("[data-section]");
  for (const container of containers) {
    const file = container.dataset.section;
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error(`No se pudo cargar ${file}`);
      container.innerHTML = await response.text();
    } catch (error) {
      container.innerHTML = `
        <section class="screen" aria-label="Error de carga">
          <div class="container">
            <div class="error-card p-4">
              <h2 class="h4 fw-bold">No se cargó ${file}</h2>
              <p>Revisá que exista la carpeta <strong>secciones</strong> y abrí el proyecto con Live Server o con <code>npx serve</code>.</p>
            </div>
          </div>
        </section>`;
      console.error(error);
    }
  }

  initApp();
}

function initApp() {
  renderSpecialties(specialties);
  setupSpecialtyFilters();
  setupDetail();
  renderProjects("todos");
  setupProjectFilters();
  setupVocationalTest();
  setupContactForm();
  setupActiveMenu();
}

function renderSpecialties(items) {
  const grid = document.getElementById("specialtiesGrid");
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `<div class="col"><div class="specialty-card p-4"><p class="mb-0">No se encontraron especialidades con ese filtro.</p></div></div>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
    <div class="col">
      <article class="card specialty-card p-4 h-100">
        <div class="icon-circle ${item.gradient}" aria-hidden="true">${item.initials}</div>
        <h3 class="h4 fw-bold">${item.name}</h3>
        <p>${item.description}</p>
        <div class="mb-2"><span class="chip">${item.category}</span><span class="chip">${item.mode}</span></div>
        <button class="btn btn-outline-dark mt-3" type="button" onclick="openSpecialty('${item.id}')">Ver detalle</button>
      </article>
    </div>
  `,
    )
    .join("");
}

function setupSpecialtyFilters() {
  const search = document.getElementById("searchSpecialty");
  const filter = document.getElementById("filterSpecialty");
  if (!search || !filter) return;

  function applyFilters() {
    const term = search.value.trim().toLowerCase();
    const category = filter.value;
    const filtered = specialties.filter((item) => {
      const matchesText =
        `${item.name} ${item.description} ${item.skills.join(" ")}`
          .toLowerCase()
          .includes(term);
      const matchesCategory =
        category === "todas" || item.category === category;
      return matchesText && matchesCategory;
    });
    renderSpecialties(filtered);
  }

  search.addEventListener("input", applyFilters);
  filter.addEventListener("change", applyFilters);
}

function setupDetail() {
  const select = document.getElementById("detailSelect");
  if (!select) return;
  select.innerHTML = specialties
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");
  select.addEventListener("change", () => renderDetail(select.value));
  renderDetail(specialties[0].id);
}

function renderDetail(id) {
  const panel = document.getElementById("detailPanel");
  const item = specialties.find((s) => s.id === id) || specialties[0];
  if (!panel) return;
  panel.innerHTML = `
    <div class="d-flex flex-column flex-md-row gap-3 align-items-md-center mb-4">
      <div class="icon-circle ${item.gradient}" aria-hidden="true">${item.initials}</div>
      <div>
        <span class="section-badge dark mb-2">${item.category} · ${item.mode}</span>
        <h3 class="h2 fw-black mb-0">${item.name}</h3>
      </div>
    </div>
    <div class="row g-4">
      <div class="col-md-6"><h4 class="h5 fw-bold">Información general</h4><p>${item.description}</p></div>
      <div class="col-md-6"><h4 class="h5 fw-bold">Perfil recomendado</h4><p>${item.profile}</p></div>
    </div>
    <h4 class="h5 fw-bold mt-3">Habilidades relacionadas</h4>
    <div>${item.skills.map((skill) => `<span class="chip">${skill}</span>`).join("")}</div>
  `;
}

window.openSpecialty = function (id) {
  const select = document.getElementById("detailSelect");
  if (select) select.value = id;
  renderDetail(id);
  location.hash = "detalle";
};

function renderProjects(category) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  const items =
    category === "todos"
      ? projects
      : projects.filter((project) => project.category === category);
  grid.innerHTML = items
    .map(
      (project) => `
    <div class="col-md-6 col-lg-4">
      <article class="card specialty-card project-card p-4 h-100">
        <span class="project-number">${project.number}</span>
        <h3 class="h5 fw-bold mt-3">${project.title}</h3>
        <p>${project.text}</p>
        <span class="chip">${project.category}</span>
      </article>
    </div>
  `,
    )
    .join("");
}

function setupProjectFilters() {
  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-project-filter]")
        .forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.projectFilter);
    });
  });
}

function setupVocationalTest() {
  const startMatchBtn = document.getElementById("startMatchBtn");
  const restartMatchBtn = document.getElementById("restartMatchBtn");
  const matchContent = document.getElementById("matchContent");
  const matchProgressBar = document.getElementById("matchProgressBar");
  if (!startMatchBtn || !restartMatchBtn || !matchContent || !matchProgressBar)
    return;

  let currentQuestion = 0;
  let answers = [];
  let scores = {};

  function updateProgress() {
    const progress = (currentQuestion / questions.length) * 100;
    matchProgressBar.style.width = `${progress}%`;
  }

  function startMatch() {
    currentQuestion = 0;
    answers = [];
    scores = {};
    restartMatchBtn.classList.remove("d-none");
    renderQuestion();
  }

  function renderQuestion() {
    const q = questions[currentQuestion];
    updateProgress();
    matchContent.innerHTML = `
      <div class="mb-3">
        <p class="fw-bold mb-2">Pregunta ${currentQuestion + 1} de ${questions.length}</p>
        <h3 class="h4 fw-bold">${q.question}</h3>
      </div>
      <div class="d-grid gap-3">
        ${q.options.map((opt, index) => `<button class="btn match-answer" type="button" data-answer-index="${index}">${opt.text}</button>`).join("")}
      </div>`;

    matchContent.querySelectorAll("[data-answer-index]").forEach((button) => {
      button.addEventListener("click", () =>
        selectAnswer(Number(button.dataset.answerIndex)),
      );
    });
  }

  function selectAnswer(index) {
    const q = questions[currentQuestion];
    const selected = q.options[index];
    answers.push({
      question: q.question,
      answer: selected.text,
      area: selected.area,
    });
    scores[selected.area] = (scores[selected.area] || 0) + 1;
    currentQuestion++;
    currentQuestion < questions.length ? renderQuestion() : showResult();
  }

  function showResult() {
    matchProgressBar.style.width = "100%";
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const bestArea = sorted[0]?.[0] || "Sin resultado";
    const alternatives = sorted.slice(1, 3).map((item) => item[0]);
    matchContent.innerHTML = `
      <div class="text-center">
        <span class="section-badge dark mb-3">Resultado del test</span>
        <h3 class="h2 fw-bold mb-3">Tu especialidad recomendada es:</h3>
        <p class="display-6 fw-black mb-3">${bestArea}</p>
        <p class="mb-4">Este resultado se basa en tus respuestas. Revisá también el detalle de cada especialidad antes de decidir.</p>
        <div class="mb-4"><p class="fw-bold mb-2">También podrías considerar:</p><div>${alternatives.map((area) => `<span class="chip">${area}</span>`).join("") || '<span class="chip">Seguí explorando</span>'}</div></div>
        <div class="text-start mt-4">
          <h4 class="h5 fw-bold mb-3">Tus respuestas:</h4>
          <div class="row g-3">${answers.map((item) => `<div class="col-12"><div class="answer-card p-3"><p class="mb-1 fw-bold">${item.question}</p><p class="mb-0">${item.answer}</p></div></div>`).join("")}</div>
        </div>
        <div class="d-flex flex-wrap justify-content-center gap-3 mt-4">
          <a href="#especialidades" class="btn btn-primary">Ver especialidades</a>
          <button class="btn btn-outline-dark" type="button" id="againBtn">Hacer test otra vez</button>
        </div>
      </div>`;
    document.getElementById("againBtn")?.addEventListener("click", startMatch);
  }

  startMatchBtn.addEventListener("click", startMatch);
  restartMatchBtn.addEventListener("click", startMatch);
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 3 || !validEmail || message.length < 10) {
      status.className = "mt-3 mb-0 text-danger-soft fw-bold";
      status.textContent =
        "Revisá los campos: nombre mínimo 3 letras, correo válido y mensaje mínimo 10 caracteres.";
      return;
    }

    status.className = "mt-3 mb-0 text-success-soft fw-bold";
    status.textContent =
      "Consulta validada correctamente. En un proyecto real, aquí se enviaría el mensaje.";
    form.reset();
  });
}

function setupActiveMenu() {
  const links = document.querySelectorAll(".nav-link");
  const sections = [
    "inicio",
    "especialidades",
    "detalle",
    "proyectos",
    "test",
    "contacto",
  ]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) =>
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 },
  );
  sections.forEach((section) => observer.observe(section));
}

loadSections();
