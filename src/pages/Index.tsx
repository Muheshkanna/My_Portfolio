import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile, roles, results, projects, experience, education, type Role } from "@/content";

const lnk =
  "underline underline-offset-4 decoration-border hover:decoration-primary hover:text-primary transition-colors";

/* ---------- AI/ML hero visual: an embedding space with flagged outliers ---------- */
const EmbeddingField = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const v = (n: string) => `hsl(${getComputedStyle(document.documentElement).getPropertyValue(n).trim()})`;
    const good = v("--primary"), bad = v("--accent");
    const centers = [[0.18, 0.4], [0.5, 0.72], [0.84, 0.32]];
    const pts = Array.from({ length: 160 }, (_, i) => ({
      k: i % 3, a: Math.random() * 6.28, r: 0.02 + Math.random() * 0.1, s: 0.2 + Math.random() * 0.5,
      bad: i < 6, bx: 0.1 + Math.random() * 0.8, by: 0.1 + Math.random() * 0.8,
    }));
    let w = 0, h = 0, raf = 0;
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    const draw = (t: number) => {
      g.clearRect(0, 0, w, h);
      const m = Math.min(w, h) * 1.3;
      pts.forEach((p) => {
        const a = p.a + (t / 1000) * p.s * 0.4;
        const x = p.bad ? p.bx * w + Math.cos(a) * 6 : centers[p.k][0] * w + Math.cos(a) * p.r * m;
        const y = p.bad ? p.by * h + Math.sin(a) * 6 : centers[p.k][1] * h + Math.sin(a) * p.r * m;
        g.beginPath();
        g.fillStyle = p.bad ? bad : good;
        g.globalAlpha = p.bad ? 1 : 0.5;
        g.arc(x, y, p.bad ? 3.5 : 2, 0, 6.28);
        g.fill();
        if (p.bad) { g.beginPath(); g.strokeStyle = bad; g.globalAlpha = 0.5; g.arc(x, y, 8 + Math.sin(t / 400 + p.a) * 3, 0, 6.28); g.stroke(); }
      });
    };
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop); };
    size();
    window.addEventListener("resize", size);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) draw(0); else raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
};

/* ---------- Full-stack hero visual: a layered stack that spreads on hover ---------- */
const StackVisual = () => (
  <div className="stack relative mx-auto h-72 w-full max-w-sm" aria-hidden>
    {[
      ["Frontend", "React, Nuxt, TypeScript", "bg-accent"],
      ["API", "FastAPI, Node, REST", "bg-primary"],
      ["Data", "PostgreSQL, MongoDB", "bg-card"],
    ].map(([n, s, bg], i) => (
      <div key={n} className={`layer win absolute left-0 right-0 p-5 ${bg}`} style={{ top: i * 78, ["--i" as string]: i, zIndex: 3 - i }}>
        <p className="font-display text-xl font-bold">{n}</p>
        <p className="font-mono text-sm">{s}</p>
      </div>
    ))}
  </div>
);

const Section = ({ id, title, sde, children }: { id: string; title: string; sde: boolean; children: ReactNode }) => (
  <section id={id} className="scroll-mt-16 border-t border-border py-14">
    <h2 className="mb-9 font-display text-3xl tracking-tight">
      {sde ? <span className="-rotate-1 inline-block border-2 border-foreground bg-accent px-3 py-0.5 font-bold text-accent-foreground">{title}</span> : <span className="font-medium">{title}</span>}
    </h2>
    {children}
  </section>
);

const Row = ({ meta, children }: { meta: string; children: ReactNode }) => (
  <div className="grid gap-2 py-6 first:pt-0 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-8">
    <p className="font-mono text-sm text-muted-foreground">{meta}</p>
    <div>{children}</div>
  </div>
);

const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground marker:text-primary">
    {items.map((p) => <li key={p}>{p}</li>)}
  </ul>
);

