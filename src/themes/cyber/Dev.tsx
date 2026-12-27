import { useState } from "react";
import { profile, roles, projects } from "@/content";
import { Me } from "../anime/samurai/shared";
import { Project, Rest } from "../bits";
import Decrypt from "./Decrypt";
import "../bits.css";
import "./style.css";

/* Developer: a network map with a terminal. Each project is a host. */
export default function Network() {
  const r = roles.sde;
  const [pick, setPick] = useState(r.order[0]);
  return (
    <main className="x cy cy-net">
      <div className="cy-term">
        <p aria-hidden>$ whoami</p><h1><Decrypt text={profile.name} /></h1><h3>{r.title}</h3>
        <p aria-hidden>$ cat about.txt</p><p>{r.summary}<b className="cy-caret" aria-hidden /></p><Me role="sde" />
      </div>
      <section id="projects"><h2>Network map</h2><p>Connect to a host.</p>
        <div className="cy-gate">gateway</div>
        <div className="cy-hosts">{r.order.map((id) => <button key={id} aria-pressed={id === pick} onClick={() => setPick(id)}>{projects[id].title.split(":")[0]}</button>)}</div>
        <Project id={pick} />
      </section>
      <Rest role="sde" skills="Installed packages" />
    </main>
  );
}
