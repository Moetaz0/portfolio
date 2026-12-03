"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useApp } from "./Providers";
import Image from "next/image";
import profileImage from "./profile.jpg";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CAREER, CERTS, FALLBACK, GH_USER, LANGS, LINKS, L, Lang, Proj, SKILLS, T, THEMES } from "@/lib/data";

const FORM = process.env.NEXT_PUBLIC_FORMSPREE_URL || "https://formspree.io/f/xbgyrgoa";
type SocialLink = { label: string; href: string };
const SOCIAL_LINKS: SocialLink[] = [
  { label: "Substack", href: process.env.NEXT_PUBLIC_SUBSTACK_URL },
  { label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL },
  { label: "X", href: process.env.NEXT_PUBLIC_X_URL },
].filter((link): link is SocialLink => Boolean(link.href && /^https:\/\/[^\s]+$/i.test(link.href)));
const same = (s: string): L => ({ en: s, fr: s, ar: s });
const caseStudyHref = (name: string) => {
  const project = name.toLowerCase();
  if (project.includes("prospera")) return "/projects/prospera";
  if (project.includes("recouvra")) return "/projects/recouvra-plus";
  return null;
};
const normalizedProjectName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const rev = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: "some" as const }, transition: { duration: 0.5 } };
const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-accent">{`// `}{children}</h2>;

function Nav() {
  const { lang, setLang, theme, setTheme } = useApp(); const t = T[lang];
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-5 py-3 text-sm">
        <a href="#top" className="font-mono font-bold text-accent">moetaz.dev</a>
        <div className="hidden gap-4 text-muted sm:flex">{(["about", "career", "projects", "contact"] as const).map((k) => <a key={k} href={`#${k}`} className="hover:text-ink">{t[k]}</a>)}</div>
        <div className="ms-auto flex items-center gap-2">
          {(["en", "fr", "ar"] as Lang[]).map((l) => <button key={l} onClick={() => setLang(l)} className={`rounded px-2 py-1 font-mono uppercase ${lang === l ? "bg-accent text-bg" : "text-muted hover:text-ink"}`}>{l}</button>)}
          <select aria-label="Theme" value={theme} onChange={(e) => setTheme(e.target.value)} className="rounded border border-line bg-surface px-2 py-1 text-ink">
            {THEMES.map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const { lang } = useApp(); const t = T[lang];
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-24">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-accent">{t.hi}</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">Moetaz Abdallah</motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-4 text-lg text-muted">{t.role}</motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card glow mt-8 max-w-2xl p-5 text-sm leading-relaxed">{t.goal}</motion.div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#contact" className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg">{t.cta1}</a>
        <a href="#projects" className="rounded-lg border border-line px-5 py-2.5 hover:border-accent">{t.cta2}</a>
        <a href="/cv/Moetaz-Abdallah-CV-EN.pdf" download className="rounded-lg border border-line px-5 py-2.5 hover:border-accent">{t.cvEn} ↓</a>
        <a href="/cv/Moetaz-Abdallah-CV-FR.pdf" download className="rounded-lg border border-line px-5 py-2.5 hover:border-accent">{t.cvFr} ↓</a>
      </div>
    </section>
  );
}

function About() {
  const { lang } = useApp(); const t = T[lang];
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-16">
      <H>{t.about}</H>
      <div className="grid items-center gap-10 md:grid-cols-[280px_1fr]">
        <motion.div {...rev} className="photo mx-auto w-64 md:w-full">
          <Image src={profileImage} alt="Moetaz Abdallah" width={720} height={720} priority className="aspect-square w-full rounded-[2rem] object-cover" />
        </motion.div>
        <motion.div {...rev} className="space-y-4 leading-relaxed text-muted"><p>{t.aboutP1}</p><p>{t.aboutP2}</p></motion.div>
      </div>
    </section>
  );
}

