
(function(){
  "use strict";
  var EN = {
    skip:"Skip to content",
    nav_home:"Home", nav_dom:"Areas", nav_about:"About", nav_exp:"Experience", nav_projects:"Projects", nav_contact:"Contact",
    hello:"Hi, I'm José Javier Pinales.",
    h1_a:"Backend APIs and systems", h1_b:"built with .NET and SQL Server.",
    lede:"I work at the Dominican Republic's Ministry of Public Administration, building institutional systems with C#, ASP.NET Core, and SQL Server. This page shows that work alongside my personal projects on GitHub.",
    cta_projects:"View projects", cta_cv:"Download CV", cta_cv_head:"Download CV", cta_contact:"Contact",
    status:"Open to remote roles in Latin America",
    status_loc:"Dominican Republic · UTC−4",
    panel_title:"fig. 01 — how I structure an application",
    l1_tag:"Client", l3_tag:"Application", l4_tag:"Data",
    proj_kicker:"Projects", proj_h_a:"What I've built,", proj_h_b:"with teams and on my own.",
    proj_sub:"On the institutional projects I was part of a team, and I describe only my technical part. The personal ones are mine end to end, with the code on GitHub. Each card opens its full case.",
    case_open:"View case study", case_back:"Back to projects",
    pay_kicker:"Personal project · GitHub", pay_badge:"In development · week 1 of 4",
    pay_desc:"A payments API I'm building week by week — currently on week 1 of 4: creating a payment without duplicating it if the client retries, publishing it through an outbox to RabbitMQ, and reporting the result with signed webhooks. The payment provider is simulated for now.",
    pay_org:"Designed and being built by me · .NET 10",
    pay_mock_1s:"Create the payment", pay_mock_2s:"201 · 200 · 409, no duplicates",
    pay_mock_3s:"Reliable publishing", pay_mock_4s:"Retries and DeadLetter",
    pay_figcap:"Representation of a payment's flow, not a screenshot.",
    pay_problem:"With payments, a client retry or a failure halfway through must not end in a duplicate charge or a notification that never arrives.",
    pay_role:"Personal project: full design and development, on a 4-week plan. The week 1 base is already in the public repository.",
    pay_arch:"Modular monolith on .NET 10 with Vertical Slice and lightweight CQRS without MediatR, Minimal APIs, and Payments and Webhooks modules organized by use case.",
    pay_done_h:"Done in week 1",
    pay_d1:"Idempotency with Idempotency-Key: 201 on create, 200 on repeat, 409 if the payload changes",
    pay_d2:"Outbox/inbox to publish and consume messages without losing them",
    pay_d3:"HMAC-signed webhook with retries and DeadLetter",
    pay_d4:"Simulated payment provider, SQL Server, and RabbitMQ via Docker Compose",
    pay_d5:"Swagger UI in Development, unit and integration tests; flow verified 9/9 in a harness",
    pay_todo_h:"Pending — not implemented yet",
    pay_t1:"Complete weeks 2 to 4 of the plan",
    pay_t2:"Replace the simulated provider with a real one",
    pay_t3:"Deployment beyond local: it runs with Docker Compose today, not in production",
    pay_repo:"View repository",
    jd_kicker:"Personal project", jd_badge:"On hold: desktop agent still to build",
    jd_desc:"Remote access built for developers: connect to your own machines from the browser, with code-based approval. The API (.NET 10) and the web app (Angular) are done and tested locally; the agent that has to run on the target PC is still missing, which is why the project is on hold.",
    jd_org:"Designed and built by me · .NET 10 API + Angular web",
    figcap:"Real screenshot of the JaviDesk home page.",
    figcap2:"Real screenshot: SISMAP Centros Educativos home page.",
    figcap2b:"Real screenshot: education-center ranking and provincial map.",
    figcap6:"Real screenshot: new ASFL registration and sign-in on SIGASFL.",
    visit_site:"Visit official site", visit_site2:"Visit official site",
    sigasfl_kind:"Institutional project", limited3:"Limited details",
    sigasfl_desc:"Registration and management platform for non-profit associations (ASFL): enrollment of new associations and application tracking. I took part in its development and maintenance; as an institutional system, I describe it here only in general terms.",
    sigasfl_org:"Part of the team · Development and maintenance",
    tag_registry:"Institutional registry", tag_integration2:"System integration", tag_modern2:"Modernization",
    figcap3:"Representation of a procedure's flow, not a screenshot.",
    figcap4:"Representation of the authentication flow, not a screenshot.",
    figcap5:"Representation of the layer structure, not a screenshot.",
    case_problem:"Problem", case_role:"My role", case_arch:"Architecture",
    jd_problem:"General-purpose remote-access tools don't cover a developer's workflow well: terminal access, local ports, and fast sessions between their own machines.",
    jd_role:"Product design plus development of the API and the web app. Module-based architecture, with the project's rules documented in the repository.",
    jd_arch:"Layered .NET 10 API, with Application split into Dtos, Interfaces, and Services per module. Angular web app organized as core / shared / features / layouts, with standalone components and signals.",
    jd_done_h:"Done and tested locally",
    jd_d1:"Sign-up, login, rotating refresh tokens, password recovery and change with JWT",
    jd_d2:"Devices and sessions with code-based approval or rejection",
    jd_d3:"Real-time communication between web and API with SignalR",
    jd_d4:"Migrations applied on SQL Server and automated tests passing",
    jd_d5:"Angular web app connected to the API: login, dashboard, session, settings, and history",
    jd_todo_h:"Pending — not implemented yet",
    jd_t1:"Desktop agent (WPF) for the target PC",
    jd_t2:"Remote screen over WebRTC from the browser",
    jd_t3:"Remote terminal",
    jd_t4:"Port forwarding to local services",
    jd_t5:"File transfer and shared clipboard",
    jd_api:"API repo", jd_web:"Web repo",
    limited:"Limited details", limited2:"Limited details",
    sismap_kind:"Institutional project · MAP",
    sismap_desc:"Monitoring system for education centers: management and learning indicators, with a ranking by province. I was part of the development team, working on the backend.",
    sismap_org:"Part of the development team · .NET backend",
    tag_modular2:"Modular architecture", tag_docs2:"Document management",
    tag_sqlopt2:"SQL optimization",
    bc_kind:"Institutional project · MAP",
    bc_desc:"State program to simplify government procedures (decree 640-20). I worked on the technical side: backend services and integration between institutions to digitize procedures and remove manual steps.",
    bc_org:"Part of the technical team · System integration",
    bc_mock_1:"Request", bc_mock_1s:"Online application",
    bc_mock_2:"Validation", bc_mock_2s:"Checked across institutions",
    bc_mock_3:"Resolution", bc_mock_3s:"Answer to the citizen",
    tag_integration:"System integration", tag_modern:"Modernization",
    oss_kind:"Personal project · GitHub", oss_kind2:"Personal project · GitHub",
    sso_desc:"Single sign-on (SSO) service in .NET 8: several applications share one identity point and validate JWT tokens, instead of each implementing its own login.",
    sso_org:"Personal project · .NET 8",
    sso_mock_app:"Another system", sso_mock_app_s:"integration",
    sso_mock_core:"Centralized identity",
    api_desc:"The template I start new .NET 8 APIs from: separated layers, authentication, and Repository / Unit of Work already set up. The JaviDesk API started from this base.",
    api_org:"Personal project · .NET 8",
    api_mock_ok:"Repository + Unit of Work",
    see_github:"View repository", see_github2:"View repository",
    proj_note:"// JaviDesk, SISMAP Centros Educativos, and SIGASFL: real screenshots. payments-api, Burocracia Cero, sso-universal-auth, and Api-Base: representations built into this page. For institutional systems I show no code or internal details.",
    about_kicker:"About me", about_h_a:"Backend developer", about_h_b:"since 2022.",
    about_p1:"I'm a software developer working mainly on backend with C# and ASP.NET Core. Since 2022 I've built systems for Dominican public institutions: first at the Ministry of Economy, Planning and Development (MEPyD) and, since April 2025, at the Ministry of Public Administration (MAP).",
    about_p2:"My day-to-day work is designing REST APIs, modeling SQL Server databases, integrating systems that didn't talk to each other, and maintaining applications already in production. I organize code in layers and modules — Clean Architecture, SOLID, Repository, and Unit of Work — because these systems are maintained by more than one person, over years.",
    about_p3:"When a project needs it, I also build the Angular frontend. I'm studying Software Engineering at UNICARIBE and publish personal projects on GitHub, where you can see how I write and organize code.",
    tech_kicker:"Technologies", tech_h:"Tech stack.",
    tech_sub:"Ordered by what I use most: backend and data first.",
    focus1:"Daily use", focus2:"Daily use", focus3:"Daily use",
    t_modular:"Modular architecture", tech_db:"Databases", t_qopt:"Query optimization",
    tech_eng:"Software engineering", t_ci:"Continuous integration", t_quality:"Software quality",
    tech_devops:"DevOps & tooling",
        exp_kicker:"Experience", exp_h:"Work experience.",
    job1_when:"April 2025 — Present", job1_role:"Software Developer",
    job1_org:"Ministry of Public Administration (MAP) · Dominican Republic",
    job1_desc:"Development and maintenance of institutional systems, including SISMAP Centros Educativos. Backend work with .NET and SQL Server: REST APIs, indicator processing, document management, and query optimization.",
    tag_modular:"Modular architecture",
    job2_when:"September 2022 — May 2025", job2_role:"Software Developer",
    job2_org:"Ministry of Economy, Planning and Development (MEPyD) · Dominican Republic",
    job2_desc:"Development of applications and integrations for institutional management: .NET backend, API design, SQL Server database modeling and optimization, and reporting with SQL Server Reporting Services.",
    edu_kicker:"Background", edu_h:"Education",
    edu1_state:"In progress · Expected graduation: July 2027", edu1_h:"Software Engineering",
    edu2_state:"Completed", edu2_h:"Higher Technician in Software Development",
    edu3_state:"Completed", edu3_h:"Professional Technician",
    contact_kicker:"Contact",
    contact_avail:"Open to remote roles in Latin America",
    contact_h:"Let's talk",
    contact_phrase:"If you're hiring a .NET backend developer for a remote team in Latin America, write to me by email or LinkedIn. You can also download my CV.",
    contact_email_btn:"Send an email",
    contact_copy:"Copy email",
    ch_loc_v:"Dominican Republic · UTC−4",
    contact_meta_role:"Software Engineer | .NET Backend Developer",
    contact_meta_lang:"Spanish (native) · English (basic)",
    run_btn:"Run", resp_example:"// sample response",
    arch_hint:"// select a layer",
    dom_kicker:"Areas of work", dom_h_a:"What I work on", dom_h_b:"every day.",
    dom_sub:"Each area links to the project where it's applied.",
    dom1_h:"REST APIs",
    dom1_p:"ASP.NET Core endpoints with JWT authentication and contracts documented in Swagger / OpenAPI.",
    dom2_p:"Layers separated by module: DTOs, interfaces, and services. Repository and Unit of Work for data access.",
    dom3_h:"SQL Server",
    dom3_p:"Modeling, stored procedures, and indexes. When a query runs slow, I check the execution plan before changing anything.",
    dom4_h:"Authentication & identity",
    dom4_p:"JWT with rotating refresh tokens and per-session authorization, as in JaviDesk and sso-universal-auth.",
    dom5_h:"System integration",
    dom5_p:"Connecting institutional systems that don't share data, with traceability of what gets exchanged.",
    dom6_h:"Deployment & environments",
    dom6_p:"Docker for reproducible environments; Azure DevOps and IIS in institutional work.",
    filter_all:"All", filter_backend:".NET backend", filter_inst:"Institutional", filter_open:"Open source",
    foot_role:"Software Engineer | .NET Backend Developer", foot_top:"Back to top ↑"
  };

  /* ---------- logos de tecnologías: logo oficial si existe, glifo si es un concepto ---------- */
  var TECH_GLYPHS = {
    layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    blocks:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    broadcast:'<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
    exchange:'<path d="M4 7h13M13 3l4 4-4 4M20 17H7M11 21l-4-4 4-4"/>',
    file:'<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v4h4M9 13h6M9 17h6"/>',
    gauge:'<path d="M4 15a8 8 0 1 1 16 0"/><path d="M12 15l4-4"/><circle cx="12" cy="15" r="1.4"/><path d="M3 19h18"/>',
    link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 1 0-6-6l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 1 0 6 6l1.5-1.5"/>',
    refresh:'<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>',
    building:'<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M16 9h3a1 1 0 0 1 1 1v11"/><path d="M8 7h2m-2 4h2m-2 4h2"/>',
    database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    shapes:'<circle cx="8" cy="8" r="4"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M17 3l4 7h-8l4-7Z"/>',
    sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
    pattern:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    infinity:'<path d="M8 12c-2 0-4-1.8-4-4s1.8-4 4-4c3 0 5 8 8 8 2 0 4-1.8 4-4s-1.8-4-4-4c-3 0-5 8-8 8Z"/>',
    badge:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    filter:'<path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z"/>',
    server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    activity:'<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
    chart:'<path d="M5 20V11M11 20V4M17 20v-6M3 20h18"/>',
    clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0M9 12h6M9 16h4"/>',
    package:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>'
  };
  function techLogo(file){
    var wide = file.indexOf("wordmark") !== -1;
    return '<img class="tech-logo' + (wide ? " wide" : "") + '" src="assets/tech/' + file + '.svg" alt="" aria-hidden="true" width="' + (wide ? 27 : 18) + '" height="18" decoding="async">';
  }
  function techGlyph(name, color){
    return '<svg class="tech-glyph" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TECH_GLYPHS[name] + '</svg>';
  }
  function techIcon(label){
    var t = label.toLowerCase();
    function has(s){ return t.indexOf(s) !== -1; }
    if (has("asp.net")) return techLogo("dotnet-wordmark");
    if (has("c#")) return techLogo("csharp");
    if (has(".net")) return techLogo("dotnet");
    if (has("angular")) return techLogo("angular");
    if (has("signalr")) return techGlyph("broadcast", "#A99BFF");
    if (has("jwt")) return techLogo("jwt");
    if (has("sql server") || has("t-sql") || has("ssrs") || has("reporting services")) return techLogo("sqlserver");
    if (has("ef core") || has("entity framework")) return techGlyph("database", "#A99BFF");
    if (has("repository")) return techGlyph("database", "#38BDF8");
    if (has("unit of work")) return techGlyph("package", "#38BDF8");
    if (has("clean architecture")) return techGlyph("layers", "#A99BFF");
    if (has("modular")) return techGlyph("blocks", "#38BDF8");
    if (has("rest")) return techGlyph("exchange", "#34D399");
    if (has("document")) return techGlyph("file", "#FBBF24");
    if (has("optim") || has("query tuning")) return techGlyph("gauge", "#34D399");
    if (has("integra")) return techGlyph("link", "#38BDF8");
    if (has("modern")) return techGlyph("refresh", "#34D399");
    if (has("regist")) return techGlyph("building", "#FBBF24");
    if (has("indicador") || has("indicator")) return techGlyph("chart", "#38BDF8");
    if (has("servicios backend") || has("backend services")) return techGlyph("server", "#A99BFF");
    if (has("solicitud") || has("application management")) return techGlyph("clipboard", "#FBBF24");
    if (has("rabbitmq")) return techLogo("rabbitmq");
    if (has("swagger") || has("openapi")) return techLogo("swagger");
    if (has("docker")) return techLogo("docker");
    if (has("github")) return techLogo("github");
    if (t === "git") return techLogo("git");
    if (has("azure devops")) return techLogo("azuredevops");
    if (has("jira")) return techLogo("jira");
    if (has("postman")) return techLogo("postman");
    if (has("typescript")) return techLogo("typescript");
    if (has("javascript")) return techLogo("javascript");
    if (has("html5")) return techLogo("html5");
    if (has("css3")) return techLogo("css3");
    if (has("scss") || has("sass")) return techLogo("sass");
    if (has("linq")) return techGlyph("filter", "#A99BFF");
    if (has("stored")) return techGlyph("database", "#F87171");
    if (has("solid")) return techGlyph("shapes", "#FBBF24");
    if (has("clean code")) return techGlyph("sparkle", "#34D399");
    if (has("design patterns")) return techGlyph("pattern", "#38BDF8");
    if (has("scrum")) return techGlyph("refresh", "#34D399");
    if (has("continua") || has("continuous")) return techGlyph("infinity", "#38BDF8");
    if (has("calidad") || has("quality")) return techGlyph("badge", "#34D399");
    if (has("iis")) return techGlyph("server", "#38BDF8");
    if (has("signals")) return techGlyph("activity", "#F472B6");
    return techGlyph("layers", "#38BDF8");
  }
  function decorateChips(root){
    var scope = (root && root.querySelectorAll) ? root : document;
    Array.prototype.slice.call(scope.querySelectorAll(".tags li, .tech-row li")).forEach(function(li){
      if (li.querySelector(".tech-logo, .tech-glyph")) return;
      var label = li.textContent.trim();
      if (label) li.insertAdjacentHTML("afterbegin", techIcon(label));
    });
  }
  decorateChips(document);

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
    decorateChips(document); /* el cambio de idioma reescribe el texto y borra el logo: se repone */
    btnEs.setAttribute("aria-pressed", next === "es" ? "true" : "false");
    btnEn.setAttribute("aria-pressed", next === "en" ? "true" : "false");
    document.title = "José Javier Pinales Alvarado — Software Engineer | .NET Backend Developer";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", next === "en"
      ? "José Javier Pinales Alvarado, .NET backend developer in the Dominican Republic. Institutional systems with C#, ASP.NET Core, and SQL Server; personal projects on GitHub."
      : "José Javier Pinales Alvarado, desarrollador backend .NET en República Dominicana. Sistemas institucionales con C#, ASP.NET Core y SQL Server; proyectos personales en GitHub.");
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
    "payments-api": {
      mono:true,
      media:{
        es:'<div class="visual v-slate" role="img" aria-label="Representación visual de payments-api: crear pago con idempotencia, outbox a RabbitMQ y webhook firmado"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>POST /payments</strong><span>Crear el pago</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Idempotency-Key</strong><span>201 · 200 · 409 sin duplicar</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Outbox → RabbitMQ</strong><span>Publicación confiable</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Webhook HMAC</strong><span>Reintentos y DeadLetter</span></div></div></div><p class="figcap">Representación del flujo de un pago, no una captura.</p>',
        en:'<div class="visual v-slate" role="img" aria-label="Visual representation of payments-api: create a payment with idempotency, outbox to RabbitMQ, and a signed webhook"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>POST /payments</strong><span>Create the payment</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Idempotency-Key</strong><span>201 · 200 · 409, no duplicates</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Outbox → RabbitMQ</strong><span>Reliable publishing</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Webhook HMAC</strong><span>Retries and DeadLetter</span></div></div></div><p class="figcap">Representation of a payment’s flow, not a screenshot.</p>'
      },
      es:{
        kicker:"Proyecto personal · GitHub", title:"payments-api",
        lede:"API de pagos en .NET 10 que estoy construyendo por semanas: voy en la 1 de 4. La base ya crea pagos sin duplicarlos ante reintentos, los publica con outbox hacia RabbitMQ y avisa el resultado con webhooks firmados. El proveedor de pagos es simulado y no hay despliegue en producción.",
        status:"En desarrollo · semana 1 de 4", type:"Proyecto personal · API de pagos", role:"Lo diseñé y lo estoy desarrollando completo",
        stack:[".NET 10","C#","SQL Server","RabbitMQ","Docker","Swagger / OpenAPI"],
        links:[["Repositorio en GitHub — payments-api","https://github.com/Pinales004/payments-api"]],
        facts:{h:"Datos del avance",stats:[["9/9","flujo verificado en harness"],["1 de 4","semana del plan"],["201 · 200 · 409","respuestas de idempotencia"],["2","módulos: Payments y Webhooks"]],note:"Proyecto en desarrollo; corre en local con Docker Compose, sin producción."},
        sections:[
          {h:"Qué es",p:["Una API para crear pagos y notificar su resultado. La estoy haciendo como proyecto personal, con un plan de 4 semanas, para trabajar los problemas propios de pagos: reintentos, mensajes que no se pueden perder y avisos que el cliente debe poder verificar."]},
          {h:"El problema",p:["Si un cliente reintenta la creación de un pago porque no recibió respuesta, el sistema no puede cobrar dos veces. Y si la API guarda el pago pero cae antes de publicar el mensaje, el aviso nunca sale. Son los dos fallos que la base de la semana 1 ataca primero."]},
          {h:"Mi participación",p:["Proyecto personal: diseño y desarrollo completos. La base de la semana 1 está publicada en mi GitHub (Pinales004/payments-api) y la sigo avanzando por semanas."]},
          {h:"Arquitectura",items:["<strong>Monolito modular</strong> en .NET 10: módulos Payments y Webhooks, cada uno organizado por casos de uso.","<strong>Vertical Slice + CQRS ligero</strong> sin MediatR: cada caso de uso vive completo en su carpeta, sin capas que solo reenvían llamadas.","<strong>Minimal APIs</strong> como superficie HTTP, con Swagger UI disponible en Development.","<strong>SQL Server</strong> para los datos y <strong>RabbitMQ</strong> para los mensajes; todo levanta con Docker Compose."]},
          {h:"Decisiones técnicas",items:["Idempotencia con Idempotency-Key: 201 al crear, 200 si se repite la misma petición y 409 si la misma clave llega con otro contenido.","Outbox/inbox: el mensaje se guarda en la misma transacción que el pago y se publica después, sin perderlo si algo cae en el medio.","Webhook firmado con HMAC para que el cliente verifique el origen, con reintentos y DeadLetter cuando la entrega no se logra.","Proveedor de pagos simulado: primero el flujo y sus garantías, después la integración real."]},
          {h:"Estado",items:[["Base de la semana 1 en el repositorio público, con tests unitarios e integración.","done"],["Flujo completo verificado 9/9 en harness.","done"],["Semanas 2 a 4 del plan, proveedor real y despliegue fuera de local: pendientes.","todo"]]}
        ]
      },
      en:{
        kicker:"Personal project · GitHub", title:"payments-api",
        lede:"A payments API on .NET 10 that I'm building week by week: currently week 1 of 4. The base already creates payments without duplicating them on retries, publishes them through an outbox to RabbitMQ, and reports the result with signed webhooks. The payment provider is simulated and there is no production deployment.",
        status:"In development · week 1 of 4", type:"Personal project · Payments API", role:"Designed and being built by me",
        stack:[".NET 10","C#","SQL Server","RabbitMQ","Docker","Swagger / OpenAPI"],
        links:[["GitHub repository — payments-api","https://github.com/Pinales004/payments-api"]],
        facts:{h:"Progress so far",stats:[["9/9","flow verified in a harness"],["1 of 4","week of the plan"],["201 · 200 · 409","idempotency responses"],["2","modules: Payments and Webhooks"]],note:"Project in development; runs locally with Docker Compose, not in production."},
        sections:[
          {h:"What it is",p:["An API to create payments and notify their result. I'm building it as a personal project, on a 4-week plan, to work through the problems specific to payments: retries, messages that must not be lost, and notifications the client can verify."]},
          {h:"The problem",p:["If a client retries creating a payment because it never got a response, the system must not charge twice. And if the API saves the payment but crashes before publishing the message, the notification never goes out. Those are the two failures the week 1 base tackles first."]},
          {h:"My role",p:["Personal project: full design and development. The week 1 base is published on my GitHub (Pinales004/payments-api) and I keep advancing it week by week."]},
          {h:"Architecture",items:["<strong>Modular monolith</strong> on .NET 10: Payments and Webhooks modules, each organized by use case.","<strong>Vertical Slice + lightweight CQRS</strong> without MediatR: each use case lives complete in its folder, with no layers that only forward calls.","<strong>Minimal APIs</strong> as the HTTP surface, with Swagger UI available in Development.","<strong>SQL Server</strong> for data and <strong>RabbitMQ</strong> for messages; everything comes up with Docker Compose."]},
          {h:"Technical decisions",items:["Idempotency with Idempotency-Key: 201 on create, 200 when the same request repeats, and 409 when the same key arrives with a different payload.","Outbox/inbox: the message is stored in the same transaction as the payment and published afterwards, so it isn't lost if something fails in between.","HMAC-signed webhook so the client can verify the origin, with retries and DeadLetter when delivery fails.","Simulated payment provider: the flow and its guarantees first, the real integration later."]},
          {h:"Status",items:[["Week 1 base in the public repository, with unit and integration tests.","done"],["Full flow verified 9/9 in a harness.","done"],["Weeks 2 to 4 of the plan, a real provider, and deployment beyond local: pending.","todo"]]}
        ]
      }
    },
    "javidesk": {
      mono:true,
      media:{
        es:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/67271c4062.webp 800w, assets/img/7af47f7931.webp 1280w, assets/img/1d970bc474.webp 1901w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/c0c70d49ca.png" width="1901" height="942" loading="lazy" decoding="async" alt="Captura real de JaviDesk: página principal con acceso remoto para desarrolladores y terminal integrada"></picture><figcaption class="figcap">Captura real de la página principal de JaviDesk.</figcaption></figure>',
        en:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/67271c4062.webp 800w, assets/img/7af47f7931.webp 1280w, assets/img/1d970bc474.webp 1901w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/c0c70d49ca.png" width="1901" height="942" loading="lazy" decoding="async" alt="Real screenshot of JaviDesk: home page with remote access for developers and integrated terminal"></picture><figcaption class="figcap">Real screenshot of the JaviDesk home page.</figcaption></figure>'
      },
      es:{
        kicker:"Proyecto personal", title:"<JaviDesk/>",
        lede:"Acceso remoto pensado para desarrolladores: conectarse a tus propios equipos desde el navegador, solicitando acceso con el código de la PC destino y con aprobación de esa máquina. La API y la web están hechas y probadas en local; el proyecto está en pausa porque falta el agente de escritorio que debe correr en la PC destino.",
        status:"En pausa: falta el agente de escritorio", type:"Producto personal · API + Web", role:"Lo diseñé y desarrollé completo",
        stack:[".NET 10","Angular","SignalR","JWT","SQL Server","Clean Architecture"],
        links:[["Repositorio API en GitHub","https://github.com/Pinales004/JaviDesk"],["Repositorio Web en GitHub","https://github.com/Pinales004/JaviDesk-Web"]],
        sections:[
          {h:"Qué es",p:["Una herramienta para llegar a tu propio entorno de desarrollo —tu PC principal, tu laptop, tu servidor local— desde el navegador. Se solicita acceso con el código de la PC destino y esa máquina aprueba o rechaza la sesión. No hace falta cuenta para conectar con una PC; registrarse permite guardar y gestionar más equipos."]},
          {h:"El problema",p:["Las herramientas de acceso remoto comunes están pensadas para soporte técnico, no para el trabajo de un desarrollador: terminal, puertos locales de desarrollo, sesiones rápidas entre sus propias máquinas y transferencia de archivos de trabajo."]},
          {h:"Mi participación",p:["Es un proyecto personal: diseñé el producto y desarrollé la API y la web. La arquitectura es por módulos y las reglas del proyecto (buenas prácticas, SOLID) están documentadas en el repositorio."]},
          {h:"Arquitectura",p:["API .NET 10 en capas, con Application dividida en <strong>Dtos</strong>, <strong>Interfaces</strong> y <strong>Services</strong> por módulo (Auth, Devices, Sessions). La web Angular se organiza en core / shared / features / layouts, con componentes standalone y signals. La comunicación en tiempo real usa SignalR y los datos viven en SQL Server, con migraciones de Entity Framework Core."]},
          {h:"Desafíos técnicos",items:["Autenticación completa sin complicar el acceso: refresh tokens rotativos, recuperación de contraseña y revocación de los JWT anteriores al cambiar la clave.","Autorización por sesión en el hub de SignalR: que solo las partes de una sesión aprobada puedan comunicarse.","Aprobación por código: el equipo destino acepta o rechaza cada sesión, con límite de equipos para invitados sin cuenta.","El agente de escritorio: capturar la pantalla y controlar la PC destino exige una aplicación nativa (WPF); el navegador no puede hacerlo."]},
          {h:"Estado",p:["Hecho y probado en local: la API compila, las pruebas automatizadas pasan, la migración está aplicada en SQL Server y la web se probó en vivo contra la API."],items:[
            ["Registro, login, refresh rotativo, logout, recuperación y cambio de contraseña con JWT","done"],
            ["Equipos y sesiones con aprobación o rechazo por código","done"],
            ["Comunicación en tiempo real con SignalR entre web y API","done"],
            ["Web Angular conectada a la API: login, panel, sesión, configuración e historial","done"],
            ["Agente de escritorio (WPF) para la PC destino: pendiente, es el motivo de la pausa","todo"],
            ["Pantalla remota con WebRTC, terminal remota, port forwarding y transferencia de archivos: en diseño, no implementados","todo"]]}
        ]
      },
      en:{
        kicker:"Personal project", title:"<JaviDesk/>",
        lede:"Remote access built for developers: connect to your own machines from the browser by requesting access with the target PC’s code, approved on that machine. The API and the web app are done and tested locally; the project is on hold because the desktop agent that has to run on the target PC is still missing.",
        status:"On hold: desktop agent still to build", type:"Personal product · API + Web", role:"Designed and built by me",
        stack:[".NET 10","Angular","SignalR","JWT","SQL Server","Clean Architecture"],
        links:[["API repository on GitHub","https://github.com/Pinales004/JaviDesk"],["Web repository on GitHub","https://github.com/Pinales004/JaviDesk-Web"]],
        sections:[
          {h:"What it is",p:["A tool to reach your own development environment — your main PC, your laptop, your local server — from the browser. You request access with the target PC’s code, and that machine approves or rejects the session. No account is needed to connect to one PC; signing up lets you save and manage more devices."]},
          {h:"The problem",p:["General-purpose remote-access tools are built for tech support, not for a developer’s workflow: terminal access, local development ports, fast sessions between their own machines, and work-file transfer."]},
          {h:"My role",p:["It’s a personal project: I designed the product and built the API and the web app. The architecture is module-based, and the project’s rules (best practices, SOLID) are documented in the repository."]},
          {h:"Architecture",p:["Layered .NET 10 API, with Application split into <strong>Dtos</strong>, <strong>Interfaces</strong>, and <strong>Services</strong> per module (Auth, Devices, Sessions). The Angular web app is organized as core / shared / features / layouts, with standalone components and signals. Real-time communication uses SignalR, and data lives in SQL Server with Entity Framework Core migrations."]},
          {h:"Technical challenges",items:["Full authentication without making access cumbersome: rotating refresh tokens, password recovery, and revocation of prior JWTs on password change.","Per-session authorization in the SignalR hub: only the parties of an approved session may communicate.","Code-based approval: the target device accepts or rejects each session, with a device limit for guests without an account.","The desktop agent: capturing the screen and controlling the target PC requires a native application (WPF); the browser can’t do it."]},
          {h:"Status",p:["Done and tested locally: the API compiles, automated tests pass, the migration is applied on SQL Server, and the web app was tested live against the API."],items:[
            ["Sign-up, login, rotating refresh, logout, password recovery and change with JWT","done"],
            ["Devices and sessions with code-based approval or rejection","done"],
            ["Real-time communication between web and API via SignalR","done"],
            ["Angular web app connected to the API: login, dashboard, session, settings, and history","done"],
            ["Desktop agent (WPF) for the target PC: pending, and the reason for the pause","todo"],
            ["Remote screen over WebRTC, remote terminal, port forwarding, and file transfer: designed, not implemented","todo"]]}
        ]
      }
    },
    "sismap": {
      media:{
        es:'<div class="shot-duo"><figure class="shot"><picture><source type="image/webp" srcset="assets/img/1b6c81a90d.webp 800w, assets/img/545f1c259e.webp 1280w, assets/img/c4d0e5275b.webp 1903w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/e4de28b5b0.png" width="1903" height="937" loading="lazy" decoding="async" alt="Captura real de SISMAP Centros Educativos: portada"></picture><figcaption class="figcap">Captura real: portada de SISMAP Centros Educativos.</figcaption></figure><figure class="shot"><picture><source type="image/webp" srcset="assets/img/48d0b0d6a9.webp 800w, assets/img/aa6f47586c.webp 1280w, assets/img/c2621407b6.webp 1915w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/b409574c1b.png" width="1915" height="938" loading="lazy" decoding="async" alt="Captura real de SISMAP Centros Educativos: ranking de centros educativos con mapa provincial"></picture><figcaption class="figcap">Captura real: ranking de centros educativos y mapa provincial.</figcaption></figure></div>',
        en:'<div class="shot-duo"><figure class="shot"><picture><source type="image/webp" srcset="assets/img/1b6c81a90d.webp 800w, assets/img/545f1c259e.webp 1280w, assets/img/c4d0e5275b.webp 1903w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/e4de28b5b0.png" width="1903" height="937" loading="lazy" decoding="async" alt="Real screenshot of SISMAP Centros Educativos home page"></picture><figcaption class="figcap">Real screenshot: SISMAP Centros Educativos home page.</figcaption></figure><figure class="shot"><picture><source type="image/webp" srcset="assets/img/48d0b0d6a9.webp 800w, assets/img/aa6f47586c.webp 1280w, assets/img/c2621407b6.webp 1915w" sizes="(max-width: 900px) 92vw, 545px"><img src="assets/img/b409574c1b.png" width="1915" height="938" loading="lazy" decoding="async" alt="Real screenshot of SISMAP Centros Educativos: education-center ranking with provincial map"></picture><figcaption class="figcap">Real screenshot: education-center ranking and provincial map.</figcaption></figure></div>'
      },
      es:{
        kicker:"Proyecto institucional · Detalles limitados", title:"SISMAP Centros Educativos",
        lede:"SISMAP Centros Educativos es el Sistema de Monitoreo de la Administración Pública aplicado a los centros educativos: da seguimiento a indicadores de gestión y de aprendizaje, con ranking por provincia.",
        status:"En producción · Sitio oficial público", type:"Plataforma institucional · MAP / MINERD / MEPyD", role:"Parte del equipo de desarrollo · Backend .NET",
        stack:["Backend .NET","APIs REST","Arquitectura modular","Gestión documental","Procesamiento de indicadores","Optimización SQL"],
        links:[["Sitio oficial — sismap.gob.do","https://sismap.gob.do/centroseducativos/#/home"]],
        facts:{h:"Alcance que publica el sitio oficial",stats:[["1,529","centros educativos"],["932,160","estudiantes impactados"],["32","provincias"],["18","regionales"],["74","distritos"],["4","ámbitos"],["9","indicadores"],["43","subindicadores"],["136","evidencias por centro"]],note:"Cifras del sitio oficial de SISMAP Centros Educativos: describen el alcance de la plataforma, no resultados míos."},
        sections:[
          {h:"Qué es",p:["Es la versión del SISMAP orientada a centros educativos, impulsada por el Ministerio de Administración Pública (MAP) junto al Ministerio de Educación (MINERD) y el Ministerio de Economía, Planificación y Desarrollo (MEPyD). Cada centro reporta evidencias contra un marco común de ámbitos e indicadores, y la plataforma consolida ese avance en tableros y en un ranking nacional y provincial."]},
          {h:"El problema",p:["Sin un sistema común, dar seguimiento a miles de centros educativos depende de reportes dispersos y criterios distintos: no se puede comparar entre provincias ni saber dónde apoyar primero. SISMAP lo convierte en indicadores medibles, con evidencias por centro."]},
          {h:"Mi participación",p:["Formé parte del equipo de desarrollo, trabajando en el backend. Como es un sistema institucional, describo mi trabajo solo en términos técnicos generales, sin código ni información interna."]},
          {h:"Enfoque técnico",items:["Arquitectura modular: evaluación, documentos, indicadores y ranking como áreas separadas.","APIs REST para la web y los tableros de seguimiento.","Gestión documental de las evidencias de cada indicador.","Procesamiento y consolidación de indicadores por centro, distrito, regional y provincia.","Optimización de consultas SQL para los rankings y tableros, con miles de centros y evidencias."]},
          {h:"Desafíos del contexto",items:["Escala: más de mil quinientos centros reportando evidencias contra el mismo marco de indicadores.","Consistencia: el ranking provincial debe calcularse igual para todos, con reglas claras.","Trazabilidad: cada avance reportado debe tener su evidencia."]},
          {h:"Estado",p:["Está en producción y es de acceso público: la portada de Centros Educativos y el ranking con mapa provincial se pueden ver en el sitio oficial enlazado aquí."]}
        ]
      },
      en:{
        kicker:"Institutional project · Limited details", title:"SISMAP Centros Educativos",
        lede:"SISMAP Centros Educativos is the Public Administration Monitoring System applied to schools: it tracks management and learning indicators, with a ranking by province.",
        status:"In production · Public official site", type:"Institutional platform · MAP / MINERD / MEPyD", role:"Part of the development team · .NET backend",
        stack:[".NET backend","REST APIs","Modular architecture","Document management","Indicator processing","SQL optimization"],
        links:[["Official site — sismap.gob.do","https://sismap.gob.do/centroseducativos/#/home"]],
        facts:{h:"Scope published by the official site",stats:[["1,529","education centers"],["932,160","students reached"],["32","provinces"],["18","regional offices"],["74","districts"],["4","domains"],["9","indicators"],["43","sub-indicators"],["136","pieces of evidence per center"]],note:"Figures from the official SISMAP Centros Educativos site: they describe the platform’s scope, not my own results."},
        sections:[
          {h:"What it is",p:["It’s the SISMAP model applied to education centers, led by the Ministry of Public Administration (MAP) together with the Ministry of Education (MINERD) and the Ministry of Economy, Planning and Development (MEPyD). Each center reports evidence against a common framework of domains and indicators, and the platform consolidates that progress into dashboards and a national and provincial ranking."]},
          {h:"The problem",p:["Without a common system, monitoring thousands of education centers depends on scattered reports and uneven criteria: provinces can’t be compared, and it’s unclear where support is needed first. SISMAP turns that into measurable indicators, with evidence per center."]},
          {h:"My role",p:["I was part of the development team, working on the backend. As an institutional system, I describe my work only in general technical terms — no code or internal information."]},
          {h:"Technical focus",items:["Modular architecture: evaluation, documents, indicators, and ranking as separate areas.","REST APIs for the web app and the monitoring dashboards.","Document management for each indicator’s evidence.","Indicator processing and consolidation by center, district, regional office, and province.","SQL query optimization for rankings and dashboards, with thousands of centers and evidence records."]},
          {h:"Context challenges",items:["Scale: over fifteen hundred centers reporting evidence against the same indicator framework.","Consistency: the provincial ranking must be computed the same way for everyone, with clear rules.","Traceability: every reported advance must have its evidence."]},
          {h:"Status",p:["It’s in production and publicly accessible: the Education Centers home page and the ranking with provincial map are on the official site linked here."]}
        ]
      }
    },
    "burocracia-cero": {
      media:{
        es:'<div class="visual v-indigo" role="img" aria-label="Representación visual de Burocracia Cero: flujo digital de un trámite"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>Solicitud</strong><span>Solicitud en línea</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Validación</strong><span>Validación entre instituciones</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Resolución</strong><span>Respuesta al ciudadano</span></div></div></div><p class="figcap">Representación del flujo de un trámite, no una captura.</p>',
        en:'<div class="visual v-indigo" role="img" aria-label="Visual representation of Burocracia Cero: digital flow of a government procedure"><div class="flow-steps" aria-hidden="true"><div class="fstep"><span class="check">✓</span><strong>Request</strong><span>Online application</span></div><span class="farrow">→</span><div class="fstep"><span class="check">✓</span><strong>Validation</strong><span>Checked across institutions</span></div><span class="farrow">→</span><div class="fstep pending"><span class="check">→</span><strong>Resolution</strong><span>Answer to the citizen</span></div></div></div><p class="figcap">Representation of a procedure’s flow, not a screenshot.</p>'
      },
      es:{
        kicker:"Proyecto institucional · Detalles limitados", title:"Burocracia Cero",
        lede:"Burocracia Cero es el programa del Estado dominicano, creado por el decreto 640-20, para simplificar los trámites y servicios públicos. Lo coordinan el MAP, el Ministerio de la Presidencia (MINPRE), el Consejo Nacional de Competitividad (CNC) y la OGTIC.",
        status:"Programa nacional en curso", type:"Modernización del Estado · Decreto 640-20", role:"Parte del equipo técnico · Integración de sistemas",
        stack:[".NET","Integración de sistemas","Modernización de procesos","Servicios backend"],
        links:[],
        box:{h:"Marco del programa",p:"Creado por el decreto 640-20. Coordinación: MAP, MINPRE, CNC y OGTIC. Las cifras y resultados del programa son de las instituciones coordinadoras, no míos."},
        sections:[
          {h:"Qué es",p:["Un programa que revisa los trámites del Estado para simplificarlos y digitalizarlos: eliminar requisitos repetidos, conectar instituciones para que el ciudadano no lleve documentos que el propio Estado ya tiene, y pasar servicios a canales digitales."]},
          {h:"El problema",p:["Trámites presenciales con pasos manuales, documentos que se piden en varias instituciones y tiempos de respuesta largos."]},
          {h:"Mi participación",p:["Participé en la parte técnica de soluciones para digitalizar trámites y reducir pasos manuales, con servicios backend e integración entre sistemas. No describo detalles internos de los sistemas involucrados."]},
          {h:"Enfoque técnico",items:["Servicios backend para el flujo digital del trámite: solicitud, validación y resolución.","Integración entre instituciones para compartir información en lugar de pedirla de nuevo.","Actualización de aplicaciones existentes sin detener la operación diaria."]},
          {h:"Desafíos del contexto",items:["Coordinación entre instituciones: un mismo trámite puede pasar por varias, cada una con su sistema.","Procesos heredados: digitalizar sin romper las reglas administrativas y legales vigentes.","Adopción: que el canal digital sea de verdad más simple que ir en persona."]},
          {h:"Estado",p:["Es un programa nacional en curso, coordinado por MAP, MINPRE, CNC y OGTIC. Los resultados los publican las instituciones coordinadoras."]}
        ]
      },
      en:{
        kicker:"Institutional project · Limited details", title:"Burocracia Cero",
        lede:"Burocracia Cero (“Zero Bureaucracy”) is the Dominican State program, created by decree 640-20, to simplify government procedures and services. It is coordinated by MAP, the Ministry of the Presidency (MINPRE), the National Competitiveness Council (CNC), and OGTIC.",
        status:"National program in progress", type:"State modernization · Decree 640-20", role:"Part of the technical team · System integration",
        stack:[".NET","System integration","Process modernization","Backend services"],
        links:[],
        box:{h:"Program framework",p:"Created by decree 640-20. Coordination: MAP, MINPRE, CNC, and OGTIC. The program’s figures and results belong to the coordinating institutions, not to me."},
        sections:[
          {h:"What it is",p:["A program that reviews government procedures to simplify and digitize them: removing repeated requirements, connecting institutions so citizens don’t carry documents the State already holds, and moving services to digital channels."]},
          {h:"The problem",p:["In-person procedures with manual steps, documents requested by several institutions, and long response times."]},
          {h:"My role",p:["I worked on the technical side of solutions to digitize procedures and cut manual steps, through backend services and system integration. I don’t describe internal details of the systems involved."]},
          {h:"Technical focus",items:["Backend services for the procedure’s digital flow: request, validation, and resolution.","Integration between institutions to share information instead of asking for it again.","Updating existing applications without stopping day-to-day operations."]},
          {h:"Context challenges",items:["Coordination across institutions: a single procedure can pass through several, each with its own system.","Legacy processes: digitizing without breaking current administrative and legal rules.","Adoption: making the digital channel genuinely simpler than showing up in person."]},
          {h:"Status",p:["It’s a national program in progress, coordinated by MAP, MINPRE, CNC, and OGTIC. Results are published by the coordinating institutions."]}
        ]
      }
    },
    "sigasfl": {
      media:{
        es:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/b146b48459.webp 800w, assets/img/a453338ea4.webp 1280w, assets/img/95daec39c0.webp 1917w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/a453338ea4.webp" width="1917" height="943" loading="eager" decoding="async" alt="Captura real de SIGASFL: registro de nueva ASFL e inicio de sesión"></picture><figcaption class="figcap">Captura real: registro de nueva ASFL e inicio de sesión en SIGASFL.</figcaption></figure>',
        en:'<figure class="shot"><picture><source type="image/webp" srcset="assets/img/b146b48459.webp 800w, assets/img/a453338ea4.webp 1280w, assets/img/95daec39c0.webp 1917w" sizes="(max-width: 900px) 92vw, 1120px"><img src="assets/img/a453338ea4.webp" width="1917" height="943" loading="eager" decoding="async" alt="Real screenshot of SIGASFL: new ASFL registration and sign-in"></picture><figcaption class="figcap">Real screenshot: new ASFL registration and sign-in on SIGASFL.</figcaption></figure>'
      },
      es:{
        kicker:"Proyecto institucional · Detalles limitados", title:"SIGASFL",
        lede:"SIGASFL es el Sistema Integral de Gestión de las Asociaciones Sin Fines de Lucro: la plataforma del Centro Nacional de Fomento y Promoción de las ASFL (CASFL) que reúne en un solo sistema los procesos que la Ley 122-05 exige a estas organizaciones.",
        status:"En producción · Sitio oficial público", type:"Plataforma institucional · CASFL", role:"Parte del equipo · Desarrollo y mantenimiento",
        stack:["Registro institucional","Integración de sistemas","Modernización","Gestión de solicitudes"],
        links:[["Sitio oficial — sigasfl.gob.do","https://sigasfl.gob.do/"]],
        box:{h:"Marco legal",p:"Ley 122-05, que regula y fomenta las asociaciones sin fines de lucro en República Dominicana. El sistema integra los procesos de esa ley en una sola plataforma."},
        sections:[
          {h:"Qué es",p:["El punto de contacto digital de las asociaciones sin fines de lucro (ASFL) con el Estado: desde el registro de una nueva asociación hasta el seguimiento de sus obligaciones, con datos abiertos y consulta del estado de las solicitudes en curso."]},
          {h:"El problema",p:["Los procesos de una ASFL —habilitarse, registrarse, recibir subvenciones, rendir cuentas— involucran a varias instituciones. Sin una plataforma común, cada trámite se hace por separado, con documentos repetidos y poca trazabilidad."]},
          {h:"Mi participación",p:["Participé en el desarrollo y mantenimiento del sistema como parte del equipo. Como es una plataforma institucional, lo describo solo en términos generales, sin código ni información interna."]},
          {h:"Procesos que integra",items:["Habilitación sectorial de las asociaciones.","Registro nacional de ASFL e inscripción de nuevas organizaciones.","Gestión de subvenciones.","Rendiciones de cuentas.","Registro de actividades, con las instituciones compartiendo la información."]},
          {h:"Desafíos del contexto",items:["Interoperabilidad: varias instituciones trabajando sobre la misma información de cada asociación.","Trazabilidad: solicitudes, subvenciones y rendiciones con historial consultable.","Transparencia: datos abiertos sin exponer información que no debe ser pública."]},
          {h:"Estado",p:["Está en producción y es de acceso público en sigasfl.gob.do: registro de nueva ASFL, consulta de solicitudes en curso, datos abiertos e inicio de sesión para organizaciones registradas."]}
        ]
      },
      en:{
        kicker:"Institutional project · Limited details", title:"SIGASFL",
        lede:"SIGASFL is the Integrated Management System for Non-Profit Associations: the platform of the National Center for the Promotion of Non-Profit Associations (CASFL) that brings together, in a single system, the processes Law 122-05 requires of these organizations.",
        status:"In production · Public official site", type:"Institutional platform · CASFL", role:"Part of the team · Development and maintenance",
        stack:["Institutional registry","System integration","Modernization","Application management"],
        links:[["Official site — sigasfl.gob.do","https://sigasfl.gob.do/"]],
        box:{h:"Legal framework",p:"Law 122-05, which regulates and promotes non-profit associations in the Dominican Republic. The system integrates that law's processes into a single platform."},
        sections:[
          {h:"What it is",p:["The digital point of contact between non-profit associations (ASFL) and the State: from registering a new association to tracking its obligations, with open data and status lookup for applications in progress."]},
          {h:"The problem",p:["An ASFL’s processes — sectoral accreditation, registration, receiving grants, and financial reporting — involve several institutions. Without a common platform, each procedure happens separately, with repeated documents and little traceability."]},
          {h:"My role",p:["I took part in the system’s development and maintenance as part of the team. As an institutional platform, I describe it only in general terms — no code or internal information."]},
          {h:"Processes it integrates",items:["Sectoral accreditation of associations.","National ASFL registry and enrollment of new organizations.","Grant management.","Financial accountability reporting.","Activity registration, with institutions sharing the information."]},
          {h:"Context challenges",items:["Interoperability: several institutions working from the same information for each association.","Traceability: applications, grants, and accountability reports with a queryable history.","Transparency: open data without exposing information that shouldn't be public."]},
          {h:"Status",p:["It’s in production and publicly accessible at sigasfl.gob.do: new ASFL registration, application status lookup, open data, and sign-in for registered organizations."]}
        ]
      }
    },
    "sso-universal-auth": {
      mono:true,
      media:{
        es:'<div class="visual v-violet" role="img" aria-label="Representación visual de sso-universal-auth: aplicaciones conectadas a un servicio central de identidad que emite tokens JWT"><div class="sso-grid" aria-hidden="true"><div class="app-stack"><span class="app-box">App Web<small>Angular</small></span><span class="app-box">API<small>ASP.NET Core</small></span><span class="app-box">Otro sistema<small>integración</small></span></div><span class="farrow">→</span><div class="sso-core"><strong>SSO</strong><span>Identidad centralizada</span></div><span class="farrow">→</span><div class="token"><span class="k">"iss"</span>: <span class="v">"sso"</span><br><span class="k">"sub"</span>: <span class="v">"usuario"</span><br><span class="k">"exp"</span>: <span class="v">JWT ✓</span></div></div></div><p class="figcap">Representación del flujo de autenticación, no una captura.</p>',
        en:'<div class="visual v-violet" role="img" aria-label="Visual representation of sso-universal-auth: applications connected to a central identity service issuing JWT tokens"><div class="sso-grid" aria-hidden="true"><div class="app-stack"><span class="app-box">Web App<small>Angular</small></span><span class="app-box">API<small>ASP.NET Core</small></span><span class="app-box">Another system<small>integration</small></span></div><span class="farrow">→</span><div class="sso-core"><strong>SSO</strong><span>Centralized identity</span></div><span class="farrow">→</span><div class="token"><span class="k">"iss"</span>: <span class="v">"sso"</span><br><span class="k">"sub"</span>: <span class="v">"user"</span><br><span class="k">"exp"</span>: <span class="v">JWT ✓</span></div></div></div><p class="figcap">Representation of the authentication flow, not a screenshot.</p>'
      },
      es:{
        kicker:"Proyecto personal · GitHub", title:"sso-universal-auth",
        lede:"Servicio de inicio de sesión único (SSO) en .NET 8 con Clean Architecture: varias aplicaciones comparten el mismo punto de identidad y validan tokens JWT.",
        status:"Repositorio público en GitHub", type:"Proyecto personal · Servicio de identidad", role:"Lo diseñé y desarrollé completo",
        stack:[".NET 8","ASP.NET Core","JWT","Clean Architecture"],
        links:[["Repositorio en GitHub — sso-universal-auth","https://github.com/Pinales004/sso-universal-auth"]],
        sections:[
          {h:"Qué es",p:["Un servicio que centraliza la identidad: las aplicaciones delegan el inicio de sesión en el SSO y reciben un token JWT firmado, que pueden validar sin volver a pedir credenciales."]},
          {h:"El problema",p:["Cuando cada aplicación implementa su propio login, la seguridad se repite en cada una: contraseñas en varios lugares, reglas distintas y usuarios que deben registrarse una y otra vez."]},
          {h:"Mi participación",p:["Proyecto personal: lo diseñé y desarrollé completo para practicar arquitectura backend y seguridad de APIs."]},
          {h:"Arquitectura",p:["Clean Architecture en .NET 8: el dominio y la identidad separados de la infraestructura, los casos de uso de autenticación en la capa de aplicación y la emisión y validación de JWT como responsabilidad del servicio."]},
          {h:"Desafíos técnicos",items:["Seguridad de tokens: firma, expiración y validación estricta en cada aplicación consumidora.","Un contrato de integración claro, para que conectar una aplicación nueva sea sencillo.","Separación de responsabilidades para que la lógica de identidad no dependa del framework web."]},
          {h:"Estado",p:["Repositorio público en mi GitHub (Pinales004)."]}
        ]
      },
      en:{
        kicker:"Personal project · GitHub", title:"sso-universal-auth",
        lede:"Single sign-on (SSO) service in .NET 8 with Clean Architecture: several applications share one identity point and validate JWT tokens.",
        status:"Public repository on GitHub", type:"Personal project · Identity service", role:"Designed and built by me",
        stack:[".NET 8","ASP.NET Core","JWT","Clean Architecture"],
        links:[["GitHub repository — sso-universal-auth","https://github.com/Pinales004/sso-universal-auth"]],
        sections:[
          {h:"What it is",p:["A service that centralizes identity: applications delegate sign-in to the SSO and receive a signed JWT they can validate without asking for credentials again."]},
          {h:"The problem",p:["When every application implements its own login, security is duplicated in each one: passwords in several places, inconsistent rules, and users forced to register over and over."]},
          {h:"My role",p:["Personal project: I designed and built it end to end to practice backend architecture and API security."]},
          {h:"Architecture",p:["Clean Architecture on .NET 8: domain and identity separated from infrastructure, authentication use cases in the application layer, and JWT issuance and validation as the service’s responsibility."]},
          {h:"Technical challenges",items:["Token security: signing, expiration, and strict validation in every consuming application.","A clear integration contract, so connecting a new application is straightforward.","Separation of concerns so identity logic doesn't depend on the web framework."]},
          {h:"Status",p:["Public repository on my GitHub (Pinales004)."]}
        ]
      }
    },
    "api-base": {
      mono:true,
      media:{
        es:'<div class="visual v-slate" role="img" aria-label="Representación visual de Api-Base: estructura de capas de Clean Architecture"><div class="tree" aria-hidden="true"><span class="dir">Api-Base/</span><br>├─ <span class="dir">Api</span> <span class="dim">— controllers · Swagger</span><br>├─ <span class="dir">Application</span> <span class="dim">— casos de uso por módulo</span><br>├─ <span class="dir">Domain</span> <span class="dim">— entidades y reglas</span><br>└─ <span class="dir">Infrastructure</span> <span class="dim">— EF Core · SQL Server</span><br><span class="ok">✓</span> Repository + Unit of Work</div></div><p class="figcap">Representación de la estructura de capas, no una captura.</p>',
        en:'<div class="visual v-slate" role="img" aria-label="Visual representation of Api-Base: Clean Architecture layer structure"><div class="tree" aria-hidden="true"><span class="dir">Api-Base/</span><br>├─ <span class="dir">Api</span> <span class="dim">— controllers · Swagger</span><br>├─ <span class="dir">Application</span> <span class="dim">— use cases by module</span><br>├─ <span class="dir">Domain</span> <span class="dim">— entities and rules</span><br>└─ <span class="dir">Infrastructure</span> <span class="dim">— EF Core · SQL Server</span><br><span class="ok">✓</span> Repository + Unit of Work</div></div><p class="figcap">Representation of the layer structure, not a screenshot.</p>'
      },
      es:{
        kicker:"Proyecto personal · GitHub", title:"Api-Base",
        lede:"Plantilla que uso para empezar APIs nuevas en .NET 8 con Clean Architecture: capas separadas, autenticación y Repository / Unit of Work ya configurados.",
        status:"Repositorio público en GitHub", type:"Proyecto personal · Plantilla de API", role:"Lo diseñé y desarrollé completo",
        stack:[".NET 8","ASP.NET Core","EF Core","SQL Server","Repository Pattern","Unit of Work"],
        links:[["Repositorio en GitHub — Api-Base","https://github.com/Pinales004/Api-Base"]],
        sections:[
          {h:"Qué es",p:["Mi punto de partida para APIs nuevas: en lugar de empezar cada proyecto desde cero, Api-Base ya trae la estructura en capas, la autenticación y el acceso a datos, para dedicar el tiempo a las reglas de negocio."]},
          {h:"El problema",p:["Cada API nueva repite las mismas decisiones: capas, autenticación, acceso a datos y documentación. Si se resuelven con prisa, el proyecto nace desordenado; con una base ya probada, todos arrancan igual."]},
          {h:"Mi participación",p:["Proyecto personal: lo diseñé y desarrollé completo. La API de JaviDesk partió de esta base, así que está probada en un proyecto real."]},
          {h:"Arquitectura",items:["<strong>Api</strong> — controllers y documentación Swagger / OpenAPI.","<strong>Application</strong> — casos de uso organizados por módulo, con DTOs, interfaces y servicios separados.","<strong>Domain</strong> — entidades y reglas de negocio sin dependencia de infraestructura.","<strong>Infrastructure</strong> — Entity Framework Core y SQL Server, con Repository y Unit of Work."]},
          {h:"Desafíos técnicos",items:["Que la plantilla alcance para arrancar sin traer código de más.","Mantener las dependencias apuntando hacia el dominio, sin que el dominio dependa de la infraestructura.","Autenticación configurada desde el inicio, sin atar el proyecto a un proveedor concreto."]},
          {h:"Estado",p:["Repositorio público en mi GitHub (Pinales004); es la base que sigo usando para proyectos backend nuevos en .NET."]}
        ]
      },
      en:{
        kicker:"Personal project · GitHub", title:"Api-Base",
        lede:"The template I start new .NET 8 APIs from, with Clean Architecture: separated layers, authentication, and Repository / Unit of Work already set up.",
        status:"Public repository on GitHub", type:"Personal project · API template", role:"Designed and built by me",
        stack:[".NET 8","ASP.NET Core","EF Core","SQL Server","Repository Pattern","Unit of Work"],
        links:[["GitHub repository — Api-Base","https://github.com/Pinales004/Api-Base"]],
        sections:[
          {h:"What it is",p:["My starting point for new APIs: instead of beginning every project from scratch, Api-Base already carries the layered structure, authentication, and data access, so time goes to the business rules."]},
          {h:"The problem",p:["Every new API repeats the same decisions: layers, authentication, data access, and documentation. Rushed, they leave the project disorganized from day one; with a proven base, they all start the same way."]},
          {h:"My role",p:["Personal project: I designed and built it end to end. The JaviDesk API started from this base, so it’s proven in a real project."]},
          {h:"Architecture",items:["<strong>Api</strong> — controllers and Swagger / OpenAPI documentation.","<strong>Application</strong> — use cases organized by module, with DTOs, interfaces, and services separated.","<strong>Domain</strong> — entities and business rules with no infrastructure dependency.","<strong>Infrastructure</strong> — Entity Framework Core and SQL Server, with Repository and Unit of Work."]},
          {h:"Technical challenges",items:["Making the template enough to start with, without surplus code.","Keeping dependencies pointing toward the domain, with the domain independent of infrastructure.","Authentication set up from the start, without tying the project to a specific provider."]},
          {h:"Status",p:["Public repository on my GitHub (Pinales004); it’s the base I still use for new .NET backend projects."]}
        ]
      }
    }
  };
  var CASE_ORDER = ["payments-api","javidesk","sismap","burocracia-cero","sigasfl","sso-universal-auth","api-base"];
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
    decorateChips(caseBody);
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
      es:{tag:"Cliente",title:"Angular · TypeScript",desc:"Cuando el proyecto requiere full-stack, trabajo el frontend en Angular: componentes standalone, signals y estructura core / shared / features. La pantalla presenta y captura datos; las reglas viven en el backend.",chips:["Angular","TypeScript","SCSS","Signals"],rule:"// la pantalla consume contratos; no conoce la base de datos"},
      en:{tag:"Client",title:"Angular · TypeScript",desc:"When a project calls for full-stack work, I build the Angular frontend: standalone components, signals, and a core / shared / features structure. The screen presents and captures data; the rules live in the backend.",chips:["Angular","TypeScript","SCSS","Signals"],rule:"// the screen consumes contracts; it never sees the database"}
    },
    api:{
      es:{tag:"API",title:"ASP.NET Core · REST · JWT",desc:"Controllers delgados que validan la entrada, autentican con JWT y delegan en la capa de aplicación. Los contratos se documentan con Swagger / OpenAPI para que otros equipos se integren sin adivinar.",chips:["ASP.NET Core","REST","JWT","Swagger / OpenAPI"],rule:"// controller delgado: valida, delega, responde"},
      en:{tag:"API",title:"ASP.NET Core · REST · JWT",desc:"Thin controllers that validate input, authenticate with JWT, and delegate to the application layer. Contracts are documented with Swagger / OpenAPI so other teams integrate without guessing.",chips:["ASP.NET Core","REST","JWT","Swagger / OpenAPI"],rule:"// thin controller: validate, delegate, respond"}
    },
    aplicacion:{
      es:{tag:"Aplicación",title:"Clean Architecture · SOLID",desc:"Casos de uso organizados por módulo, con DTOs, interfaces y servicios separados. Repository y Unit of Work abstraen el acceso a datos y las dependencias apuntan hacia el dominio.",chips:["Clean Architecture","SOLID","Repository","Unit of Work"],rule:"// las reglas de negocio viven aquí, no en el controller ni en SQL"},
      en:{tag:"Application",title:"Clean Architecture · SOLID",desc:"Use cases organized by module, with DTOs, interfaces, and services separated. Repository and Unit of Work abstract data access, and dependencies point toward the domain.",chips:["Clean Architecture","SOLID","Repository","Unit of Work"],rule:"// business rules live here, not in the controller or in SQL"}
    },
    datos:{
      es:{tag:"Datos",title:"SQL Server · EF Core · T-SQL",desc:"Modelado con claves e índices pensados, stored procedures donde aportan y consultas revisadas con su plan de ejecución antes de optimizar. EF Core para el trabajo diario y T-SQL cuando hace falta rendimiento.",chips:["SQL Server","EF Core","T-SQL","Optimización"],rule:"// reviso el plan de ejecución antes de optimizar"},
      en:{tag:"Data",title:"SQL Server · EF Core · T-SQL",desc:"Modeling with deliberate keys and indexes, stored procedures where they help, and queries checked against their execution plan before optimizing. EF Core for everyday work, T-SQL when performance requires it.",chips:["SQL Server","EF Core","T-SQL","Query tuning"],rule:"// I check the execution plan before optimizing"}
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
    decorateChips(archDetail);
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
