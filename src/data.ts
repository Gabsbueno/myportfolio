export type Lang = "pt" | "en" | "es";
export const links = {
  whatsapp: "https://wa.me/5511983047970",
  email: "mailto:gabsbueno555@gmail.com",
  github: "https://github.com/Gabsbueno",
  linkedin: "https://www.linkedin.com/in/gabrielbueno15/",
  erp: "https://github.com/Gabsbueno/erp-ticket-analytics",
};

export interface Tech { name: string; icon?: string }
const d = (n: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-original.svg`;
export const techs: Tech[] = [
  { name: "HTML", icon: d("html5") }, { name: "CSS", icon: d("css3") }, { name: "JavaScript", icon: d("javascript") },
  { name: "TypeScript", icon: d("typescript") }, { name: "React", icon: d("react") }, { name: "Next.js", icon: d("nextjs") },
  { name: "Vue", icon: d("vuejs") }, { name: "Angular", icon: d("angular") }, { name: "PHP", icon: d("php") },
  { name: "Python", icon: d("python") }, { name: "SQL", icon: d("mysql") }, { name: "Git", icon: d("git") },
  { name: "GitLab", icon: d("gitlab") }, { name: "Linux", icon: d("linux") }, { name: "Figma", icon: d("figma") },
  { name: "Oracle ERP", icon: d("oracle") }, { name: "WordPress", icon: d("wordpress") }, { name: "IA" },
];
export const di = [0, 1, 3, 4, 5, 6];
export const aiTools = ["Claude", "ChatGPT", "Lovable", "Antigravity", "Cursor"];
export const otherTools = ["Figma", "Canva", "Git", "GitLab", "Linux", "Vercel"];
export const also = "ServiceNow · 4Biz · Oracle EBS · Zeedhi · Cloudflare · Google Analytics · GTM · PageSpeed · CI/CD · Bitbucket";

export const jobMeta = [
  { company: "Teknisa (TecFood)", period: "09/2026 – 11/2026" },
  { company: "Ninecon", period: "06/2025 – 09/2026" },
  { company: "Ideal Trends", period: "03/2024 – 06/2025" },
  { company: "Nova Tendência", period: "03/2023 – 03/2024" },
];
export const metricMeta = [{ p: "> ", v: 80, s: "%" }, { p: "+", v: 100, s: "%" }, { p: "", v: 3, s: "+" }];

export interface Project { name: string; tags: string[]; url?: string; img?: string }
export const projects: Project[] = [
  { name: "Personal Finance Analyzer", tags: ["Next.js", "TypeScript"], url: "https://personal-finance-analyzer-tan.vercel.app/", img: "/img/personal-finance.png" },
  { name: "ERP Ticket Analytics", tags: ["Python", "Streamlit", "Pandas", "Plotly"], url: links.erp, img: "/img/erptickets.jpeg" },
  // { name: "Blindage Digital", tags: ["Vercel", "E-mail", "SEO"] },
  { name: "Espetos Grill", tags: ["SEO", "Performance"], url: "https://www.espetosgrill.com.br", img: "/img/espetos.png" },
  { name: "El Miguelito", tags: ["UX", "Front-end"], url: "https://www.elmiguelito.com.br/", img: "/img/miguelito.png" },
  { name: "Doomsday, Guia de Fã", tags: ["JavaScript", "Canvas 2D", "Front-end"], url: "https://gabsbueno.github.io/doomsday-guia/", img: "/img/doomsday.jpeg" },
  { name: "Abissal", tags: ["Python", "NumPy", "IA"], url: "https://github.com/Gabsbueno/abissal", img: "/img/abissal.png" },
];

const pt = {
  nav: ["Sobre", "Experiência", "Tecnologias", "Projetos", "Contato"],
  hello: "Oi, eu sou o Gabriel.",
  h1: ["Construo sistemas", "que funcionam rápido", "e escalam."],
  roles: ["Full Stack Developer", "TypeScript + React/Next", "Analista de Sistemas", "Oracle ERP/SCM"],
  lead: "Desenvolvedor Full Stack com mais de 3 anos de experiência, de front-end a ERP. Aberto a novas oportunidades e desafios.",
  cta: ["Ver projetos", "LinkedIn"],
  aboutT: "Sobre",
  about: ["Comecei em 2023 como estagiário de front-end, corrigindo bug e ajustando layout. Em paralelo à faculdade (Análise e Desenvolvimento de Sistemas, concluída em 2024), fui para SEO técnico, crawlers e automações com IA, e o SEO técnico dobrou o tráfego orgânico.", "Na Ninecon aprendi a ver o sistema pelo lado do negócio: analisar chamados pela ótica financeira e contábil de um Oracle ERP. Foi lá que o código virou solução real. Criei o ERP Ticket Analytics e os chamados sem retorno caíram mais de 80%.", "Minha última experiência foi como full stack no ecossistema TecFood, e é essa a carreira que quero seguir: construir produtos, encarar desafios difíceis e resolver problema de verdade. Meu padrão é simples: se uma tarefa é manual e se repete, eu automatizo."],
  sol: [["Automação", "Crawlers, rotinas com IA e acompanhamento automático de chamados."], ["Código reutilizável", "Base de componentes e refatoração de legado para entregar mais rápido."], ["SEO e performance", "Carregamento, imagens e HTML pensados para indexação."], ["Visibilidade de chamados", "ERP Ticket Analytics: quem chamar, quem já foi chamado, há quanto tempo e se teve retorno."]],
  expT: "Experiência",
  jobs: [
    ["Desenvolvedor Full Stack Jr.", "Migração e criação de telas do TecFood (Vue/Next, Angular, TypeScript, PHP) com o framework Zeedhi.", "Integração com APIs e datasources, SQL no troubleshooting, correção de build, ESLint e dependências.", "Criei via terminal um backup dos códigos-padrão de início de projeto, aumentando a produtividade."],
    ["Analista de Suporte N1 · Oracle Cloud ERP/SCM e EBS", "Suporte nos módulos GL, AP, AR, PO, INV e OIC, analisando chamados pela ótica financeira para delegar ao consultor certo.", "Investiguei incidentes até a causa raiz, com contato direto com o cliente.", "Criei o ERP Ticket Analytics: mostra quem chamar, quem já foi chamado, há quanto tempo e se teve retorno. Os chamados sem retorno caíram mais de 80%. Também criei filtros no ServiceNow e 4Biz."],
    ["Desenvolvedor Front-End", "Sites e módulos de blog com SEO técnico (HTML, CSS, JavaScript, PHP, MySQL): +100% de tráfego orgânico.", "Crawlers e rotinas com IA que alimentam o banco sozinhos; base de componentes reutilizáveis."],
    ["Estagiário de T.I. · Front-End", "Apoio em projetos com React, JavaScript, HTML e CSS, corrigindo bugs e otimizando layouts."],
  ],
  metrics: ["menos chamados sem retorno com o ERP Ticket Analytics", "de tráfego orgânico com SEO técnico", "anos de experiência, de front-end a ERP"],
  toolsT: "IA e ferramentas",
  techT: "Tecnologias", techHint: "Role a página, arraste ou clique nas tecnologias.",
  projT: "Projetos", open: "Abrir projeto ↗", soon: "Link em breve", local: "Código no GitHub ↗",
  projects: ["Dashboard de finanças pessoais: analisa gastos, calcula um score financeiro e simula o patrimônio a longo prazo.", "Dashboard que lê o Excel dos chamados ERP e mostra quem chamar, quem já foi chamado, há quanto tempo e se teve retorno. Reduziu em mais de 80% os chamados sem retorno. Roda local, por isso não está online.", "Site para consultoria de tecnologia e segurança do trabalho, com formulário de contato e envio de e-mail.", "Website otimizado para SEO e performance.", "Site institucional com foco em UX e clareza.", "Guia de fã interativo de Vingadores: Doomsday, com contagem regressiva, elenco, ordem para assistir e efeitos visuais em Canvas 2D feitos do zero.", "Criaturas que aprendem a caçar sozinhas por evolução: rede neural e algoritmo genético escritos do zero em Python + NumPy."],
  eduT: "Formação e idiomas",
  edu: ["Análise e Desenvolvimento de Sistemas · Senac · 12/2024", "Alura: HTML/CSS, JavaScript e React", "Oracle: SCM e EPM"],
  langs: [["Português", "Nativo", 100], ["Espanhol", "Avançado", 85], ["Inglês", "Intermediário", 55]] as [string, string, number][],
  contactT: "Vamos conversar?", contactLead: "Estou buscando minha próxima vaga como desenvolvedor full stack. Me chama por onde preferir.",
};
export type Copy = typeof pt;

const en: Copy = {
  nav: ["About", "Experience", "Tech", "Projects", "Contact"],
  hello: "Hi, I'm Gabriel.",
  h1: ["I build systems", "that run fast", "and scale."],
  roles: ["Full Stack Developer", "TypeScript + React/Next", "Systems Analyst", "Oracle ERP/SCM"],
  lead: "Full Stack Developer with 3+ years of experience, from front-end to ERP. Open to new opportunities and challenges.",
  cta: ["See projects", "LinkedIn"],
  aboutT: "About",
  about: ["I started in 2023 as a front-end intern, fixing bugs and tweaking layouts. Alongside my degree (Systems Analysis and Development, completed in 2024), I moved into technical SEO, crawlers and AI automations, and technical SEO doubled organic traffic.", "At Ninecon I learned to see a system from the business side: reading tickets from the finance and accounting angle of an Oracle ERP. That is where code became a real solution. I built ERP Ticket Analytics and tickets without a reply dropped by more than 80%.", "My latest role was full stack in the TecFood ecosystem, and that is the career I want: building products, taking on hard challenges and solving real problems. My rule is simple: if a task is manual and repeats, I automate it."],
  sol: [["Automation", "Crawlers, AI routines and automatic ticket tracking."], ["Reusable code", "Component library and legacy refactoring for faster delivery."], ["SEO & performance", "Loading, images and HTML built for indexing."], ["Ticket visibility", "ERP Ticket Analytics: who to call, who was already called, how long ago and whether they replied."]],
  expT: "Experience",
  jobs: [
    ["Full Stack Developer (Jr.)", "Migrated and built TecFood screens (Vue/Next, Angular, TypeScript, PHP) with the Zeedhi framework.", "Integrated APIs and datasources, used SQL for troubleshooting, fixed build, ESLint and dependency issues.", "Built a terminal backup of boilerplate code used when starting projects, boosting productivity."],
    ["L1 Support Analyst · Oracle Cloud ERP/SCM & EBS", "Supported GL, AP, AR, PO, INV and OIC modules, reading tickets from a finance angle to route them to the right consultant.", "Investigated incidents down to root cause, in direct contact with the client.", "Built ERP Ticket Analytics: shows who to call, who was already called, how long ago and whether they replied. Tickets without a reply dropped by more than 80%. Also built ServiceNow and 4Biz filters."],
    ["Front-End Developer", "Websites and blog modules with technical SEO (HTML, CSS, JavaScript, PHP, MySQL): +100% organic traffic.", "Crawlers and AI routines that feed the database automatically; reusable component base."],
    ["IT Intern · Front-End", "Supported projects with React, JavaScript, HTML and CSS, fixing bugs and polishing layouts."],
  ],
  metrics: ["fewer tickets without a reply with ERP Ticket Analytics", "organic traffic from technical SEO", "years of experience, from front-end to ERP"],
  toolsT: "AI & tools",
  techT: "Tech stack", techHint: "Scroll, drag or click the technologies.",
  projT: "Projects", open: "Open project ↗", soon: "Link coming soon", local: "Code on GitHub ↗",
  projects: ["Personal finance dashboard: analyzes spending, computes a financial score and simulates long-term wealth growth.", "Dashboard that reads the ERP ticket Excel export and shows who to call, who was already called, how long ago and whether they replied. Cut tickets without a reply by more than 80%. Runs locally, so it isn't online.", "Website for a technology and workplace safety consultancy, with contact form and email delivery.", "Website optimized for SEO and performance.", "Institutional website focused on UX and clarity.", "Interactive fan guide for Avengers: Doomsday with countdown, cast, watch order and Canvas 2D visual effects built from scratch.", "Creatures that learn to hunt on their own through evolution: neural network and genetic algorithm written from scratch in Python + NumPy."],
  eduT: "Education & languages",
  edu: ["Systems Analysis and Development · Senac · 12/2024", "Alura: HTML/CSS, JavaScript and React", "Oracle: SCM and EPM"],
  langs: [["Portuguese", "Native", 100], ["Spanish", "Advanced", 85], ["English", "Intermediate", 55]],
  contactT: "Let's talk?", contactLead: "I'm looking for my next full stack developer role. Reach me however you prefer.",
};

const es: Copy = {
  nav: ["Sobre mí", "Experiencia", "Tecnologías", "Proyectos", "Contacto"],
  hello: "Hola, soy Gabriel.",
  h1: ["Construyo sistemas", "que funcionan rápido", "y escalan."],
  roles: ["Full Stack Developer", "TypeScript + React/Next", "Analista de Sistemas", "Oracle ERP/SCM"],
  lead: "Desarrollador Full Stack con más de 3 años de experiencia, del front-end al ERP. Abierto a nuevas oportunidades y desafíos.",
  cta: ["Ver proyectos", "LinkedIn"],
  aboutT: "Sobre mí",
  about: ["Empecé en 2023 como pasante de front-end, corrigiendo bugs y ajustando layouts. En paralelo a la universidad (Análisis y Desarrollo de Sistemas, concluida en 2024), pasé a SEO técnico, crawlers y automatizaciones con IA, y el SEO técnico duplicó el tráfico orgánico.", "En Ninecon aprendí a ver el sistema desde el lado del negocio: analizar tickets desde la óptica financiera y contable de un Oracle ERP. Ahí el código se volvió solución real. Creé ERP Ticket Analytics y los tickets sin respuesta cayeron más de un 80%.", "Mi última experiencia fue como full stack en el ecosistema TecFood, y esa es la carrera que quiero seguir: construir productos, enfrentar desafíos difíciles y resolver problemas reales. Mi regla es simple: si una tarea es manual y se repite, la automatizo."],
  sol: [["Automatización", "Crawlers, rutinas con IA y seguimiento automático de tickets."], ["Código reutilizable", "Base de componentes y refactorización de legado para entregar más rápido."], ["SEO y rendimiento", "Carga, imágenes y HTML pensados para la indexación."], ["Visibilidad de tickets", "ERP Ticket Analytics: a quién llamar, a quién ya se llamó, hace cuánto y si hubo respuesta."]],
  expT: "Experiencia",
  jobs: [
    ["Desarrollador Full Stack Jr.", "Migré y creé pantallas de TecFood (Vue/Next, Angular, TypeScript, PHP) con el framework Zeedhi.", "Integré APIs y datasources, usé SQL en troubleshooting y corregí problemas de build, ESLint y dependencias.", "Creé por terminal un respaldo de los códigos estándar de inicio de proyecto, aumentando la productividad."],
    ["Analista de Soporte N1 · Oracle Cloud ERP/SCM y EBS", "Soporte en los módulos GL, AP, AR, PO, INV y OIC, analizando tickets desde la óptica financiera para derivarlos al consultor correcto.", "Investigué incidentes hasta la causa raíz, en contacto directo con el cliente.", "Creé ERP Ticket Analytics: muestra a quién llamar, a quién ya se llamó, hace cuánto y si hubo respuesta. Los tickets sin respuesta cayeron más de un 80%. También creé filtros en ServiceNow y 4Biz."],
    ["Desarrollador Front-End", "Sitios y módulos de blog con SEO técnico (HTML, CSS, JavaScript, PHP, MySQL): +100% de tráfico orgánico.", "Crawlers y rutinas con IA que alimentan la base solos; base de componentes reutilizables."],
    ["Pasante de T.I. · Front-End", "Apoyo en proyectos con React, JavaScript, HTML y CSS, corrigiendo bugs y optimizando layouts."],
  ],
  metrics: ["menos tickets sin respuesta con ERP Ticket Analytics", "de tráfico orgánico con SEO técnico", "años de experiencia, del front-end al ERP"],
  toolsT: "IA y herramientas",
  techT: "Tecnologías", techHint: "Baja, arrastra o haz clic en las tecnologías.",
  projT: "Proyectos", open: "Abrir proyecto ↗", soon: "Enlace pronto", local: "Código en GitHub ↗",
  projects: ["Dashboard de finanzas personales: analiza gastos, calcula un score financiero y simula el patrimonio a largo plazo.", "Dashboard que lee el Excel de tickets ERP y muestra a quién llamar, a quién ya se llamó, hace cuánto y si hubo respuesta. Redujo más de un 80% los tickets sin respuesta. Corre local, por eso no está en línea.", "Sitio para consultoría de tecnología y seguridad laboral, con formulario de contacto y envío de e-mail.", "Sitio web optimizado para SEO y rendimiento.", "Sitio institucional enfocado en UX y claridad.", "Guía de fans interactiva de Avengers: Doomsday, con cuenta regresiva, elenco, orden para ver y efectos visuales en Canvas 2D hechos desde cero.", "Criaturas que aprenden a cazar solas por evolución: red neuronal y algoritmo genético escritos desde cero en Python + NumPy."],
  eduT: "Formación e idiomas",
  edu: ["Análisis y Desarrollo de Sistemas · Senac · 12/2024", "Alura: HTML/CSS, JavaScript y React", "Oracle: SCM y EPM"],
  langs: [["Portugués", "Nativo", 100], ["Español", "Avanzado", 85], ["Inglés", "Intermedio", 55]],
  contactT: "¿Hablamos?", contactLead: "Busco mi próximo puesto como desarrollador full stack. Escríbeme por donde prefieras.",
};
export const dict: Record<Lang, Copy> = { pt, en, es };