function OrbitalTimeline() {
  const { lang } = useApp(); const [selected, setSelected] = useState(CAREER.length - 1);
  const item = CAREER[selected];
  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="relative mx-auto aspect-square min-w-[540px] max-w-[620px]">
          <div aria-hidden="true" className="absolute inset-[15%] rounded-full border border-dashed border-line" />
          <div aria-hidden="true" className="card absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center">
            <span className="font-mono text-xs text-accent">PFE</span>
            <span className="text-xs">2027</span>
          </div>
          {CAREER.map((entry, index) => {
            const angle = (index / CAREER.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 37;
            return (
              <button
                key={`${entry.year}-${entry.org}`}
                type="button"
                aria-label={`${entry.year}: ${entry.role[lang]} — ${entry.org}`}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                style={{ left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%` }}
                className={`card absolute w-32 -translate-x-1/2 -translate-y-1/2 p-2 text-start text-xs transition-colors ${selected === index ? "border-accent" : "hover:border-accent"}`}
              >
                <span className="block font-mono text-accent">{entry.year}</span>
                <span className="block truncate font-semibold">{entry.role[lang]}</span>
                <span className="block truncate text-muted">{entry.org}</span>
              </button>
            );
          })}
        </div>
      </div>
      <article aria-live="polite" className="card mx-auto mt-4 max-w-xl p-4">
        <p className="font-mono text-xs text-accent">{item.year}</p>
        <h3 className="font-semibold">{item.role[lang]}</h3>
        <p className="text-sm text-muted">{item.org}</p>
        <p className="mt-2 text-sm leading-relaxed">{item.desc[lang]}</p>
      </article>
    </div>
  );
}

function Timeline() {
  const { lang } = useApp(); const t = T[lang];
  const [view, setView] = useState<"timeline" | "orbit">("timeline");
  const ref = useRef<HTMLDivElement>(null); const [open, setOpen] = useState<number | null>(CAREER.length - 1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const bgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  return (
    <section id="career" className="relative mx-auto max-w-5xl overflow-hidden px-5 py-16">
      <motion.div aria-hidden style={{ y: bgY }} className="pointer-events-none absolute end-0 top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <H>{t.career}</H>
        <div className="mb-8 flex gap-2" role="group" aria-label={t.career}>
          <button type="button" aria-pressed={view === "timeline"} onClick={() => setView("timeline")} className={`rounded border px-3 py-1 text-sm ${view === "timeline" ? "border-accent text-accent" : "border-line text-muted"}`}>{t.timelineView}</button>
          <button type="button" aria-pressed={view === "orbit"} onClick={() => setView("orbit")} className={`rounded border px-3 py-1 text-sm ${view === "orbit" ? "border-accent text-accent" : "border-line text-muted"}`}>{t.orbitView}</button>
        </div>
      </div>
      {view === "orbit" ? <OrbitalTimeline /> : <div ref={ref} className="relative ps-8" style={{ perspective: 900 }}>
        <div className="absolute start-2 top-0 h-full w-px bg-line" />
        <motion.div style={{ scaleY: fill, transformOrigin: "top" }} className="absolute start-2 top-0 h-full w-px bg-accent shadow-[0_0_12px_rgb(var(--accent))]" />
        {CAREER.map((c, i) => (
          <motion.article key={i} initial={{ opacity: 0, x: 40, rotateY: -12 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.5 }} className="relative mb-5">
            <span className={`absolute -start-[30px] top-5 h-3 w-3 rounded-full border-2 border-accent ${open === i ? "bg-accent" : "bg-bg"}`} />
            <button onClick={() => setOpen(open === i ? null : i)} className={`card glow w-full p-4 text-start ${c.kind === "next" ? "border-accent" : ""}`} aria-expanded={open === i}>
              <div className="flex flex-wrap items-baseline gap-x-3"><span className="font-mono text-xs text-accent">{c.kind === "next" ? t.next + " · " : ""}{c.year}</span><span className="font-semibold">{c.role[lang]}</span></div>
              <div className="text-sm text-muted">{c.org}</div>
              <AnimatePresence initial={false}>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pt-3 text-sm leading-relaxed">{c.desc[lang]}</motion.p>}</AnimatePresence>
            </button>
          </motion.article>
        ))}
      </div>}
    </section>
  );
}

type GH = { name: string; description: string | null; language: string | null; stargazers_count: number; forks_count: number; pushed_at: string; topics?: string[]; html_url: string; homepage?: string | null; fork: boolean };
const catOf = (r: GH): Proj["cat"] => {
  const s = `${r.language} ${(r.topics || []).join(" ")} ${r.name}`.toLowerCase();
  if (/python|jupyter|nlp|ml|data|ai/.test(s)) return "ai";
  if (/java\b|c#|api|node|spring|express|backend/.test(s)) return "backend";
  return "full";
};

function Projects() {
  const { lang } = useApp(); const t = T[lang];
  const [repos, setRepos] = useState<Proj[]>([]); const [state, setState] = useState<"loading" | "ok" | "fallback">("loading");
  const [cat, setCat] = useState("all"); const [q, setQ] = useState(""); const [open, setOpen] = useState<Proj | null>(null);
  useEffect(() => {
    const ctl = new AbortController(); const tok = process.env.NEXT_PUBLIC_GITHUB_TOKEN;
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=30`, { signal: ctl.signal, headers: tok ? { Authorization: `Bearer ${tok}` } : undefined })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<GH[]>; })
      .then((d) => { const list = d.filter((r) => !r.fork).map<Proj>((r) => { const normalizedName = normalizedProjectName(r.name); const curated = FALLBACK.find((p) => normalizedProjectName(p.name) === normalizedName); return { name: r.name, desc: curated?.desc || same(r.description || ""), arch: curated?.arch, lang: r.language || "—", topics: r.topics || [], cat: catOf(r), stars: r.stargazers_count, forks: r.forks_count, updated: r.pushed_at, url: r.homepage || r.html_url, live: true }; }); if (!list.length) throw new Error("empty"); setRepos(list); setState("ok"); })
      .catch((e) => { if (e.name !== "AbortError") { setRepos(FALLBACK); setState("fallback"); } });
    return () => ctl.abort();
  }, []);
  const shown = useMemo(() => repos.filter((r) => (cat === "all" || r.cat === cat) && `${r.name} ${r.desc[lang]} ${r.lang} ${r.topics.join(" ")}`.toLowerCase().includes(q.toLowerCase())), [repos, cat, q, lang]);
  return (
    <section id="projects" className="mx-auto max-w-5xl px-5 py-16">
      <H>{t.projects} · GitHub</H>
      <div className="mb-6 flex flex-wrap gap-2">
        {([["all", t.all], ["backend", t.backend], ["ai", t.ai], ["full", t.full]] as const).map(([k, n]) => <button key={k} onClick={() => setCat(k)} className={`rounded-full border px-3 py-1 text-sm ${cat === k ? "border-accent bg-accent text-bg" : "border-line text-muted hover:text-ink"}`}>{n}</button>)}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} aria-label={t.search} className="ms-auto rounded-lg border border-line bg-surface px-3 py-1 text-sm outline-none focus:border-accent" />
      </div>
      {state === "loading" && <p className="animate-pulse text-muted">{t.loading}</p>}
      {state === "fallback" && <p className="mb-4 text-sm text-muted">{t.fallback}</p>}
      {state !== "loading" && !shown.length && <p className="text-muted">{t.none}</p>}
      <motion.div layout className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence>
          {shown.map((r) => (
            <motion.div layout key={r.name} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }} className="card glow p-5">
              <div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{r.name}</h3><span className="font-mono text-xs text-accent">{r.lang}</span></div>
              <p className="mt-2 text-sm text-muted">{r.desc[lang]}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{r.topics.slice(0, 5).map((x) => <span key={x} className="rounded bg-line/50 px-2 py-0.5 font-mono text-xs">{x}</span>)}</div>
              <div className="mt-3 flex items-center gap-3 font-mono text-xs text-muted"><span>★ {r.stars}</span><span>⑂ {r.forks}</span><span>{t.updated} {new Date(r.updated).toLocaleDateString(lang)}</span></div>
              <div className="mt-3 flex gap-4 text-sm">
                <a href={r.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">{t.open} ↗</a>
                {caseStudyHref(r.name) && <a href={caseStudyHref(r.name) || "#"} className="text-accent hover:underline">{t.caseStudy} ↗</a>}
                <button onClick={() => setOpen(r)} className="text-muted hover:text-ink">{t.more}</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open && <RepoModal key={open.name} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function RepoModal({ p, onClose }: { p: Proj; onClose: () => void }) {
  const { lang } = useApp(); const t = T[lang];
  const [md, setMd] = useState<string | null>(null); const [err, setErr] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])") || []);
    (focusable()[0] || dialog)?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onClose(); return; }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) { event.preventDefault(); dialog?.focus(); return; }
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => { document.removeEventListener("keydown", handleKeyDown); previousFocus?.focus(); };
  }, [onClose]);
  useEffect(() => {
    if (!p.live) { setErr(true); return; }
    const ctl = new AbortController(); const tok = process.env.NEXT_PUBLIC_GITHUB_TOKEN;
    fetch(`https://api.github.com/repos/${GH_USER}/${p.name}/readme`, { signal: ctl.signal, headers: { Accept: "application/vnd.github.raw+json", ...(tok ? { Authorization: `Bearer ${tok}` } : {}) } })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
      .then((x) => setMd(x.slice(0, 3500)))
      .catch((e) => { if (e.name !== "AbortError") setErr(true); });
    return () => ctl.abort();
  }, [p]);
  const h = "font-mono text-xs uppercase tracking-widest text-accent";
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-label={p.name} tabIndex={-1} initial={{ y: 24, scale: 0.97 }} animate={{ y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()} className="card max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4">
          <div><h3 className="text-xl font-semibold">{p.name}</h3><p className="font-mono text-xs text-accent">{p.lang} · ★ {p.stars} · ⑂ {p.forks}</p></div>
          <button onClick={onClose} aria-label={t.less} className="rounded border border-line px-2 py-1 text-sm hover:border-accent">✕</button>
        </div>
        {p.desc[lang] && <p className="mt-3 text-sm text-muted">{p.desc[lang]}</p>}
        {p.arch && <div className="mt-5"><h4 className={h}>{t.arch}</h4><p className="mt-1 text-sm leading-relaxed">{p.arch[lang]}</p></div>}
        <div className="mt-5">
          <h4 className={h}>README</h4>
          {md === null && !err && <p className="mt-1 animate-pulse text-sm text-muted">{t.loading}</p>}
          {err && <p className="mt-1 text-sm text-muted">{t.readmeErr}</p>}
          {md && <article dir="ltr" className="mt-1 max-h-72 space-y-3 overflow-auto break-words rounded-lg border border-line bg-bg p-3 text-sm leading-relaxed [&_a]:text-accent [&_a]:underline [&_blockquote]:border-s-2 [&_blockquote]:border-accent [&_blockquote]:ps-3 [&_code]:rounded [&_code]:bg-surface [&_code]:px-1 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:text-base [&_h2]:font-semibold [&_li]:ms-4 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_ul]:list-disc">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
              a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>,
              img: ({ src, alt }) => src ? <a href={src} target="_blank" rel="noreferrer" className="text-accent underline">{alt || "View README image"}</a> : <span>{alt}</span>,
            }}>{md}</ReactMarkdown>
          </article>}
        </div>
        <a href={p.url} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm text-accent hover:underline">{t.open} ↗</a>
      </motion.div>
    </motion.div>
  );
}

