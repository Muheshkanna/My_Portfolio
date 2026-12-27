import { profile, results, projects, experience, education, type Role, roles } from "@/content";
import { List, Links, Me, Contact } from "./anime/samurai/shared";

export const Head = ({ role }: { role: Role }) => (
  <div><h1>{profile.name}</h1><h3>{roles[role].title}</h3><p>{roles[role].summary}</p><Me role={role} /></div>
);
export const Project = ({ id }: { id: keyof typeof projects }) => {
  const p = projects[id];
  return (
    <article className="x-card x-in" key={id} aria-live="polite">
      <p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
      <List items={p.points} c="x-pts" /><List items={p.stack.split(", ")} c="x-tags" /><Links live={p.live} code={p.code} />
    </article>
  );
};
export const Rest = ({ role, skills }: { role: Role; skills: string }) => (
  <>
    <ul className="x-grid">{results.map(([n, t]) => <li className="x-card x-stat" key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
    <dl className="x-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <section id="skills"><h2>{skills}</h2><div className="x-grid">{roles[role].skills.map(([g, items]) => <div className="x-card" key={g}><h3>{g}</h3><List items={items} c="x-tags" /></div>)}</div></section>
    <section id="experience"><h2>Experience</h2><div className="x-grid">{experience.map((e) => <div className="x-card" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="x-pts" /></div>)}</div></section>
    <section id="education"><h2>Education</h2><div className="x-grid">{education.map((e) => <div className="x-card" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
    <Contact />
  </>
);
