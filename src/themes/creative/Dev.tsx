import { useState, type PointerEvent, type ReactNode } from "react";
import { roles, projects } from "@/content";
import { Head, Project, Rest } from "../bits";
import "../bits.css";
import "./style.css";

/* Developer: a desktop with windows you can drag by their title bars */
const Window = ({ title, z, front, children }: { title: string; z: number; front: () => void; children: ReactNode }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [from, setFrom] = useState<{ x: number; y: number } | null>(null);
  const down = (e: PointerEvent<HTMLDivElement>) => {
    front();
    if (!matchMedia("(min-width: 900px)").matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFrom({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };
  return (
    <div className={`cr-win ${from ? "held" : ""}`} style={{ translate: `${pos.x}px ${pos.y}px`, zIndex: z }} onPointerDownCapture={front}>
      <div className="cr-bar" onPointerDown={down} onPointerMove={(e) => from && setPos({ x: e.clientX - from.x, y: e.clientY - from.y })} onPointerUp={() => setFrom(null)} onDoubleClick={() => setPos({ x: 0, y: 0 })}>{title}</div>
      {children}
    </div>
  );
};
export default function Desktop() {
  const [top, setTop] = useState("");
  return (
    <main className="x cr cr-desk">
      <div className="cr-poster"><Head role="sde" /></div>
      <section id="projects"><h2>Desktop</h2><p>Drag a window by its title bar. Double-click the bar to put it back.</p>
        <div className="cr-windows">{roles.sde.order.map((id) => <Window key={id} title={projects[id].title.split(":")[0]} z={top === id ? 5 : 1} front={() => setTop(id)}><Project id={id} /></Window>)}</div>
      </section>
      <Rest role="sde" skills="Drawers" />
    </main>
  );
}
