import { profile, results, projects, experience, education } from "@/content";
import { List, Links, Contact } from "../anime/samurai/shared";

export const Scoreboard = () => (
  <>
    <ul className="fb-score">{results.map(([n, t]) => <li key={n}><b>{n}</b><p>{t}</p></li>)}</ul>
    <dl className="fb-grid">{profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </>
);
export const Report = ({ id }: { id: keyof typeof projects }) => {
  const p = projects[id];
  return (
    <>
      <p><b>{p.outcome}</b></p><List items={p.points} c="fb-pts" /><List items={p.stack.split(", ")} c="fb-kit" /><Links live={p.live} code={p.code} />
    </>
  );
};
export const Career = () => (
  <>
    <section id="experience"><h2>Experience</h2><div className="fb-grid">{experience.map((e) => <div className="fb-card" key={e.role}><h3>{e.role}</h3><p>{e.org}, {e.dates}</p><List items={e.points} c="fb-pts" /></div>)}</div></section>
    <section id="education"><h2>Education</h2><div className="fb-grid">{education.map((e) => <div className="fb-card" key={e.name}><h3>{e.name}</h3><p>{e.where}, {e.dates}, {e.note}</p></div>)}</div></section>
    <Contact />
  </>
);
