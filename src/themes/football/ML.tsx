import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../anime/samurai/shared";
import { Scoreboard, Report, Career } from "./common";
import "./style.css";

const spots = [[18, 70], [40, 22], [64, 76], [84, 34]];
const path = "M18 70L40 22L64 76L84 34";

/* ML: match analytics. Projects form a passing network. */
export default function MatchBoard() {
  const r = roles.ml;
  const [at, setAt] = useState(0);
  const p = projects[r.order[at]];
  return (
    <main className="fb">
      <div className="fb-title"><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" /></div>
      <Scoreboard />
      <section id="projects"><h2>Passing network</h2><p>Pick a point on the pitch to read its match report.</p>
        <div className="fb-pitch">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <rect x="2" y="3" width="96" height="94" /><path d="M50 3V97M2 25H16V75H2M98 25H84V75H98" />
            <ellipse cx="50" cy="50" rx="9" ry="14" /><path className="fb-pass" d={path} />
            <ellipse className="fb-ball" rx="1.1" ry="1.8"><animateMotion dur="5s" repeatCount="indefinite" path={path} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" /></ellipse>
          </svg>
          {r.order.map((id, i) => <button key={id} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }} aria-pressed={i === at} onClick={() => setAt(i)}><i>{i + 1}</i><span>{projects[id].title.split(":")[0]}</span></button>)}
        </div>
        <article className="fb-card fb-report" key={at} aria-live="polite"><p>{p.dates}</p><h3>{p.title}</h3><Report id={r.order[at]} /></article>
      </section>
      <section id="skills"><h2>Attributes</h2><div className="fb-grid">{r.skills.map(([g, items]) => <div className="fb-card" key={g}><h3>{g}</h3><List items={items} c="fb-kit" /></div>)}</div></section>
      <Career />
    </main>
  );
}
