import { useState } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* ML: mission control. Projects are satellites in orbit. */
export default function Mission() {
  const [pick, setPick] = useState(roles.ml.order[0]);
  return (
    <main className="x ae">
      <div className="ae-top"><Head role="ml" /></div>
      <section id="projects"><h2>Objects in orbit</h2><p>Select a satellite to read its telemetry.</p>
        <div className="ae-deck">
          <div className="ae-sky"><i className="ae-planet" />
            {roles.ml.order.map((id, i) => <div className="ae-orbit" key={id} style={{ inset: `${i * 9}%`, animationDuration: `${50 - i * 9}s`, animationDelay: `-${i * 7}s` }}><button aria-pressed={id === pick} aria-label={projects[id].title} onClick={() => setPick(id)}>{i + 1}</button></div>)}
          </div>
          <Project id={pick} />
        </div>
        <div className="ae-keys">{roles.ml.order.map((id, i) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>{i + 1}. {projects[id].title.split(":")[0]}</button>)}</div>
      </section>
      <Rest role="ml" skills="Onboard systems" />
    </main>
  );
}
