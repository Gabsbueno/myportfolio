import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { aiTools, di, also, dict, jobMeta, links, metricMeta, otherTools, projects, techs, type Lang, type Project } from "./data";
import { useCountUp, useInView, useScrollProgress, useTyped } from "./hooks";

const LANGS: Lang[] = ["pt", "en", "es"];
const initialLang = (): Lang => {
  try { const s = localStorage.getItem("lang") as Lang | null; if (s && LANGS.includes(s)) return s; } catch { /* ignore */ }
  const n = navigator.language.slice(0, 2);
  return n === "es" ? "es" : n === "en" ? "en" : "pt";
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`sec ${seen ? "in" : ""}`}>
      <h2 className="sec-title">{title}</h2>
      {children}
    </section>
  );
}

function Progress() {
  const p = useScrollProgress();
  return <div className="progress" style={{ transform: `scaleX(${p})` }} />;
}

function Counter({ p, v, s, label }: { p: string; v: number; s: string; label: string }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useCountUp(v, seen);
  return (
    <div ref={ref} className="metric">
      <strong>{p}{n}{s}</strong>
      <span>{label}</span>
    </div>
  );
}

const GROUPS: Record<string, number> = { HTML: 1, CSS: 1, JavaScript: 1, TypeScript: 1, React: 1, "Next.js": 1, Vue: 1, Angular: 1, WordPress: 1, PHP: 2, Python: 2, SQL: 2, "Oracle ERP": 3, Git: 4, GitLab: 4, Linux: 4, Figma: 4, IA: 4 };
const TABS: Record<Lang, string[]> = { pt: ["Tudo", "Front-end", "Back e dados", "ERP", "Ferramentas"], en: ["All", "Front-end", "Back-end & data", "ERP", "Tools"], es: ["Todo", "Front-end", "Back y datos", "ERP", "Herramientas"] };
const RESUME: Record<Lang, string> = { pt: "Baixar currículo", en: "Download résumé", es: "Descargar currículum" };
const CV: Record<Lang, string> = { pt: "/Curriculo_Gabriel_Bueno.pdf", en: "/Resume_Gabriel_Bueno_EN.pdf", es: "/CV_Gabriel_Bueno_ES.pdf" };

function StackBoard({ title, lang }: { title: string; lang: Lang }) {
  const [tab, setTab] = useState(0);
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id="tech" ref={ref} className={`stack ${seen ? "in" : ""}`}>
      <h2 className="sec-title">{title}</h2>
      <div className="tabs" role="tablist">{TABS[lang].map((t, i) => <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{t}</button>)}</div>
      <ul className="chipboard">{techs.map((t, i) => <li key={t.name} className={tab === 0 || GROUPS[t.name] === tab ? "" : "off"} style={{ ["--i" as string]: i }}><Icon t={t} /><b>{t.name}</b></li>)}</ul>
    </section>
  );
}

function CopyEmail({ lang }: { lang: Lang }) {
  const [ok, setOk] = useState(false);
  const L = { pt: ["Copiar e-mail", "Copiado!"], en: ["Copy email", "Copied!"], es: ["Copiar e-mail", "¡Copiado!"] }[lang];
  const go = async () => {
    try { await navigator.clipboard.writeText("gabsbueno555@gmail.com"); setOk(true); setTimeout(() => setOk(false), 1800); }
    catch { window.location.href = links.email; }
  };
  return <button className="btn" onClick={go}>{ok ? L[1] : L[0]}</button>;
}

function Icon({ t }: { t: { name: string; icon?: string } }) {
  const [bad, setBad] = useState(false);
  return t.icon && !bad
    ? <img src={t.icon} alt={t.name} loading="lazy" onError={() => setBad(true)} />
    : <b>{t.name === "IA" ? "IA" : t.name.slice(0, 2)}</b>;
}

function Card({ p, desc, labels }: { p: Project; desc: string; labels: { open: string; soon: string; local: string } }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const reset = (e: MouseEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  const Tag = p.url ? "a" : "div";
  return (
    <Tag className="card" onMouseMove={onMove} onMouseLeave={reset} {...(p.url ? { href: p.url, target: "_blank", rel: "noreferrer" } : {})}>
      <div className="thumb">
        {p.img ? <img src={p.img} alt={p.name} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} /> : null}
        <span>{p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
      </div>
      <h3>{p.name}</h3>
      <p>{desc}</p>
      <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <small>{p.url ? (p.url.includes("github.com") ? labels.local : labels.open) : labels.soon}</small>
    </Tag>
  );
}

function Bar({ name, level, v }: { name: string; level: string; v: number }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="bar">
      <div><b>{name}</b><span>{level}</span></div>
      <i><u style={{ width: seen ? `${v}%` : "0%" }} /></i>
    </div>
  );
}

