import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../anime/samurai/shared";
import { Scoreboard, Report, Career } from "./common";
import "./style.css";

/* Developer: the stack as a formation, projects as player cards that flip. */
export default function Tactics() {
  const r = roles.sde;
  const [flipped, setFlipped] = useState("");
  return (
    <main className="fb fb-club">
      <div className="fb-signing"><p className="fb-tag">New signing</p><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></div>
      <section id="skills"><h2>Starting formation</h2>
        <div className="fb-formation">{r.skills.map(([g, items], i) => <div key={g} style={{ animationDelay: `${i * 0.12}s` }}><h3>{g}</h3><List items={items} c="fb-kit" /></div>)}</div>
      </section>
      <section id="projects"><h2>Squad</h2>
        <div className="fb-squad">
          {r.order.map((id, i) => { const p = projects[id], on = flipped === id; return (
            <article key={id} className={on ? "on" : ""}>
              <p className="fb-no">{i + 1}</p><h3>{p.title}</h3><p>{p.dates}</p>
              <div className="fb-face" key={String(on)}>{on ? <Report id={id} /> : <p>{p.outcome}</p>}</div>
              <button aria-expanded={on} onClick={() => setFlipped(on ? "" : id)}>{on ? "Flip back" : "Flip card"}</button>
            </article>); })}
        </div>
      </section>
      <Scoreboard />
      <Career />
    </main>
  );
}
