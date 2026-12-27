

(function(){
  "use strict";
  var EN = {
    skip:"Skip to content",
    nav_home:"Home", nav_dom:"Expertise", nav_about:"About", nav_exp:"Experience", nav_projects:"Projects", nav_contact:"Contact",
    hello:"Hi, I'm José Javier Pinales.",
    h1_a:"I build the backend", h1_b:"that carries the product.",
    lede:"REST APIs in ASP.NET Core, clean architecture, and tuned SQL Server for institutions that cannot afford to fail. My work starts where the screen ends: business rules, data, and integrations built to last for years.",
    cta_projects:"Explore projects", cta_cv:"Download CV", cta_cv_head:"Download CV", cta_contact:"Get in touch",
    status:"Interested in remote opportunities across Latin America",
    status_loc:"Dominican Republic · UTC−4",
    panel_title:"fig. 01 — interactive architecture: how I build",
    l1_tag:"Client", l3_tag:"Application", l4_tag:"Data", spec_focus:"Focus", spec_focus_v:"Enterprise .NET backend",
    spec_sector:"Sector", spec_sector_v:"Public-sector institutions",
    spec_loc:"Location", spec_loc_v:"Dominican Republic (UTC−4)",
    spec_lang:"Languages", spec_lang_v:"Spanish (native) · English (basic)",
    proj_kicker:"Selected work", proj_h_a:"Proof, not promises:", proj_h_b:"real projects.",
    proj_sub:"Open any project to see its full case study: what it is, the problem it solves, my role, its architecture, and where it honestly stands today.",
    case_open:"View case study", case_back:"Back to projects",
    jd_kicker:"Personal project · Case study", jd_badge:"On hold — desktop agent pending",
    jd_desc:"A remote-access platform built for developers: reach your machines from the browser, with device and session management approved by code. The API and the web app are implemented and tested locally; the project is on hold because the agent running on the target PC needs to be a desktop application.",
    jd_org:"End-to-end design and development · .NET 10 API + Angular web",
    figcap:"fig. — real screenshot of the JaviDesk home page.",
    figcap2:"fig. — real screenshot: SISMAP Educación home, Education Centers.",
    figcap2b:"fig. — real screenshot: education-center ranking and provincial map.",
    figcap6:"fig. — real screenshot: new ASFL registration and sign-in on SIGASFL.",
    visit_site:"Visit official site", visit_site2:"Visit official site",
    sigasfl_kind:"Digital government", limited3:"Limited details",
    sigasfl_desc:"System of the National Center for the Promotion of Non-Profit Associations (ASFL) for the national registry of non-profit associations: registration of new associations and tracking of applications in progress. Technical contribution to its development and maintenance, described at a general level.",
    sigasfl_org:"Technical contribution · Institutional system",
    tag_registry:"Institutional registry", tag_integration2:"System integration", tag_modern2:"Modernization",
    figcap3:"fig. — visual representation of the project, not a real screenshot.",
    figcap4:"fig. — visual representation of the project, not a real screenshot.",
    figcap5:"fig. — visual representation of the project, not a real screenshot.",
    case_problem:"Problem", case_role:"My role", case_arch:"Architecture",
    jd_problem:"General-purpose remote-access tools aren't built around a developer's workflow: terminal access, local ports, and fast sessions between their own machines.",
    jd_role:"End-to-end product design plus development of the API and frontend, with a module-based architecture and documented engineering standards in the repository.",
    jd_arch:".NET 10 API in layers (Application split into Dtos, Interfaces, and Services per module) and an Angular web app organized as core / shared / features / layouts, with standalone components and signals.",
    jd_done_h:"Implemented and tested locally",
    jd_d1:"Full authentication: sign-up, login, rotating refresh tokens, password recovery and change with JWT",
    jd_d2:"Device and session management with code-based approval / rejection",
    jd_d3:"Real-time communication between web and API via SignalR",
    jd_d4:"Migrations applied on SQL Server and automated tests passing",
    jd_d5:"Angular frontend integrated against the API (auth, dashboard, session, settings, history)",
    jd_todo_h:"Designed / in development — not implemented",
    jd_t1:"Desktop agent (WPF) for the target PC",
    jd_t2:"WebRTC remote video and in-browser connection",
    jd_t3:"Remote terminal",
    jd_t4:"Port forwarding to local services",
    jd_t5:"File transfer and shared clipboard",
    jd_api:"API repo", jd_web:"Web repo",
    limited:"Limited details", limited2:"Limited details",
    sismap_kind:"Digital government",
    sismap_desc:"Institutional platform for monitoring and evaluating education-sector bodies. My technical contribution has focused on the backend: modular architecture, REST APIs, document management, evaluation systems, and indicator processing.",
    sismap_org:"Technical contribution · .NET backend",
    tag_modular2:"Modular architecture", tag_docs2:"Document management",
    tag_sqlopt2:"SQL optimization",
    bc_kind:"Digital government",
    bc_desc:"Technical contribution to solutions aimed at modernizing and simplifying institutional processes: digitizing procedures and cutting manual steps through backend services and system integration.",
    bc_org:"Technical contribution · System integration",
    bc_mock_1:"Request", bc_mock_1s:"Digital procedure, no lines",
    bc_mock_2:"Validation", bc_mock_2s:"Backend services and integration",
    bc_mock_3:"Resolution", bc_mock_3s:"Fewer manual steps",
    tag_integration:"System integration", tag_modern:"Modernization",
    oss_kind:"Open source · GitHub", oss_kind2:"Open source · GitHub",
    sso_desc:"Centralized authentication service (SSO) built with .NET 8 and Clean Architecture: a single identity point for multiple applications, issuing and validating JWT tokens.",
    sso_org:"Personal project · .NET 8",
    sso_mock_app:"Another system", sso_mock_app_s:"integration",
    sso_mock_core:"A single identity point",
    api_desc:"Base API template in .NET 8 with Clean Architecture that I use as the starting point for new projects: separated layers, authentication, and Repository / Unit of Work patterns ready to grow by modules.",
    api_org:"Personal project · .NET 8",
    api_mock_ok:"Repository + Unit of Work ready",
    see_github:"View repository", see_github2:"View repository",
    proj_note:"// JaviDesk, SISMAP Educación, and SIGASFL show real screenshots; the rest are visual representations built into this page. Institutional projects are described at a general technical level only — no code or internal information.",
    about_kicker:"About me", about_h_a:"Behind the screen,", about_h_b:"engineering judgment.",
    about_lead:"Backend first: systems that stay maintainable, auditable, and ready to grow without rewrites.",
    about_p1:"I'm a software developer specialized in the .NET ecosystem, with experience building solutions for Dominican public-sector institutions. My work centers on the layer that carries the product: REST APIs, business rules, system-to-system integration, and optimized SQL Server databases.",
    about_p2:"I work with clean, modular architecture, SOLID principles, and patterns such as Repository and Unit of Work — because institutional code lives for years and passes through many hands. When a project requires it, I also build the Angular frontend, applying the same componentization and separation-of-concerns standards.",
    about_p3:"I'm currently pursuing a Software Engineering degree at UNICARIBE and keep deepening my backend architecture skills through public personal projects on GitHub.",
    sp1:"Enterprise applications", sp2:"Backend architecture", sp3:"REST API design and implementation",
    sp4:"System integration", sp5:"Database optimization", sp6:"Application modernization",
    sp7:"Public-sector solutions", sp8:"Full-stack development when the project requires it",
    phil_kicker:"My philosophy",
    phil_a:"“Built to hold up today", phil_b:"and be maintained tomorrow.”",
    phil_p:"I believe a good backend isn't measured only by working on deployment day, but by whether another developer can understand it, audit it, and grow it months later. That's why I build by modules, with clear responsibilities and business rules where they belong: in the code, not in the memory of whoever wrote it.",
    tech_kicker:"Specialties", tech_h:"The stack, strongest first.",
    tech_sub:"Backend, data, and architecture first; the rest joins when the project calls for it.",
    focus1:"Core strength", focus2:"Core strength", focus3:"Core strength",
    t_modular:"Modular architecture", tech_db:"Databases", t_qopt:"Query optimization",
    tech_eng:"Software engineering", t_ci:"Continuous integration", t_quality:"Software quality",
    tech_devops:"DevOps & tooling",
    meth_kicker:"Methodology", meth_h:"From business rule to deployment.",
    meth1_h:"Understand the problem",
    meth1_p:"What process exists, who uses it, and which rule must never break.",
    meth2_h:"Design the architecture",
    meth2_p:"Clear layers, modules, and API contracts from the start.",
    meth3_h:"Build by modules",
    meth3_p:"DTOs, interfaces, and services separated by module, following SOLID.",
    meth4_h:"Test and optimize",
    meth4_p:"Automated tests and measured SQL queries before calling it done.",
    exp_kicker:"Experience", exp_h:"A career in the public sector.",
    exp_sub:"Backend development for Dominican public-sector institutions.",
    job1_when:"April 2025 — Present", job1_role:"Software Developer",
    job1_org:"Ministry of Public Administration (MAP) · Dominican Republic",
    job1_desc:"Development and maintenance of institutional solutions for the management and evaluation of public bodies. Backend work with .NET and SQL Server: REST APIs, modular architecture, indicator processing, and query optimization, alongside administrative process modernization.",
    tag_modular:"Modular architecture",
    job2_when:"September 2022 — May 2025", job2_role:"Software Developer",
    job2_org:"Ministry of Economy, Planning and Development (MEPyD) · Dominican Republic",
    job2_desc:"Development of enterprise applications and system integrations for institutional management, with an emphasis on .NET backend, API design, SQL Server database modeling and optimization, and reporting with SQL Server Reporting Services.",
    edu_kicker:"Education", edu_h:"Education",
    edu1_state:"In progress · Expected graduation: July 2027", edu1_h:"Software Engineering",
    edu2_state:"Completed", edu2_h:"Higher Technician in Software Development",
    edu3_state:"Completed", edu3_h:"Professional Technician",
    contact_kicker:"Contact",
    contact_avail:"Interested in remote opportunities across Latin America",
    contact_h:"Let's talk",
    contact_phrase:"Have a remote .NET backend opening, a project where architecture matters, or just want to exchange ideas about software engineering? Write to me — I reply by email.",
    contact_email_btn:"Send an email",
    contact_copy:"Copy email",
    ch_loc_v:"Dominican Republic · UTC−4",
    contact_meta_role:"Software Engineer | .NET Backend Developer",
    contact_meta_lang:"Spanish (native) · English (basic)",
    run_btn:"Run", resp_example:"// sample response",
    arch_hint:"// tap a layer to see what it does — and what it doesn't",
    dom_kicker:"Core expertise", dom_h_a:"Where I am strongest:", dom_h_b:"the backend.",
    dom_sub:"Six areas I work in every day, each linked to real evidence.",
    dom1_h:"REST APIs with clear contracts",
    dom1_p:"My main focus: JWT, validation at the edge, and Swagger / OpenAPI so other teams integrate without guessing.",
    dom2_p:"Layers and modules with DTOs, interfaces, and services separated; Repository and Unit of Work.",
    dom3_h:"SQL Server & query tuning",
    dom3_p:"Modeling, stored procedures, and indexes — execution plan first.",
    dom4_h:"Security & identity",
    dom4_p:"Centralized authentication, rotating refresh tokens, and per-session authorization.",
    dom5_h:"Institutional integration",
    dom5_p:"Systems that were never designed to talk to each other, connected with traceability.",
    dom6_h:"Deployments without surprises",
    dom6_p:"Containers and pipelines: production gets exactly what I tested locally.",
    dom_evidence:"See the evidence",
    filter_all:"All", filter_backend:".NET backend", filter_inst:"Institutional", filter_open:"Open source",
    lens_jd:"Backend lens: rotating JWT, SignalR, code-approved sessions.",
    lens_sismap:"Backend lens: REST APIs, indicator processing, SQL tuning.",
    lens_bc:"Backend lens: services and integration across institutions.",
    lens_sigasfl:"Backend lens: registry, applications, interoperability.",
    lens_sso:"Backend lens: centralized identity and JWT tokens.",
    lens_api:"Backend lens: layers, Repository, and Unit of Work.",    foot_role:"Software Engineer | .NET Backend Developer", foot_top:"Back to top ↑"
  };

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var ES = {};
  nodes.forEach(function(el){ ES[el.getAttribute("data-i18n")] = el.textContent; });
  var lang = "es";
  var btnEs = document.getElementById("lang-es"), btnEn = document.getElementById("lang-en");

  function setLang(next){
    lang = next;
    document.documentElement.lang = next;
    nodes.forEach(function(el){
      var k = el.getAttribute("data-i18n");
      el.textContent = (next === "en" && EN[k]) ? EN[k] : ES[k];
    });
    btnEs.setAttribute("aria-pressed", next === "es" ? "true" : "false");
    btnEn.setAttribute("aria-pressed", next === "en" ? "true" : "false");
    document.title = next === "en"
      ? "José Javier Pinales Alvarado — Software Engineer | .NET Backend Developer"
      : "José Javier Pinales Alvarado — Software Engineer | .NET Backend Developer";
    var burgerEl = document.getElementById("burger");
    if (burgerEl) burgerEl.setAttribute("aria-label", next === "en" ? "Open menu" : "Abrir menú");
    try {
      history.replaceState(history.state, "", (next === "en" ? "?lang=en" : location.pathname) + location.hash);
    } catch(e){}
    if (window.__renderCase) window.__renderCase(true);
    if (window.__syncPersonality) window.__syncPersonality();
  }
  btnEs.addEventListener("click", function(){ setLang("es"); });
  btnEn.addEventListener("click", function(){ setLang("en"); });
  if (/[?&]lang=en/.test(location.search)) setLang("en");

  /* ---------- project case-study panel ---------- */
  var CASE_LABELS = {
    es:{status:"Estado",type:"Tipo de proyecto",role:"Mi participación",stack:"Stack y enfoque",links:"Enlaces",next:"Siguiente proyecto",view:"Ver caso",crumb:"proyectos / ",close:"Cerrar caso de estudio"},
    en:{status:"Status",type:"Project type",role:"My role",stack:"Stack & focus",links:"Links",next:"Next project",view:"View case",crumb:"projects / ",close:"Close case study"}
  };
  var PROJECTS = {
    "javidesk": {
      mono:true,
      media:{
        es:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/67271c4062.webp 800w, assets/img/7af47f7931.webp 1280w, assets/img/1d970bc474.webp 1901w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/c0c70d49ca.png" width="1901" height="942" loading="lazy" decoding="async" alt="Captura real de JaviDesk: página principal con acceso remoto para desarrolladores y terminal integrada"></picture><figcaption class="figcap">fig. — captura real de la página principal de JaviDesk.</figcaption></figure>',
        en:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/67271c4062.webp 800w, assets/img/7af47f7931.webp 1280w, assets/img/1d970bc474.webp 1901w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/c0c70d49ca.png" width="1901" height="942" loading="lazy" decoding="async" alt="Real screenshot of JaviDesk: home page with remote access for developers and integrated terminal"></picture><figcaption class="figcap">fig. — real screenshot of the JaviDesk home page.</figcaption></figure>'
      },
      es:{
        kicker:"Proyecto personal · Caso de estudio", title:"<JaviDesk/>",
        lede:"Plataforma de acceso remoto orientada a desarrolladores: conectar con tus equipos desde el navegador, con gestión de dispositivos y sesiones aprobada por código. La API y la web están implementadas y probadas localmente; el proyecto está en pausa porque el agente que corre en la PC destino debe ser una aplicación desktop.",
        status:"En pausa — agente desktop pendiente", type:"Producto personal · API + Web", role:"Diseño y desarrollo completo",
        stack:[".NET 10","Angular","SignalR","JWT","SQL Server","Clean Architecture"],
        links:[["Repositorio API en GitHub","https://github.com/Pinales004/JaviDesk"],["Repositorio Web en GitHub","https://github.com/Pinales004/JaviDesk-Web"]],
        sections:[
          {h:"Qué es",p:["Un «AnyDesk para desarrolladores»: en lugar de controlar cualquier PC, está pensado para llegar a tu propio entorno de desarrollo —tu PC principal, tu laptop, tu servidor local— desde el navegador, solicitando acceso con el código de la PC destino y con aprobación del equipo receptor. La autenticación no es obligatoria para conectar con una PC; registrarse permite guardar y gestionar más equipos."]},
          {h:"El problema",p:["Las herramientas de acceso remoto generalistas no están pensadas para el flujo de un desarrollador: terminal, puertos locales de desarrollo, sesiones rápidas entre sus propias máquinas y transferencia de archivos de trabajo. JaviDesk nace para cubrir ese flujo con una experiencia web directa."]},
          {h:"Mi participación",p:["Diseño completo del producto y desarrollo de la API y el frontend, con arquitectura por módulos y reglas de buenas prácticas y SOLID documentadas en el repositorio para mantener el proyecto ordenado a medida que crece."]},
          {h:"Arquitectura",p:["API .NET 10 en capas, con la capa Application dividida en <strong>Dtos</strong>, <strong>Interfaces</strong> y <strong>Services</strong>, cada una subdividida por módulo (Auth, Devices, Sessions). La web Angular sigue una estructura core / shared / features / layouts, con componentes standalone y signals. La comunicación en tiempo real entre web y API usa SignalR, y la persistencia es SQL Server con migraciones de Entity Framework Core."]},
          {h:"Desafíos técnicos",items:["Autenticación robusta sin fricción: refresh tokens rotativos, recuperación de contraseña y revocación de JWT anteriores al cambiar la clave.","Autorización por sesión en el hub de SignalR: que solo las partes de una sesión aprobada puedan comunicarse.","Modelo de confianza por código: aprobación/rechazo explícito del equipo destino y límite de equipos para invitados sin cuenta.","El salto a desktop: capturar pantalla y controlar la PC destino exige un agente nativo (WPF), fuera del alcance del navegador."]},
          {h:"Estado real",p:["Implementado y probado localmente (API compilando, pruebas automatizadas pasando, migración aplicada en SQL Server y frontend probado en vivo contra la API):"],items:[
            ["Autenticación completa: registro, login, refresh rotativo, logout, recuperación y cambio de contraseña con JWT","done"],
            ["Gestión de equipos y sesiones con aprobación / rechazo por código","done"],
            ["Comunicación en tiempo real con SignalR entre web y API","done"],
            ["Frontend Angular integrado: auth, panel, sesión, configuración e historial","done"],
            ["Agente desktop (WPF) para la PC destino — pendiente, motivo de la pausa","todo"],
            ["Video remoto WebRTC, terminal remota, port forwarding y transferencia de archivos — en diseño, no implementados","todo"]]}
        ]
      },
      en:{
        kicker:"Personal project · Case study", title:"<JaviDesk/>",
        lede:"A remote-access platform built for developers: reach your machines from the browser, with device and session management approved by code. The API and the web app are implemented and tested locally; the project is on hold because the agent running on the target PC needs to be a desktop application.",
        status:"On hold — desktop agent pending", type:"Personal product · API + Web", role:"End-to-end design and development",
        stack:[".NET 10","Angular","SignalR","JWT","SQL Server","Clean Architecture"],
        links:[["API repository on GitHub","https://github.com/Pinales004/JaviDesk"],["Web repository on GitHub","https://github.com/Pinales004/JaviDesk-Web"]],
        sections:[
          {h:"What it is",p:["An “AnyDesk for developers”: instead of controlling any PC, it's built to reach your own development environment — your main PC, your laptop, your local server — from the browser, requesting access with the target PC's code and approval from the receiving machine. Authentication isn't required to connect to one PC; signing up lets you save and manage more devices."]},
          {h:"The problem",p:["General-purpose remote-access tools aren't built around a developer's workflow: terminal access, local development ports, fast sessions between their own machines, and work-file transfer. JaviDesk exists to cover that workflow with a direct web experience."]},
          {h:"My role",p:["End-to-end product design plus development of the API and frontend, with a module-based architecture and documented SOLID / best-practice rules in the repository to keep the project organized as it grows."]},
          {h:"Architecture",p:["Layered .NET 10 API, with the Application layer split into <strong>Dtos</strong>, <strong>Interfaces</strong>, and <strong>Services</strong>, each subdivided by module (Auth, Devices, Sessions). The Angular web app follows a core / shared / features / layouts structure with standalone components and signals. Real-time communication between web and API uses SignalR, and persistence is SQL Server with Entity Framework Core migrations."]},
          {h:"Technical challenges",items:["Robust yet frictionless authentication: rotating refresh tokens, password recovery, and revocation of prior JWTs on password change.","Per-session authorization in the SignalR hub: only the parties of an approved session may communicate.","Code-based trust model: explicit approval/rejection by the target device and a device limit for guests without an account.","The desktop leap: capturing the screen and controlling the target PC requires a native agent (WPF), beyond what the browser can do."]},
          {h:"Where it stands",p:["Implemented and tested locally (API compiling, automated tests passing, migration applied on SQL Server, frontend tested live against the API):"],items:[
            ["Full authentication: sign-up, login, rotating refresh, logout, password recovery and change with JWT","done"],
            ["Device and session management with code-based approval / rejection","done"],
            ["Real-time communication between web and API via SignalR","done"],
            ["Integrated Angular frontend: auth, dashboard, session, settings, and history","done"],
            ["Desktop agent (WPF) for the target PC — pending, the reason for the pause","todo"],
            ["WebRTC remote video, remote terminal, port forwarding, and file transfer — designed, not implemented","todo"]]}
        ]
      }
    },
    "sismap": {
      media:{
        es:'<div class="shot-duo"><figure class="shot"><picture><source type="image/webp" srcset="assets/img/1b6c81a90d.webp 800w, assets/img/545f1c259e.webp 1280w, assets/img/c4d0e5275b.webp 1903w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/e4de28b5b0.png" width="1903" height="937" loading="lazy" decoding="async" alt="Captura real de SISMAP Educación: portada de Centros Educativos"></picture><figcaption class="figcap">fig. — captura real: portada de SISMAP Educación, Centros Educativos.</figcaption></figure><figure class="shot"><picture><source type="image/webp" srcset="assets/img/48d0b0d6a9.webp 800w, assets/img/aa6f47586c.webp 1280w, assets/img/c2621407b6.webp 1915w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/b409574c1b.png" width="1915" height="938" loading="lazy" decoding="async" alt="Captura real de SISMAP Educación: ranking de centros educativos con mapa provincial"></picture><figcaption class="figcap">fig. — captura real: ranking de centros educativos y mapa provincial.</figcaption></figure></div>',
        en:'<div class="shot-duo"><figure class="shot"><picture><source type="image/webp" srcset="assets/img/1b6c81a90d.webp 800w, assets/img/545f1c259e.webp 1280w, assets/img/c4d0e5275b.webp 1903w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/e4de28b5b0.png" width="1903" height="937" loading="lazy" decoding="async" alt="Real screenshot of SISMAP Educación: Education Centers home page"></picture><figcaption class="figcap">fig. — real screenshot: SISMAP Educación home, Education Centers.</figcaption></figure><figure class="shot"><picture><source type="image/webp" srcset="assets/img/48d0b0d6a9.webp 800w, assets/img/aa6f47586c.webp 1280w, assets/img/c2621407b6.webp 1915w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/b409574c1b.png" width="1915" height="938" loading="lazy" decoding="async" alt="Real screenshot of SISMAP Educación: education-center ranking with provincial map"></picture><figcaption class="figcap">fig. — real screenshot: education-center ranking and provincial map.</figcaption></figure></div>'
      },
      es:{
        kicker:"Gobierno digital · Detalles limitados", title:"SISMAP Educación",
        lede:"SISMAP Educación — Centros Educativos es el Sistema de Monitoreo de la Administración Pública aplicado a los centros educativos: da seguimiento a indicadores de gestión y de aprendizaje, con ranking por provincias, para que el desempeño de cada centro sea visible y comparable.",
        status:"En producción · Sitio oficial público", type:"Plataforma institucional · MAP / MINERD / MEPyD", role:"Participación técnica · Backend .NET",
        stack:["Backend .NET","APIs REST","Arquitectura modular","Gestión documental","Procesamiento de indicadores","Optimización SQL"],
        links:[["Sitio oficial — sismap.gob.do","https://sismap.gob.do/centroseducativos/#/home"]],
        facts:{h:"Alcance que publica el sitio oficial",stats:[["1,529","centros educativos"],["932,160","estudiantes impactados"],["32","provincias"],["18","regionales"],["74","distritos"],["4","ámbitos"],["9","indicadores"],["43","subindicadores"],["136","evidencias por centro"]],note:"Cifras publicadas por el sitio oficial de SISMAP Educación; describen el alcance de la plataforma, no métricas personales."},
        sections:[
          {h:"Qué es",p:["Es la versión del SISMAP orientada a centros educativos, impulsada por el Ministerio de Administración Pública (MAP) junto al Ministerio de Educación (MINERD) y el Ministerio de Economía, Planificación y Desarrollo (MEPyD). Cada centro reporta evidencias contra un marco común de ámbitos, indicadores y subindicadores, y la plataforma consolida ese avance en tableros y un ranking nacional y provincial."]},
          {h:"El problema",p:["Sin un sistema común, el seguimiento a miles de centros educativos depende de reportes dispersos y criterios dispares: no se puede comparar el desempeño entre provincias ni saber dónde apoyar primero. SISMAP convierte ese seguimiento en indicadores medibles, con evidencias auditables por centro."]},
          {h:"Mi participación",p:["Participación técnica en el desarrollo de la plataforma, centrada en el backend. Por tratarse de un sistema institucional, describo mi trabajo solo a nivel técnico general, sin código ni información interna."]},
          {h:"Enfoque técnico",items:["Arquitectura modular: cada área del sistema (evaluación, documentos, indicadores, ranking) evoluciona sin romper las demás.","APIs REST que alimentan la experiencia web y los tableros de seguimiento.","Gestión documental de las evidencias que respalda cada indicador.","Procesamiento y consolidación de indicadores por centro, distrito, regional y provincia.","Optimización de consultas SQL para que rankings y tableros respondan con miles de centros y evidencias."]},
          {h:"Desafíos del contexto",items:["Escala: más de mil quinientos centros reportando evidencias contra el mismo marco de indicadores.","Consistencia: que el ranking provincial se calcule igual para todos, con reglas claras y auditables.","Trazabilidad documental: cada avance debe poder respaldarse con su evidencia."]},
          {h:"Estado",p:["Plataforma en producción y de acceso público: la portada de Centros Educativos y el ranking con mapa provincial están disponibles en el sitio oficial enlazado en esta ficha."]}
        ]
      },
      en:{
        kicker:"Digital government · Limited details", title:"SISMAP Educación",
        lede:"SISMAP Educación — Education Centers is the Public Administration Monitoring System applied to schools: it tracks management and learning indicators, with a provincial ranking, so every center's performance is visible and comparable.",
        status:"In production · Public official site", type:"Institutional platform · MAP / MINERD / MEPyD", role:"Technical contribution · .NET backend",
        stack:[".NET backend","REST APIs","Modular architecture","Document management","Indicator processing","SQL optimization"],
        links:[["Official site — sismap.gob.do","https://sismap.gob.do/centroseducativos/#/home"]],
        facts:{h:"Scope published by the official site",stats:[["1,529","education centers"],["932,160","students reached"],["32","provinces"],["18","regional offices"],["74","districts"],["4","domains"],["9","indicators"],["43","sub-indicators"],["136","pieces of evidence per center"]],note:"Figures published by the official SISMAP Educación site; they describe the platform's scope, not personal metrics."},
        sections:[
          {h:"What it is",p:["It's the SISMAP model applied to education centers, led by the Ministry of Public Administration (MAP) together with the Ministry of Education (MINERD) and the Ministry of Economy, Planning and Development (MEPyD). Each center reports evidence against a common framework of domains, indicators, and sub-indicators, and the platform consolidates that progress into dashboards and a national and provincial ranking."]},
          {h:"The problem",p:["Without a common system, monitoring thousands of education centers depends on scattered reports and uneven criteria: performance can't be compared across provinces, nor can support be prioritized. SISMAP turns that monitoring into measurable indicators with auditable evidence per center."]},
          {h:"My role",p:["Technical contribution to the platform's development, focused on the backend. As an institutional system, I describe my work at a general technical level only — no code or internal information."]},
          {h:"Technical focus",items:["Modular architecture: each area of the system (evaluation, documents, indicators, ranking) evolves without breaking the others.","REST APIs powering the web experience and monitoring dashboards.","Document management for the evidence backing each indicator.","Indicator processing and consolidation by center, district, regional office, and province.","SQL query optimization so rankings and dashboards stay fast with thousands of centers and evidence records."]},
          {h:"Context challenges",items:["Scale: over fifteen hundred centers reporting evidence against the same indicator framework.","Consistency: the provincial ranking must be computed the same way for everyone, with clear, auditable rules.","Document traceability: every reported advance must be backed by its evidence."]},
          {h:"Status",p:["Platform in production and publicly accessible: the Education Centers home page and the ranking with provincial map are available on the official site linked from this case study."]}
        ]
      }
    },
    "burocracia-cero": {
      media:{
        es:'<div class="visual v-indigo" role="img" aria-label="Representación visual de Burocracia Cero: flujo digital de un trámite"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>Solicitud</strong><span>Trámite digital sin filas</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Validación</strong><span>Servicios backend e integración</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Resolución</strong><span>Menos pasos manuales</span></div></div></div><p class="figcap">fig. — representación visual del proyecto, no es una captura real.</p>',
        en:'<div class="visual v-indigo" role="img" aria-label="Visual representation of Burocracia Cero: digital flow of a government procedure"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>Request</strong><span>Digital procedure, no lines</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Validation</strong><span>Backend services and integration</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Resolution</strong><span>Fewer manual steps</span></div></div></div><p class="figcap">fig. — visual representation of the project, not a real screenshot.</p>'
      },
      es:{
        kicker:"Gobierno digital · Detalles limitados", title:"Burocracia Cero",
        lede:"Burocracia Cero es el programa del Estado dominicano, creado por el decreto 640-20, para eficientizar los trámites y servicios públicos: menos pasos, menos papel y menos filas para el ciudadano. Lo coordinan el MAP, el Ministerio de la Presidencia (MINPRE), el Consejo Nacional de Competitividad (CNC) y la OGTIC.",
        status:"Programa nacional en curso", type:"Modernización del Estado · Decreto 640-20", role:"Participación técnica · Integración de sistemas",
        stack:[".NET","Integración de sistemas","Modernización de procesos","Servicios backend"],
        links:[],
        box:{h:"Marco del programa",p:"Creado por el decreto 640-20. Coordinación: MAP, MINPRE, CNC y OGTIC. Las cifras y resultados del programa pertenecen a las instituciones coordinadoras; no los presento como métricas propias."},
        sections:[
          {h:"Qué es",p:["Un programa de modernización que revisa los trámites del Estado para simplificarlos y digitalizarlos: eliminar requisitos redundantes, conectar instituciones para que el ciudadano no cargue documentos que el propio Estado ya tiene, y llevar servicios a canales digitales."]},
          {h:"El problema",p:["Trámites presenciales con pasos manuales, documentos repetidos entre instituciones y tiempos de respuesta largos. Cada paso manual es costo para el ciudadano y para la institución que lo procesa."]},
          {h:"Mi participación",p:["Participación técnica en el desarrollo de soluciones orientadas a esa modernización y simplificación de procesos institucionales, a nivel general: digitalizar trámites y reducir pasos manuales mediante servicios backend e integración entre sistemas. Sin detalles internos de los sistemas involucrados."]},
          {h:"Enfoque técnico",items:["Servicios backend que sostienen el flujo digital del trámite: solicitud, validación y resolución.","Integración entre sistemas institucionales para compartir información en lugar de pedirla de nuevo.","Modernización de aplicaciones existentes sin detener la operación diaria."]},
          {h:"Desafíos del contexto",items:["Coordinación interinstitucional: un mismo trámite puede tocar varias instituciones con sistemas distintos.","Procesos heredados: digitalizar sin romper reglas administrativas y legales vigentes.","Adopción: que el canal digital sea realmente más simple que ir en persona."]},
          {h:"Estado",p:["Programa nacional en curso, coordinado por MAP, MINPRE, CNC y OGTIC. Mi aporte se describe a nivel técnico general; los resultados del programa los publican las instituciones coordinadoras."]}
        ]
      },
      en:{
        kicker:"Digital government · Limited details", title:"Burocracia Cero",
        lede:"Burocracia Cero (“Zero Bureaucracy”) is the Dominican State program, created by decree 640-20, to make government procedures and services more efficient: fewer steps, less paper, and shorter lines for citizens. It is coordinated by MAP, the Ministry of the Presidency (MINPRE), the National Competitiveness Council (CNC), and OGTIC.",
        status:"National program in progress", type:"State modernization · Decree 640-20", role:"Technical contribution · System integration",
        stack:[".NET","System integration","Process modernization","Backend services"],
        links:[],
        box:{h:"Program framework",p:"Created by decree 640-20. Coordination: MAP, MINPRE, CNC, and OGTIC. The program's figures and results belong to the coordinating institutions; I don't present them as my own metrics."},
        sections:[
          {h:"What it is",p:["A modernization program that reviews government procedures to simplify and digitize them: removing redundant requirements, connecting institutions so citizens don't carry documents the State already holds, and moving services to digital channels."]},
          {h:"The problem",p:["In-person procedures with manual steps, documents repeated across institutions, and long response times. Every manual step is a cost for the citizen and for the institution processing it."]},
          {h:"My role",p:["Technical contribution to solutions aimed at that modernization and simplification of institutional processes, at a general level: digitizing procedures and cutting manual steps through backend services and system integration. No internal details of the systems involved."]},
          {h:"Technical focus",items:["Backend services carrying the procedure's digital flow: request, validation, and resolution.","Integration between institutional systems to share information instead of asking for it again.","Modernization of existing applications without stopping day-to-day operations."]},
          {h:"Context challenges",items:["Inter-institutional coordination: a single procedure can touch several institutions with different systems.","Legacy processes: digitizing without breaking current administrative and legal rules.","Adoption: making the digital channel genuinely simpler than showing up in person."]},
          {h:"Status",p:["National program in progress, coordinated by MAP, MINPRE, CNC, and OGTIC. My contribution is described at a general technical level; program results are published by the coordinating institutions."]}
        ]
      }
    },
    "sigasfl": {
      media:{
        es:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/b146b48459.webp 800w, assets/img/a453338ea4.webp 1280w, assets/img/95daec39c0.webp 1917w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/a453338ea4.webp" width="1917" height="943" loading="eager" decoding="async" alt="Captura real de SIGASFL: registro de nueva ASFL e inicio de sesión"></picture><figcaption class="figcap">fig. — captura real: registro de nueva ASFL e inicio de sesión en SIGASFL.</figcaption></figure>',
        en:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/b146b48459.webp 800w, assets/img/a453338ea4.webp 1280w, assets/img/95daec39c0.webp 1917w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/a453338ea4.webp" width="1917" height="943" loading="eager" decoding="async" alt="Real screenshot of SIGASFL: new ASFL registration and sign-in"></picture><figcaption class="figcap">fig. — real screenshot: new ASFL registration and sign-in on SIGASFL.</figcaption></figure>'
      },
      es:{
        kicker:"Gobierno digital · Detalles limitados", title:"SIGASFL",
        lede:"SIGASFL es el Sistema Integral de Gestión de las Asociaciones Sin Fines de Lucro: la plataforma del Centro Nacional de Fomento y Promoción de las ASFL (CASFL) que integra en un solo sistema los procesos que la Ley 122-05 exige a estas organizaciones, con las instituciones del sector interconectadas.",
        status:"En producción · Sitio oficial público", type:"Plataforma institucional · CASFL", role:"Participación técnica · Sistema institucional",
        stack:["Registro institucional","Integración de sistemas","Modernización","Gestión de solicitudes"],
        links:[["Sitio oficial — sigasfl.gob.do","https://sigasfl.gob.do/"]],
        box:{h:"Marco legal",p:"Ley 122-05, que regula y fomenta las asociaciones sin fines de lucro en República Dominicana. El sistema integra los procesos de esa ley en una sola plataforma."},
        sections:[
          {h:"Qué es",p:["La ventanilla digital de las asociaciones sin fines de lucro (ASFL) frente al Estado: desde el registro de una nueva asociación en el Registro Nacional de Habilitación hasta el seguimiento de sus obligaciones, con acceso público a datos abiertos y consulta del estado de solicitudes en curso."]},
          {h:"El problema",p:["Los procesos de una ASFL —habilitarse, registrarse, recibir subvenciones, rendir cuentas— involucran a varias instituciones. Sin una plataforma común, cada trámite se hace por separado, con documentos repetidos y poca trazabilidad para la organización y para el Estado."]},
          {h:"Mi participación",p:["Participación técnica en el desarrollo y mantenimiento del sistema, descrita a nivel general por tratarse de una plataforma institucional: sin código ni información interna."]},
          {h:"Procesos que integra",items:["Habilitación sectorial de las asociaciones.","Registro nacional de ASFL e inscripción de nuevas organizaciones.","Gestión de subvenciones.","Rendiciones de cuentas.","Registro de actividades, con instituciones interconectadas compartiendo la información."]},
          {h:"Desafíos del contexto",items:["Interoperabilidad: varias instituciones deben trabajar sobre la misma información de cada asociación.","Trazabilidad: solicitudes, subvenciones y rendiciones con historial consultable.","Transparencia: datos abiertos sin exponer información que no debe ser pública."]},
          {h:"Estado",p:["Plataforma en producción y de acceso público en sigasfl.gob.do: registro de nueva ASFL, consulta de solicitudes en curso, datos abiertos e inicio de sesión para organizaciones registradas."]}
        ]
      },
      en:{
        kicker:"Digital government · Limited details", title:"SIGASFL",
        lede:"SIGASFL is the Integrated Management System for Non-Profit Associations: the platform of the National Center for the Promotion of Non-Profit Associations (CASFL) that brings together, in a single system, the processes Law 122-05 requires of these organizations, with the sector's institutions interconnected.",
        status:"In production · Public official site", type:"Institutional platform · CASFL", role:"Technical contribution · Institutional system",
        stack:["Institutional registry","System integration","Modernization","Application management"],
        links:[["Official site — sigasfl.gob.do","https://sigasfl.gob.do/"]],
        box:{h:"Legal framework",p:"Law 122-05, which regulates and promotes non-profit associations in the Dominican Republic. The system integrates that law's processes into a single platform."},
        sections:[
          {h:"What it is",p:["The digital front door for non-profit associations (ASFL) dealing with the State: from registering a new association in the national registry to tracking its obligations, with public open data and status lookup for applications in progress."]},
          {h:"The problem",p:["An ASFL's processes — sectoral accreditation, registration, receiving grants, and financial reporting — involve several institutions. Without a common platform, each procedure happens separately, with repeated documents and little traceability for the organization or the State."]},
          {h:"My role",p:["Technical contribution to the system's development and maintenance, described at a general level as an institutional platform: no code or internal information."]},
          {h:"Processes it integrates",items:["Sectoral accreditation of associations.","National ASFL registry and enrollment of new organizations.","Grant management.","Financial accountability reporting.","Activity registration, with interconnected institutions sharing the information."]},
          {h:"Context challenges",items:["Interoperability: several institutions must work from the same information for each association.","Traceability: applications, grants, and accountability reports with a queryable history.","Transparency: open data without exposing information that shouldn't be public."]},
          {h:"Status",p:["Platform in production and publicly accessible at sigasfl.gob.do: new ASFL registration, application status lookup, open data, and sign-in for registered organizations."]}
        ]
      }
    },
    "sso-universal-auth": {
      mono:true,
      media:{
        es:'<div class="visual v-violet" role="img" aria-label="Representación visual de sso-universal-auth: aplicaciones conectadas a un servicio central de identidad que emite tokens JWT"><div class="sso-grid" aria-hidden="true"><div class="app-stack"><span class="app-box">App Web<small>Angular</small></span><span class="app-box">API<small>ASP.NET Core</small></span><span class="app-box">Otro sistema<small>integración</small></span></div><span class="farrow">→</span><div class="sso-core"><strong>SSO</strong><span>Un solo punto de identidad</span></div><span class="farrow">→</span><div class="token"><span class="k">"iss"</span>: <span class="v">"sso"</span><br><span class="k">"sub"</span>: <span class="v">"usuario"</span><br><span class="k">"exp"</span>: <span class="v">JWT ✓</span></div></div></div><p class="figcap">fig. — representación visual del proyecto, no es una captura real.</p>',
        en:'<div class="visual v-violet" role="img" aria-label="Visual representation of sso-universal-auth: applications connected to a central identity service issuing JWT tokens"><div class="sso-grid" aria-hidden="true"><div class="app-stack"><span class="app-box">Web App<small>Angular</small></span><span class="app-box">API<small>ASP.NET Core</small></span><span class="app-box">Another system<small>integration</small></span></div><span class="farrow">→</span><div class="sso-core"><strong>SSO</strong><span>A single identity point</span></div><span class="farrow">→</span><div class="token"><span class="k">"iss"</span>: <span class="v">"sso"</span><br><span class="k">"sub"</span>: <span class="v">"user"</span><br><span class="k">"exp"</span>: <span class="v">JWT ✓</span></div></div></div><p class="figcap">fig. — visual representation of the project, not a real screenshot.</p>'
      },
      es:{
        kicker:"Código abierto · GitHub", title:"sso-universal-auth",
        lede:"Servicio de autenticación centralizado (SSO) en .NET 8 con Clean Architecture: un solo punto de identidad para varias aplicaciones, con emisión y validación de tokens JWT.",
        status:"Repositorio público en GitHub", type:"Proyecto personal · Servicio de identidad", role:"Diseño y desarrollo completo",
        stack:[".NET 8","ASP.NET Core","JWT","Clean Architecture"],
        links:[["Repositorio en GitHub — sso-universal-auth","https://github.com/Pinales004/sso-universal-auth"]],
        sections:[
          {h:"Qué es",p:["Un servicio que centraliza la identidad: las aplicaciones delegan el inicio de sesión en el SSO y reciben un token JWT firmado que pueden validar sin volver a pedir credenciales. Un usuario, una cuenta, varios sistemas."]},
          {h:"El problema",p:["Cuando cada aplicación implementa su propio login, la seguridad se repite y se degrada: contraseñas en varios lugares, reglas distintas y usuarios obligados a registrarse una y otra vez. Centralizar la identidad resuelve eso en un solo punto bien hecho."]},
          {h:"Mi participación",p:["Proyecto personal: diseño y desarrollo completo, como pieza de portafolio para profundizar en arquitectura backend y seguridad de APIs."]},
          {h:"Arquitectura",p:["Clean Architecture en .NET 8: dominio e identidad separados de la infraestructura, casos de uso de autenticación en la capa de aplicación y emisión/validación de JWT como responsabilidad del servicio, consumible por cualquier aplicación cliente."]},
          {h:"Desafíos técnicos",items:["Seguridad de tokens: firma, expiración y validación estricta en cada aplicación consumidora.","Contrato claro de integración para que conectar una app nueva sea un trámite, no un proyecto.","Separación de responsabilidades para que la lógica de identidad no dependa del framework web."]},
          {h:"Estado",p:["Repositorio público en mi GitHub (Pinales004), uno de los proyectos que mejor muestra mi enfoque de arquitectura backend en .NET 8."]}
        ]
      },
      en:{
        kicker:"Open source · GitHub", title:"sso-universal-auth",
        lede:"Centralized authentication service (SSO) built with .NET 8 and Clean Architecture: a single identity point for multiple applications, issuing and validating JWT tokens.",
        status:"Public repository on GitHub", type:"Personal project · Identity service", role:"End-to-end design and development",
        stack:[".NET 8","ASP.NET Core","JWT","Clean Architecture"],
        links:[["GitHub repository — sso-universal-auth","https://github.com/Pinales004/sso-universal-auth"]],
        sections:[
          {h:"What it is",p:["A service that centralizes identity: applications delegate sign-in to the SSO and receive a signed JWT they can validate without asking for credentials again. One user, one account, several systems."]},
          {h:"The problem",p:["When every application implements its own login, security gets duplicated and degraded: passwords in several places, inconsistent rules, and users forced to register over and over. Centralizing identity solves that in one well-built place."]},
          {h:"My role",p:["Personal project: end-to-end design and development, as a portfolio piece to go deeper on backend architecture and API security."]},
          {h:"Architecture",p:["Clean Architecture on .NET 8: domain and identity separated from infrastructure, authentication use cases in the application layer, and JWT issuance/validation as the service's responsibility, consumable by any client application."]},
          {h:"Technical challenges",items:["Token security: signing, expiration, and strict validation in every consuming application.","A clear integration contract so connecting a new app is routine, not a project of its own.","Separation of concerns so identity logic doesn't depend on the web framework."]},
          {h:"Status",p:["Public repository on my GitHub (Pinales004), one of the projects that best shows my .NET 8 backend architecture approach."]}
        ]
      }
    },
    "api-base": {
      mono:true,
      media:{
        es:'<div class="visual v-slate" role="img" aria-label="Representación visual de Api-Base: estructura de capas de Clean Architecture"><div class="tree" aria-hidden="true"><span class="dir">Api-Base/</span><br>├─ <span class="dir">Api</span> <span class="dim">— controllers · Swagger</span><br>├─ <span class="dir">Application</span> <span class="dim">— casos de uso por módulo</span><br>├─ <span class="dir">Domain</span> <span class="dim">— entidades y reglas</span><br>└─ <span class="dir">Infrastructure</span> <span class="dim">— EF Core · SQL Server</span><br><span class="ok">✓</span> Repository + Unit of Work listos</div></div><p class="figcap">fig. — representación visual del proyecto, no es una captura real.</p>',
        en:'<div class="visual v-slate" role="img" aria-label="Visual representation of Api-Base: Clean Architecture layer structure"><div class="tree" aria-hidden="true"><span class="dir">Api-Base/</span><br>├─ <span class="dir">Api</span> <span class="dim">— controllers · Swagger</span><br>├─ <span class="dir">Application</span> <span class="dim">— use cases by module</span><br>├─ <span class="dir">Domain</span> <span class="dim">— entities and rules</span><br>└─ <span class="dir">Infrastructure</span> <span class="dim">— EF Core · SQL Server</span><br><span class="ok">✓</span> Repository + Unit of Work ready</div></div><p class="figcap">fig. — visual representation of the project, not a real screenshot.</p>'
      },
      es:{
        kicker:"Código abierto · GitHub", title:"Api-Base",
        lede:"Plantilla base de API en .NET 8 con Clean Architecture que uso como punto de partida de nuevos proyectos: capas separadas, autenticación y patrones Repository y Unit of Work listos para crecer por módulos.",
        status:"Repositorio público en GitHub", type:"Proyecto personal · Plantilla de API", role:"Diseño y desarrollo completo",
        stack:[".NET 8","ASP.NET Core","EF Core","SQL Server","Repository Pattern","Unit of Work"],
        links:[["Repositorio en GitHub — Api-Base","https://github.com/Pinales004/Api-Base"]],
        sections:[
          {h:"Qué es",p:["Mi punto de partida para APIs nuevas: en lugar de empezar cada proyecto desde cero, Api-Base ya trae la estructura en capas, la autenticación y los patrones de acceso a datos, para dedicar el tiempo a las reglas de negocio y no a la fontanería."]},
          {h:"El problema",p:["Cada API nueva repite las mismas decisiones —capas, autenticación, acceso a datos, documentación— y si se resuelven con prisa, el proyecto nace desordenado. Una base probada hace que todos mis proyectos arranquen con el mismo estándar."]},
          {h:"Mi participación",p:["Proyecto personal: diseño y desarrollo completo. Es, además, la base desde la que construí la API de JaviDesk, así que está probada en un proyecto real."]},
          {h:"Arquitectura",items:["<strong>Api</strong> — controllers y documentación Swagger / OpenAPI.","<strong>Application</strong> — casos de uso organizados por módulo, con DTOs, interfaces y servicios separados.","<strong>Domain</strong> — entidades y reglas de negocio sin dependencia de infraestructura.","<strong>Infrastructure</strong> — Entity Framework Core y SQL Server, con Repository y Unit of Work."]},
          {h:"Desafíos técnicos",items:["Que la plantilla sea completa sin volverse pesada: lo justo para arrancar, sin código que sobre.","Mantener las dependencias apuntando hacia el dominio, como manda Clean Architecture.","Autenticación lista desde el día uno, sin atar el proyecto a un proveedor concreto."]},
          {h:"Estado",p:["Repositorio público en mi GitHub (Pinales004) y base activa de mis nuevos proyectos backend en .NET."]}
        ]
      },
      en:{
        kicker:"Open source · GitHub", title:"Api-Base",
        lede:"Base API template in .NET 8 with Clean Architecture that I use as the starting point for new projects: separated layers, authentication, and Repository / Unit of Work patterns ready to grow by modules.",
        status:"Public repository on GitHub", type:"Personal project · API template", role:"End-to-end design and development",
        stack:[".NET 8","ASP.NET Core","EF Core","SQL Server","Repository Pattern","Unit of Work"],
        links:[["GitHub repository — Api-Base","https://github.com/Pinales004/Api-Base"]],
        sections:[
          {h:"What it is",p:["My starting point for new APIs: instead of beginning every project from scratch, Api-Base already carries the layered structure, authentication, and data-access patterns, so time goes to business rules rather than boilerplate."]},
          {h:"The problem",p:["Every new API repeats the same decisions — layers, authentication, data access, documentation — and when they are rushed, the project starts with technical debt. A proven base makes all my projects start to the same standard."]},
          {h:"My role",p:["Personal project: end-to-end design and development. It's also the base I built the JaviDesk API from, so it's proven in a real project."]},
          {h:"Architecture",items:["<strong>Api</strong> — controllers and Swagger / OpenAPI documentation.","<strong>Application</strong> — use cases organized by module, with DTOs, interfaces, and services separated.","<strong>Domain</strong> — entities and business rules with no infrastructure dependency.","<strong>Infrastructure</strong> — Entity Framework Core and SQL Server, with Repository and Unit of Work."]},
          {h:"Technical challenges",items:["Making the template complete without making it heavy: just enough to start, no surplus code.","Keeping dependencies pointing toward the domain, as Clean Architecture requires.","Authentication ready from day one, without tying the project to a specific provider."]},
          {h:"Status",p:["Public repository on my GitHub (Pinales004) and the active base for my new .NET backend projects."]}
        ]
      }
    }
  };
  var CASE_ORDER = ["javidesk","sismap","burocracia-cero","sigasfl","sso-universal-auth","api-base"];
  var overlay = document.getElementById("case-overlay");
  var caseBody = document.getElementById("case-body");
  var caseCrumb = document.getElementById("case-crumb");
  var caseClose = document.getElementById("case-close");
  var openCaseId = null, lastOpener = null;

  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function renderCase(keepScroll){
    if (!openCaseId || !PROJECTS[openCaseId]) return;
    var proj = PROJECTS[openCaseId], d = proj[lang] || proj.es, L = CASE_LABELS[lang];
    var scroll = overlay.scrollTop;
    caseCrumb.textContent = L.crumb + openCaseId;
    caseClose.setAttribute("aria-label", L.close);
    document.getElementById("case-lang-es").setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    document.getElementById("case-lang-en").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    var titleHtml = proj.mono ? '<span class="mono">' + esc(d.title) + '</span>' : esc(d.title);
    var html = '<div class="case-head"><p class="kicker">' + esc(d.kicker) + '</p>'
      + '<h2 class="case-title" id="case-title">' + titleHtml + '</h2>'
      + '<p class="case-lede">' + esc(d.lede) + '</p></div>'
      + '<div class="case-meta">'
      + '<div><span>' + L.status + '</span><strong>' + esc(d.status) + '</strong></div>'
      + '<div><span>' + L.type + '</span><strong>' + esc(d.type) + '</strong></div>'
      + '<div><span>' + L.role + '</span><strong>' + esc(d.role) + '</strong></div></div>'
      + '<div class="case-media">' + (proj.media[lang] || proj.media.es) + '</div>'
      + '<div class="case-layout"><div>';
    d.sections.forEach(function(sec, i){
      html += '<div class="case-section"><h3><span class="n">0' + (i+1) + '</span>' + esc(sec.h) + '</h3>';
      (sec.p || []).forEach(function(par){ html += '<p>' + par + '</p>'; });
      if (sec.items){
        html += '<ul>';
        sec.items.forEach(function(it){
          if (Array.isArray(it)) html += '<li class="' + it[1] + '">' + it[0] + '</li>';
          else html += '<li>' + it + '</li>';
        });
        html += '</ul>';
      }
      html += '</div>';
    });
    html += '</div><aside class="case-aside">';
    html += '<div class="case-box"><h4>' + L.stack + '</h4><ul class="tags">'
      + d.stack.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join("") + '</ul></div>';
    if (d.facts){
      html += '<div class="case-box"><h4>' + esc(d.facts.h) + '</h4><div class="case-stats">'
        + d.facts.stats.map(function(s){ return '<div><strong>' + esc(s[0]) + '</strong><span>' + esc(s[1]) + '</span></div>'; }).join("")
        + '</div><p class="case-source">' + esc(d.facts.note) + '</p></div>';
    }
    if (d.box){
      html += '<div class="case-box"><h4>' + esc(d.box.h) + '</h4><p>' + esc(d.box.p) + '</p></div>';
    }
    if (d.links && d.links.length){
      html += '<div class="case-box"><h4>' + L.links + '</h4><div class="case-links">'
        + d.links.map(function(l){ return '<a class="btn small" href="' + l[1] + '" target="_blank" rel="noopener noreferrer"><span>' + esc(l[0]) + '</span><span aria-hidden="true">↗</span></a>'; }).join("")
        + '</div></div>';
    }
    html += '</aside></div>';
    var nextId = CASE_ORDER[(CASE_ORDER.indexOf(openCaseId) + 1) % CASE_ORDER.length];
    var nextTitle = (PROJECTS[nextId][lang] || PROJECTS[nextId].es).title;
    html += '<div class="case-next"><div><span>' + L.next + '</span><strong>' + esc(nextTitle) + '</strong></div>'
      + '<a class="btn primary" href="#proyecto/' + nextId + '" data-open-project="' + nextId + '"><span>' + L.view + '</span><span aria-hidden="true">→</span></a></div>';
    caseBody.innerHTML = html;
    overlay.scrollTop = keepScroll ? scroll : 0;
  }
  window.__renderCase = renderCase;

  function openCase(id, opener, push){
    if (!PROJECTS[id]) return;
    if (opener && !overlay.contains(opener)) lastOpener = opener;
    openCaseId = id;
    renderCase(false);
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    /* En el shell móvil el documento es quien hace scroll: llevar la
       ventana al inicio para que la cabecera del caso quede a la vista. */
    try { window.scrollTo({top:0, left:0, behavior:"instant"}); }
    catch(e){ window.scrollTo(0, 0); }
    overlay.scrollTop = 0;
    if (push !== false){
      try { history.pushState({caseId:id}, "", "#proyecto/" + id); } catch(e){}
    }
    document.getElementById("case-back").focus({preventScroll:true});
  }
  function closeCase(push){
    if (!openCaseId) return;
    openCaseId = null;
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (push !== false){
      try { history.pushState({}, "", "#proyectos"); } catch(e){}
    }
    var target = lastOpener;
    if (target && document.contains(target)){
      target.scrollIntoView({block:"center"});
      target.focus({preventScroll:true});
    } else {
      var section = document.getElementById("proyectos");
      if (section) section.scrollIntoView();
    }
  }
  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest ? e.target.closest("[data-open-project]") : null;
    if (btn){
      e.preventDefault();
      openCase(btn.getAttribute("data-open-project"), btn);
    }
  });
  document.getElementById("case-back").addEventListener("click", function(){ closeCase(); });
  caseClose.addEventListener("click", function(){ closeCase(); });
  document.getElementById("case-lang-es").addEventListener("click", function(){ setLang("es"); });
  document.getElementById("case-lang-en").addEventListener("click", function(){ setLang("en"); });
  document.addEventListener("keydown", function(e){
    if (!openCaseId) return;
    if (e.key === "Escape"){ closeCase(); return; }
    if (e.key === "Tab"){
      var focusables = overlay.querySelectorAll('a[href],button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
  });
  function syncCaseFromHash(){
    var m = location.hash.match(/^#proyecto\/([a-z0-9-]+)$/);
    if (m && PROJECTS[m[1]]){
      if (openCaseId !== m[1]) openCase(m[1], null, false);
    } else if (openCaseId) closeCase(false);
  }
  window.addEventListener("popstate", syncCaseFromHash);
  window.addEventListener("hashchange", syncCaseFromHash);
  syncCaseFromHash();

  /* ---------- personalidad backend: editor, arquitectura, filtros ---------- */
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* editor: pestañas de archivos */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll(".editor-tabs [data-tab]"));
  function selectTab(btn, focus){
    tabBtns.forEach(function(b){
      var on = b === btn;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(b.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (focus) btn.focus();
  }
  tabBtns.forEach(function(btn, i){
    btn.addEventListener("click", function(){ selectTab(btn, false); });
    btn.addEventListener("keydown", function(e){
      var next = null;
      if (e.key === "ArrowRight") next = tabBtns[(i + 1) % tabBtns.length];
      if (e.key === "ArrowLeft") next = tabBtns[(i - 1 + tabBtns.length) % tabBtns.length];
      if (e.key === "Home") next = tabBtns[0];
      if (e.key === "End") next = tabBtns[tabBtns.length - 1];
      if (next){ e.preventDefault(); selectTab(next, true); }
    });
  });

  /* editor: ejecutar petición de ejemplo */
  var runBtn = document.getElementById("run-btn");
  var respBox = document.getElementById("editor-response");
  var respStatus = document.getElementById("resp-status");
  var respMs = document.getElementById("resp-ms");
  var latencies = [38, 42, 35, 47], runCount = 0;
  if (runBtn && respBox){
    runBtn.addEventListener("click", function(){
      if (runBtn.disabled) return;
      var finish = function(){
        runCount++;
        respBox.classList.remove("busy");
        respStatus.textContent = "200 OK";
        respMs.textContent = latencies[runCount % latencies.length] + " ms";
        runBtn.disabled = false;
      };
      if (reducedMotion){ finish(); return; }
      runBtn.disabled = true;
      respBox.classList.add("busy");
      respStatus.textContent = "···";
      respMs.textContent = lang === "en" ? "sending" : "enviando";
      setTimeout(finish, 650);
    });
  }

  /* editor: inclinación sutil siguiendo el puntero (solo escritorio) */
  var editorEl = document.getElementById("editor");
  if (editorEl && !reducedMotion && window.matchMedia("(hover:hover) and (pointer:fine)").matches){
    editorEl.addEventListener("pointermove", function(e){
      var r = editorEl.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      editorEl.style.setProperty("--ry", (x * 4).toFixed(2) + "deg");
      editorEl.style.setProperty("--rx", (-y * 4).toFixed(2) + "deg");
    });
    editorEl.addEventListener("pointerleave", function(){
      editorEl.style.setProperty("--ry", "0deg");
      editorEl.style.setProperty("--rx", "0deg");
    });
  }

  /* arquitectura interactiva por capas */
  var ARCH = {
    cliente:{
      es:{tag:"Cliente",title:"Angular · TypeScript",desc:"Interfaces empresariales cuando el proyecto requiere full-stack: componentes standalone, signals y estructura core / shared / features. La pantalla presenta y captura; las reglas viven en el backend.",chips:["Angular","TypeScript","SCSS","Signals"],rule:"// la pantalla consume contratos; no conoce la base de datos"},
      en:{tag:"Client",title:"Angular · TypeScript",desc:"Enterprise interfaces when a project calls for full-stack work: standalone components, signals, and a core / shared / features structure. The screen presents and captures; the rules live in the backend.",chips:["Angular","TypeScript","SCSS","Signals"],rule:"// the screen consumes contracts; it never sees the database"}
    },
    api:{
      es:{tag:"API",title:"ASP.NET Core · REST · JWT",desc:"El borde del sistema: controllers delgados que validan la entrada, autentican con JWT y delegan en la capa de aplicación. Contratos documentados con Swagger / OpenAPI para que otros equipos se integren sin adivinar.",chips:["ASP.NET Core","REST","JWT","Swagger / OpenAPI"],rule:"// controller delgado: valida, delega, responde"},
      en:{tag:"API",title:"ASP.NET Core · REST · JWT",desc:"The system's edge: thin controllers that validate input, authenticate with JWT, and delegate to the application layer. Contracts documented with Swagger / OpenAPI so other teams integrate without guessing.",chips:["ASP.NET Core","REST","JWT","Swagger / OpenAPI"],rule:"// thin controller: validate, delegate, respond"}
    },
    aplicacion:{
      es:{tag:"Aplicación",title:"Clean Architecture · SOLID",desc:"Casos de uso organizados por módulo, con DTOs, interfaces y servicios separados. Repository y Unit of Work abstraen los datos; las dependencias apuntan hacia el dominio, nunca al revés.",chips:["Clean Architecture","SOLID","Repository","Unit of Work"],rule:"// las reglas de negocio viven aquí, no en el controller ni en SQL"},
      en:{tag:"Application",title:"Clean Architecture · SOLID",desc:"Use cases organized by module, with DTOs, interfaces, and services separated. Repository and Unit of Work abstract the data; dependencies point toward the domain, never the other way.",chips:["Clean Architecture","SOLID","Repository","Unit of Work"],rule:"// business rules live here, not in the controller or in SQL"}
    },
    datos:{
      es:{tag:"Datos",title:"SQL Server · EF Core · T-SQL",desc:"Modelado pensado para durar: claves e índices con criterio, stored procedures donde aportan y consultas medidas con su plan de ejecución antes de optimizar. EF Core para el día a día; T-SQL cuando el rendimiento manda.",chips:["SQL Server","EF Core","T-SQL","Optimización"],rule:"// primero el plan de ejecución, después la optimización"},
      en:{tag:"Data",title:"SQL Server · EF Core · T-SQL",desc:"Modeling built to last: keys and indexes with intent, stored procedures where they earn their place, and queries measured with their execution plan before optimizing. EF Core for the everyday; T-SQL when performance rules.",chips:["SQL Server","EF Core","T-SQL","Query tuning"],rule:"// execution plan first, optimization second"}
    }
  };
  var archBtns = Array.prototype.slice.call(document.querySelectorAll(".arch-layer[data-layer]"));
  var archDetail = document.getElementById("arch-detail");
  var currentLayer = "api";
  function renderArch(){
    if (!archDetail || !ARCH[currentLayer]) return;
    var d = ARCH[currentLayer][lang] || ARCH[currentLayer].es;
    archBtns.forEach(function(b){
      var on = b.getAttribute("data-layer") === currentLayer;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var panel = document.getElementById("arch-panel");
    if (panel) panel.setAttribute("aria-labelledby", "arch-tab-" + currentLayer);
    archDetail.innerHTML = '<span class="ad-tag">' + esc(d.tag) + '</span>'
      + '<h3>' + esc(d.title) + '</h3><p>' + esc(d.desc) + '</p>'
      + '<ul class="tags">' + d.chips.map(function(c){ return '<li>' + esc(c) + '</li>'; }).join("") + '</ul>'
      + '<p class="arch-rule">' + esc(d.rule) + '</p>';
  }
  archBtns.forEach(function(btn, i){
    btn.addEventListener("click", function(){ currentLayer = btn.getAttribute("data-layer"); renderArch(); });
    btn.addEventListener("keydown", function(e){
      var next = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") next = archBtns[(i + 1) % archBtns.length];
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = archBtns[(i - 1 + archBtns.length) % archBtns.length];
      if (e.key === "Home") next = archBtns[0];
      if (e.key === "End") next = archBtns[archBtns.length - 1];
      if (next){ e.preventDefault(); currentLayer = next.getAttribute("data-layer"); renderArch(); next.focus(); }
    });
  });
  renderArch();

  /* filtro de proyectos por frente */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-bar [data-filter]"));
  var workCards = Array.prototype.slice.call(document.querySelectorAll(".work-card[data-cat]"));
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      workCards.forEach(function(card){
        var cats = (card.getAttribute("data-cat") || "").split(" ");
        card.hidden = !(f === "all" || cats.indexOf(f) !== -1);
      });
    });
  });

  window.__syncPersonality = function(){ renderArch(); };  /* mobile nav */
  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.textContent = open ? "✕" : "☰";
  });
  nav.addEventListener("click", function(e){
    if (e.target.closest("a")){ nav.classList.remove("open"); burger.setAttribute("aria-expanded","false"); burger.textContent = "☰"; }
  });

  /* contact: direct actions only — copy email with in-page feedback */
  var copyBtn = document.getElementById("copy-email");
  var copyStatus = document.getElementById("copy-status");
  if (copyBtn){
    copyBtn.addEventListener("click", function(){
      var done = function(){
        copyStatus.textContent = lang === "en" ? "Email copied!" : "¡Correo copiado!";
        setTimeout(function(){ copyStatus.textContent = ""; }, 3000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText("pinales946@gmail.com").then(done, function(){
          copyStatus.textContent = "pinales946@gmail.com";
        });
      } else {
        copyStatus.textContent = "pinales946@gmail.com";
      }
    });
  }

  /* active section in the main nav */
  if ("IntersectionObserver" in window){
    var navLinks = {};
    nav.querySelectorAll("a[href^='#']").forEach(function(a){ navLinks[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (!entry.isIntersecting) return;
        Object.keys(navLinks).forEach(function(k){ navLinks[k].removeAttribute("aria-current"); });
        var link = navLinks[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, {rootMargin:"-40% 0px -55% 0px"});
    ["inicio","proyectos","dominio","sobre-mi","experiencia","contacto"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* CV download: real PDF in assets/, linked from the header and hero buttons */
  document.getElementById("year").textContent = new Date().getFullYear();
})();