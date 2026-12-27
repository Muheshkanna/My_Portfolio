import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../anime/samurai/shared";
import { Hud, Card, Story } from "./common";
import "./style.css";

const spots = [[10, 72], [34, 30], [62, 66], [87, 24]];

/* Developer: a world map. Walk between levels; each level is a project. */
export default function LevelSelect() {
  const r = roles.sde;
  const [at, setAt] = useState(0);
  return (
    <main className="gm gm-world">
      <div className="gm-select">
        <div><p className="gm-start">Player 1</p><h1>{profile.name}</h1><h3>{r.title}</h3></div>
        <div><p>{r.summary}</p><Me role="sde" /></div>
      </div>
      <section id="projects"><h2>Select a level</h2>
        <div className="gm-map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M10 72C20 72 22 30 34 30S50 66 62 66 76 24 87 24" /></svg>
          {r.order.map((id, i) => <button key={id} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }} aria-pressed={i === at} aria-label={`Level ${i + 1}: ${projects[id].title}`} onClick={() => setAt(i)}>{i + 1}</button>)}
          <span className="gm-hero" aria-hidden style={{ left: `${spots[at][0]}%`, top: `${spots[at][1]}%` }} />
        </div>
        <Card id={r.order[at]} />
      </section>
      <Hud />
      <section id="skills"><h2>Inventory</h2>{r.skills.map(([g, items]) => <div className="gm-bag" key={g}><h3>{g}</h3><List items={items} c="gm-slots" /></div>)}</section>
      <Story />
    </main>
  );
}