function Strip({ items, alt }: { items: string[]; alt?: boolean }) {
  const row = Array(4).fill(items).flat() as string[];
  return <div className={`marq ${alt ? "alt" : ""}`} aria-hidden><div className="marq-track">{row.map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const c = dict[lang];
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
  }, [lang]);
  const typed = useTyped(c.roles);
    const [photoOk, setPhotoOk] = useState(true);
  const onHero = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const s = e.currentTarget.style;
    s.setProperty("--x", `${e.clientX - r.left}px`); s.setProperty("--y", `${e.clientY - r.top}px`);
    s.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`); s.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
  };
  const ids = ["about", "experience", "tech", "projects", "contact"];

  return (
    <>
      <Progress />
      <header className="top">
        <a href="#top" className="brand">Gabriel Bueno</a>
        <nav>{c.nav.map((n, i) => <a key={n} href={`#${ids[i]}`}>{n}</a>)}</nav>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l) => <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
      </header>

      <main id="top">
        <section className="hero" onMouseMove={onHero}>
          <div className="grid" aria-hidden />
          <div className="hero-copy">
            <p className="hello">{c.hello}</p>
            <h1>{c.h1.map((l) => <span key={l}>{l}<br /></span>)}</h1>
            <p className="role"><span>{typed}</span><i className="caret" /></p>
            <p className="lead">{c.lead}</p>
            <div className="cta">
              <a className="btn primary" href="#projects">{c.cta[0]}</a>
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">{c.cta[1]}</a>
              <a className="btn" href={CV[lang]} download>{RESUME[lang]} ↓</a>
            </div>
          </div>
          <figure className="polaroid">
            <span className="stk s1" aria-hidden>{"</>"}</span>
            <span className="stk s2" aria-hidden>Full Stack ✦</span>
            <div className="pic">{photoOk ? <img src="/img/profile.png" alt="Gabriel Bueno" onError={() => setPhotoOk(false)} /> : <span>GB</span>}</div>
            <figcaption>Gabriel Bueno</figcaption>
          </figure>
        </section>

        <Section id="about" title={c.aboutT}>
          <div className="about">{c.about.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="sol">{c.sol.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </Section>

        <Section id="experience" title={c.expT}>
          <ol className="timeline">
            {jobMeta.map((j, i) => (
              <li key={j.company}>
                <div className="when">{j.period}</div>
                <h3>{c.jobs[i][0]} <em>· {j.company}</em></h3>
                <ul>{c.jobs[i].slice(1).map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
          <div className="metrics">{metricMeta.map((m, i) => <Counter key={i} {...m} label={c.metrics[i]} />)}</div>
        </Section>
      </main>

      <StackBoard title={c.techT} lang={lang} />

      <section className="tools-sec">
        <h2 className="sec-title">{c.toolsT}</h2>
        <Strip items={aiTools} />
        <Strip items={otherTools} alt />
        <p className="also">{[...aiTools, ...otherTools].join(" · ")}</p>
      </section>

      <main>
        <Section id="projects" title={c.projT}>
          <div className="cards">{projects.map((p, i) => <Card key={p.name} p={p} desc={c.projects[di[i]]} labels={c} />)}</div>
        </Section>

        <Section id="edu" title={c.eduT}>
          <div className="edu">
            <ul>{c.edu.map((e) => <li key={e}>{e}</li>)}</ul>
            <div>{c.langs.map(([n, l, v]) => <Bar key={n} name={n} level={l} v={v} />)}</div>
          </div>
        </Section>

        <Section id="contact" title={c.contactT}>
          <p className="lead">{c.contactLead}</p>
          <div className="cta">
            <a className="btn primary" href={links.email}>gabsbueno555@gmail.com</a>
            <CopyEmail lang={lang} />
            <a className="btn" href={CV[lang]} download>{RESUME[lang]} ↓</a>
            <a className="btn" href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Section>
      </main>
      <footer>© 2026 Gabriel Bueno</footer>
    </>
  );
}