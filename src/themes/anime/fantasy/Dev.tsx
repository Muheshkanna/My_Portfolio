import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { List, Me } from "../samurai/shared";
import { Tallies, Entry, Chronicle } from "./common";
import "./style.css";

/* Developer: a guild hall. Accept a quest notice to read it. */
export default function GuildDev() {
  const r = roles.sde;
  const [open, setOpen] = useState("");
  return (
    <main className="df df-guild">
      <div className="df-banner"><h1>{profile.name}</h1><h3>{r.title}</h3><p>{r.summary}</p><Me role="sde" /></div>
      <section id="projects"><h2>Quest board</h2><p>Accept a notice to read the full quest.</p>
        <div className="df-board">
          {r.order.map((k) => (
            <article className={`df-parch ${open === k ? "open" : ""}`} key={k}>
              {open === k ? <Entry id={k} /> : <><p>{projects[k].dates}</p><h3>{projects[k].title}</h3><p>{projects[k].outcome}</p></>}
              <button className="df-seal" aria-expanded={open === k} onClick={() => setOpen(open === k ? "" : k)}>{open === k ? "Close" : "Accept quest"}</button>
            </article>
          ))}
        </div>
      </section>
      <Tallies />
      <section id="skills"><h2>Armoury</h2>{r.skills.map(([g, items]) => <div className="df-shelf" key={g}><h3>{g}</h3><List items={items} c="df-sigils" /></div>)}</section>
      <Chronicle />
    </main>
  );
}
