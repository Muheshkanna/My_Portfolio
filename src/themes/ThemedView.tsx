import type { CSSProperties } from "react";
import { profile, roles, results, projects, experience, education, type Role } from "@/content";
import { readable, type Theme } from "./registry";

const fonts = { sans: "'Instrument Sans', sans-serif", serif: "'Shippori Mincho', Georgia, serif", display: "Unbounded, sans-serif", mono: "ui-monospace, monospace" };
export const themeVars = (t: Theme) => ({
  "--bg": t.bg, "--card": t.card, "--ink": t.ink, "--soft": t.ink, "--line": `${t.ink}33`,
  "--blue": t.accent2, "--hi": t.accent, "--a2": t.accent2, "--on": readable(t.accent),
  "--r": `${t.radius}px`, "--head": fonts[t.font],
} as CSSProperties);
const ext = { target: "_blank", rel: "noopener noreferrer" };
const List = ({ items, c }: { items: string[]; c: string }) => <ul className={c}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export default function ThemedView({ role, theme }: { role: Role; theme: Theme }) {
  const r = roles[role];
  const timeline = [
    ["Experience", experience.map((e) => ({ t: e.role, s: `${e.org}, ${e.dates}`, p: e.points }))],
    ["Education", education.map((e) => ({ t: e.name, s: `${e.where}, ${e.dates}, ${e.note}`, p: [] as string[] }))],
  ] as const;
  return (
    <main className="wrap tv">
      {theme.decor !== "none" && theme.decor !== "grid" && (
        <div className={`decor ${theme.decor}`} aria-hidden>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${i * 1.3}s`, animationDuration: `${9 + (i % 5) * 2}s` }} />)}</div>
      )}
      <div className="tv-hero">
        <h1>{profile.name}</h1>
        <p className="tv-role">{r.title}</p>
        <p>{r.summary}</p>
        <div className="btns">
          <a className="btn main" href={r.resume} download>Download resume</a>
          <a className="btn" href={profile.github} {...ext}>GitHub</a>
          <a className="btn" href={profile.linkedin} {...ext}>LinkedIn</a>
        </div>
      </div>
      <dl className="facts">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <ul className="tv-stats">{results.map(([n, t]) => <li key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
      <section id="projects"><h2>Projects</h2>
        <div className={`tv-projects ${theme.layout}`}>
          {r.order.map((id, i) => {
            const p = projects[id];
            return (
              <article key={id}>
                <div className="art" aria-hidden><span>{theme.name === "Anime" ? `Episode ${i + 1}` : p.title.split(":")[0]}</span></div>
                <div className="tv-body">
                  <p>{p.dates}</p><h3>{p.title}</h3><p>{p.outcome}</p>
                  <List items={p.points} c="pts" /><List items={p.stack.split(", ")} c="tags" />
                  <div className="btns">
                    {p.live && <a className="btn main" href={p.live} {...ext}>Live app</a>}
                    <a className="btn" href={p.code} {...ext}>Source code</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section id="skills"><h2>Skills</h2>
        <div className="tv-skills">{r.skills.map(([g, items]) => <div key={g}><h3>{g}</h3><List items={items} c="tags" /></div>)}</div>
      </section>
      {timeline.map(([title, list]) => (
        <section key={title} id={title.toLowerCase()}><h2>{title}</h2>
          <div className="tv-time">{list.map((e) => <div key={e.t}><h3>{e.t}</h3><p>{e.s}</p><List items={[...e.p]} c="pts" /></div>)}</div>
        </section>
      ))}
      <section id="contact"><h2>Contact</h2>
        <div className="btns">
          <a className="btn main" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn" href={`tel:+91${profile.phone}`}>{profile.phone}</a>
          <a className="btn" href={roles.ml.resume} download>ML resume</a>
          <a className="btn" href={roles.sde.resume} download>Developer resume</a>
        </div>
      </section>
    </main>
  );
}
