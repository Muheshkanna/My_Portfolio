import { profile, results, projects, experience, education } from "@/content";
import { List, Links, Contact } from "../anime/samurai/shared";

export const Hud = () => (
  <>
    <ul className="gm-grid">{results.map(([n, t]) => <li className="gm-box" key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
    <dl className="gm-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </>
);
export const Card = ({ id }: { id: keyof typeof projects }) => {
  const p = projects[id];
  return (
    <article className="gm-box gm-card" key={id} aria-live="polite">
      <p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
      <List items={p.points} c="gm-pts" /><List items={p.stack.split(", ")} c="gm-items" /><Links live={p.live} code={p.code} />
    </article>
  );
};
export const Story = () => (
  <>
    <section id="experience"><h2>Experience</h2><div className="gm-grid">{experience.map((e) => <div className="gm-box" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="gm-pts" /></div>)}</div></section>
    <section id="education"><h2>Education</h2><div className="gm-grid">{education.map((e) => <div className="gm-box" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
    <Contact />
  </>
);
