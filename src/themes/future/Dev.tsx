import type { PointerEvent } from "react";
import { roles } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

const tilt = (e: PointerEvent<HTMLDivElement>) => {
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.transform = `perspective(900px) rotateY(${((e.clientX - b.left) / b.width - 0.5) * 9}deg) rotateX(${(0.5 - (e.clientY - b.top) / b.height) * 9}deg)`;
};
/* Developer: floating spatial windows that tilt toward the pointer. */
export default function Spatial() {
  return (
    <main className="x ft ft-space">
      <div className="ft-window ft-hero" onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}><Head role="sde" /></div>
      <section id="projects"><h2>Open apps</h2>
        <div className="ft-apps">{roles.sde.order.map((id) => <div className="ft-window" key={id} onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}><Project id={id} /></div>)}</div>
      </section>
      <Rest role="sde" skills="Toolbox" />
      <nav className="ft-dock" aria-label="Sections"><a href="#projects">Apps</a><a href="#skills">Toolbox</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
    </main>
  );
}
