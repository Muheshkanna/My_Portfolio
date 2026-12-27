import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../anime/samurai/shared";
import { Hud, Card, Story } from "./common";
import "./style.css";

/* ML: a skill tree. Projects are the major nodes. */
export default function SkillTree() {
  const r = roles.ml;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="gm">
      <div className="gm-title"><p className="gm-start">Press any node</p><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="ml" /></div>
      <Hud />
      <section id="projects"><h2>Skill tree</h2>
        <div className="gm-tree">
          <div className="gm-root">{r.title}</div>
          <div className="gm-nodes">{r.order.map((id) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}><i aria-hidden /><span>{projects[id].title.split(":")[0]}</span></button>)}</div>
        </div>
        <Card id={pick} />
      </section>
      <section id="skills"><h2>Unlocked abilities</h2><div className="gm-grid">{r.skills.map(([g, items]) => <div className="gm-branch" key={g}><h3>{g}</h3><List items={items} c="gm-perks" /></div>)}</div></section>
      <Story />
    </main>
  );
}
