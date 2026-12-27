import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../samurai/shared";
import { Readouts, Spec, Record } from "./common";
import "./style.css";

const parts = ["head", "torso", "arms", "legs"];

/* Developer: a hangar. The robot is built from your projects. */
export default function MechaDev() {
  const r = roles.sde;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="mk mk-hangar">
      <div className="mk-gate"><p className="mk-boot">Hangar 01</p><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></div>
      <section id="projects"><h2>Assembly bay</h2><p>Each part is a project. Pick one.</p>
        <div className="mk-bay">
          <div className="mk-robot">{r.order.map((id, i) => <button key={id} className={parts[i]} aria-pressed={id === pick} onClick={() => setPick(id)}><span>{projects[id].title.split(":")[0]}</span></button>)}</div>
          <Spec id={pick} />
        </div>
      </section>
      <Readouts />
      <section id="skills"><h2>Parts inventory</h2><div className="mk-grid">{r.skills.map(([g, items]) => <div className="mk-plate" key={g}><h3>{g}</h3><List items={items} c="mk-chips" /></div>)}</div></section>
      <Record />
    </main>
  );
}