function Skills() {
  const { lang } = useApp(); const t = T[lang];
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <motion.div {...rev} className="grid gap-10 md:grid-cols-3">
        <div className="md:col-span-3"><H>{t.skills}</H><div className="flex flex-wrap gap-2">{SKILLS.map((s) => <span key={s} className="card px-3 py-1 font-mono text-sm">{s}</span>)}</div></div>
        <div className="md:col-span-2"><H>{t.certs}</H><ul className="space-y-2 text-sm text-muted">{CERTS.map((c) => <li key={c.en}>▸ {c[lang]}</li>)}</ul></div>
        <div><H>{t.langs}</H><ul className="space-y-2 text-sm text-muted">{LANGS.map((c) => <li key={c.en}>▸ {c[lang]}</li>)}</ul></div>
      </motion.div>
    </section>
  );
}

function Copy({ label, value, href }: { label: string; value: string; href: string }) {
  const t = T[useApp().lang]; const [ok, setOk] = useState(false);
  return (
    <div className="card flex items-center justify-between gap-3 px-4 py-3 text-sm">
      <div className="min-w-0"><div className="font-mono text-xs text-accent">{label}</div><a href={href} target="_blank" rel="noreferrer" className="block truncate hover:underline" dir="ltr">{value}</a></div>
      <button onClick={async () => { try { await navigator.clipboard.writeText(value); setOk(true); setTimeout(() => setOk(false), 1500); } catch {} }} className="shrink-0 rounded border border-line px-2 py-1 text-xs hover:border-accent">{ok ? t.copied : t.copy}</button>
    </div>
  );
}

