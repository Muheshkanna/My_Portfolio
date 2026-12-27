import { profile, results, projects, experience, education, type Role } from "@/content";
import { List, Links, Contact } from "../samurai/shared";

export const Readouts = () => (
  <>
    <ul className="mk-grid">{results.map(([n, t]) => <li className="mk-plate" key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
    <dl className="mk-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </>
);
export const Spec = ({ id }: { id: keyof typeof projects }) => {
  const p = projects[id];
  return (
    <article className="mk-plate mk-spec" key={id} aria-live="polite">
      <p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
      <List items={p.points} c="mk-pts" /><List items={p.stack.split(", ")} c="mk-chips" /><Links live={p.live} code={p.code} />
    </article>
  );
};
export const Record = () => (
  <>
    <section id="experience"><h2>Experience</h2><div className="mk-grid">{experience.map((e) => <div className="mk-plate" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="mk-pts" /></div>)}</div></section>
    <section id="education"><h2>Education</h2><div className="mk-grid">{education.map((e) => <div className="mk-plate" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
    <Contact />
  </>
);
export type { Role };