const Index = () => {
  const [role, setRole] = useState<Role>(() =>
    new URLSearchParams(window.location.search).get("role") === "sde" ? "sde" : "ml");
  const r = roles[role];
  const sde = role === "sde";

  useEffect(() => {
    document.documentElement.dataset.theme = role;
    const url = new URL(window.location.href);
    url.searchParams.set("role", role);
    window.history.replaceState(null, "", url);
  }, [role]);

  const chip = sde
    ? "border-2 border-foreground bg-card px-2.5 py-1 text-sm font-semibold shadow-[2px_2px_0_hsl(var(--foreground))]"
    : "rounded-full border border-border bg-card/70 px-3 py-1 text-sm";

  return (
    <div key={role} className="swap min-h-screen">
      <header className={`sticky top-0 z-40 bg-background/90 backdrop-blur ${sde ? "border-b-2 border-foreground" : "border-b border-border"}`}>
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 sm:px-8">
          <a href="#top" className="font-display text-lg font-semibold">{profile.name}</a>
          <nav aria-label="Main" className="flex items-center gap-4 text-sm sm:gap-6">
            <a href="#projects" className={lnk}>Projects</a>
            <a href="#experience" className={`${lnk} hidden sm:inline`}>Experience</a>
            <a href="#skills" className={`${lnk} hidden sm:inline`}>Skills</a>
            <a href="#contact" className={lnk}>Contact</a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6 sm:px-8">
        <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
          {!sde && (
            <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
              <EmbeddingField />
              <p className="absolute bottom-4 right-2 hidden font-mono text-xs text-muted-foreground sm:block">
                embedding space: 3 clusters, 6 outliers flagged
              </p>
            </div>
          )}
          <div className={`relative z-10 ${sde ? "grid items-center gap-12 md:grid-cols-[1.2fr_1fr]" : ""}`}>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted-foreground">View profile as</span>
                <div role="group" aria-label="Choose which profile to view"
                  className={`inline-flex p-1 ${sde ? "border-2 border-foreground bg-card" : "rounded-full border border-border bg-card/70"}`}>
                  {(Object.keys(roles) as Role[]).map((k) => (
                    <button key={k} onClick={() => setRole(k)} aria-pressed={role === k}
                      className={`px-4 py-1.5 text-sm font-semibold transition-colors ${sde ? "" : "rounded-full"} ${
                        role === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                      {roles[k].label}
                    </button>
                  ))}
                </div>
              </div>

              <h1 className={`mt-8 font-display tracking-tight ${sde ? "text-6xl font-extrabold sm:text-8xl" : "text-6xl font-medium sm:text-8xl"}`}>
                {profile.name}
              </h1>
              <p className={`mt-5 inline-block font-display text-xl sm:text-2xl ${
                sde ? "-rotate-1 border-2 border-foreground bg-accent px-3 py-1 font-bold text-accent-foreground" : "italic text-primary"}`}>
                {r.title}
              </p>
              <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{r.summary}</p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={r.resume} download
                  className={`px-5 py-2.5 font-semibold bg-primary text-primary-foreground hover:opacity-90 ${
                    sde ? "border-2 border-foreground shadow-[4px_4px_0_hsl(var(--foreground))]" : "rounded-lg"}`}>
                  Download resume (PDF)
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={lnk}>GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={lnk}>LinkedIn</a>
              </div>
            </div>
            {sde && <StackVisual />}
          </div>

          <dl className="relative z-10 mt-14 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
            {profile.facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="results" title="Results" sde={sde}>
          <ul className="grid gap-6 sm:grid-cols-3">
            {results.map(([n, t]) => (
              <li key={n} className={sde ? "win p-5" : ""}>
                <p className={`font-display text-5xl ${sde ? "font-extrabold" : "font-medium text-primary"}`}>{n}</p>
                <p className="mt-2 text-muted-foreground">{t}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects" sde={sde}>
          <div className={sde ? "grid gap-8 md:grid-cols-2" : "space-y-12"}>
            {r.order.map((id) => {
              const p = projects[id];
              const links = (
                <p className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                  {p.live && (sde
                    ? <a href={p.live} target="_blank" rel="noopener noreferrer" className="border-2 border-foreground bg-primary px-3 py-1 text-primary-foreground">Live app</a>
                    : <a href={p.live} target="_blank" rel="noopener noreferrer" className={lnk}>Live app</a>)}
                  <a href={p.code} target="_blank" rel="noopener noreferrer"
                    className={sde ? "border-2 border-foreground bg-card px-3 py-1" : lnk}>Source code</a>
                </p>
              );
              const stack = (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.split(", ").map((s) => <span key={s} className={`font-mono text-xs ${chip}`}>{s}</span>)}
                </div>
              );
              return sde ? (
                <article key={id} className="win flex flex-col">
                  <div className="flex items-center gap-2 border-b-2 border-foreground bg-secondary px-3 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground" />
                    <span className="ml-2 truncate font-mono text-xs">{(p.live ?? p.code).replace("https://", "")}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs text-muted-foreground">{p.dates}</p>
                    <h3 className="mt-1 font-display text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 font-medium">{p.outcome}</p>
                    <Points items={p.points} />
                    {stack}
                    <div className="mt-auto">{links}</div>
                  </div>
                </article>
              ) : (
                <article key={id} className="border-l-2 border-primary/60 pl-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                    <p className="font-mono text-sm text-muted-foreground">{p.dates}</p>
                  </div>
                  <p className="mt-2 font-display text-lg italic">{p.outcome}</p>
                  <Points items={p.points} />
                  {stack}
                  {links}
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="experience" title="Experience" sde={sde}>
          <div className="divide-y divide-border">
            {experience.map((e) => (
              <Row key={e.role} meta={e.dates}>
                <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                <p className="text-muted-foreground">{e.org}</p>
                <Points items={e.points} />
              </Row>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" sde={sde}>
          <div className="divide-y divide-border">
            {r.skills.map(([group, items]) => (
              <Row key={group} meta={group}>
                <ul className="flex flex-wrap gap-2">
                  {items.map((s) => <li key={s} className={chip}>{s}</li>)}
                </ul>
              </Row>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education" sde={sde}>
          <div className="divide-y divide-border">
            {education.map((e) => (
              <Row key={e.name} meta={e.dates}>
                <h3 className="font-display text-lg font-semibold">{e.name}</h3>
                <p className="text-muted-foreground">{e.where}, {e.note}</p>
              </Row>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" sde={sde}>
          <p className="max-w-[60ch] text-lg text-muted-foreground">
            I'm available immediately for full-time roles. Email is the quickest way to reach me.
          </p>
          <ul className="mt-6 space-y-2 font-medium">
            <li><a href={`mailto:${profile.email}`} className={lnk}>{profile.email}</a></li>
            <li><a href={`tel:+91${profile.phone}`} className={lnk}>{profile.phone}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={lnk}>LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className={lnk}>GitHub</a></li>
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Resume: <a href={roles.ml.resume} download className={lnk}>ML engineer</a>
            {" or "}
            <a href={roles.sde.resume} download className={lnk}>Software developer</a>
          </p>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-5xl px-6 text-sm text-muted-foreground sm:px-8">© 2026 {profile.name}</p>
      </footer>
    </div>
  );
};

export default Index;