function Contact() {
  const t = T[useApp().lang]; const [f, setF] = useState({ name: "", email: "", msg: "" }); const [note, setNote] = useState("");
  const valid = f.name.trim() && /^\S+@\S+\.\S+$/.test(f.email) && f.msg.trim().length > 5;
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (!valid) return setNote(t.invalid);
    setBusy(true); setNote(t.sending);
    try {
      const r = await fetch(FORM, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name: f.name, email: f.email, message: f.msg }) });
      if (!r.ok) throw new Error(String(r.status));
      setNote(t.sentOk); setF({ name: "", email: "", msg: "" });
    } catch { setNote(t.sendErr); } finally { setBusy(false); }
  };
  const inp = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent";
  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-16">
      <H>{t.contact}</H>
      <div className="grid gap-8 md:grid-cols-2">
        <motion.div {...rev} className="space-y-3">
          <Copy label="GitHub" value="github.com/Moetaz0" href={LINKS.github} />
          <Copy label="LinkedIn" value="in/moetaz-abdallah-37140b22b" href={LINKS.linkedin} />
          <Copy label="Email" value={LINKS.email} href={`mailto:${LINKS.email}`} />
          <Copy label="Phone" value={LINKS.phone} href={`tel:${LINKS.phone.replace(/\s/g, "")}`} />
          {SOCIAL_LINKS.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="card block px-4 py-3 text-sm text-accent hover:underline">{social.label} ↗</a>)}
        </motion.div>
        <motion.div {...rev} className="space-y-3">
          <input className={inp} placeholder={t.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label={t.name} />
          <input className={inp} placeholder={t.email} type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-label={t.email} />
          <textarea className={inp} rows={5} placeholder={t.msg} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} aria-label={t.msg} />
          <button onClick={submit} disabled={busy} className="rounded-lg bg-accent px-5 py-2.5 font-medium text-bg disabled:opacity-60">{t.send}</button>
          <p role="status" className="text-sm text-muted">{note}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function Site() {
  const { scrollYProgress } = useScroll(); const w = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <>
      <motion.div style={{ scaleX: w, transformOrigin: "left" }} className="fixed inset-x-0 top-0 z-50 h-0.5 bg-accent" />
      <Nav /><main><Hero /><About /><Timeline /><Projects /><Skills /><Contact /></main>
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">© {new Date().getFullYear()} Moetaz Abdallah</footer>
    </>
  );
}
