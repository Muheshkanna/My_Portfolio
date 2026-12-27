import { roles } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

const Pulse = () => (
  <svg className="hc-ecg" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden><path pathLength="100" d="M0 30H90l12-8 12 8h30l10 20 14-46 14 40 10-14h60l14-10 14 10H600" /></svg>
);
/* Developer: a patient monitor. Every project is a live channel. */
export default function Monitor() {
  return (
    <main className="x hc hc-ward">
      <div className="hc-screen"><Head role="sde" /><Pulse /></div>
      <section id="projects"><h2>Monitored channels</h2>
        {roles.sde.order.map((id, i) => <div className="hc-channel" key={id}><p>Channel {i + 1}</p><Pulse /><Project id={id} /></div>)}
      </section>
      <Rest role="sde" skills="Instruments" />
    </main>
  );
}
