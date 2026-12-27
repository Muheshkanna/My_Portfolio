import { profile, results, projects, experience, education } from "@/content";
import { List, Links, Contact } from "../samurai/shared";

export const Tallies = () => (
  <>
    <ul className="df-grid">{results.map(([n, t]) => <li className="df-rune" key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
    <dl className="df-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </>
);
export const Entry = ({ id }: { id: keyof typeof projects }) => {
  const p = projects[id];
  return (
    <>
      <p>{p.dates}</p><h3>{p.title}</h3><p><b>{p.outcome}</b></p>
      <List items={p.points} c="df-pts" /><List items={p.stack.split(", ")} c="df-sigils" /><Links live={p.live} code={p.code} />
    </>
  );
};
export const Chronicle = () => (
  <>
    <section id="experience"><h2>Experience</h2><div className="df-grid">{experience.map((e) => <div className="df-parch" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="df-pts" /></div>)}</div></section>
    <section id="education"><h2>Education</h2><div className="df-grid">{education.map((e) => <div className="df-parch" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
    <Contact />
  </>
);
