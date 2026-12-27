import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: a holographic viewer. Turn the ring to bring a project forward. */
export default function Hologram() {
  const r = roles.ml;
  const [turn, setTurn] = useState(0);
  const n = r.order.length, at = ((turn % n) + n) % n;
  return (
    <main className="x ft">
      <div className="ft-hero"><Head role="ml" /></div>
      <section id="projects"><h2>Model viewer</h2>
        <div className="ft-stage"><div className="ft-ring" style={{ transform: `translateZ(-12rem) rotateY(${-turn * 90}deg)` }}>
          {r.order.map((id, i) => <button key={id} tabIndex={-1} style={{ transform: `rotateY(${i * 90}deg) translateZ(12rem)` }} onClick={() => setTurn(turn + ((i - at + n + 2) % n) - 2)}>{projects[id].title.split(":")[0]}</button>)}
        </div></div>
        <div className="ft-ctrl"><button onClick={() => setTurn(turn - 1)}>Rotate left</button><button onClick={() => setTurn(turn + 1)}>Rotate right</button></div>
        <Project id={r.order[at]} />
      </section>
      <Rest role="ml" skills="Capabilities" />
    </main>
  );
}
