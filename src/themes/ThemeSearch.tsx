import { useEffect, useState } from "react";
import { presets } from "./registry";
import type { useTheme } from "./useTheme";
import "./themes.css";

const ideas = ["Describe your dream portfolio experience...", "Anime-inspired cinematic world...", "Luxury black and gold...", "A developer workspace from 2050..."];

const genres = [["anime", "Samurai"], ["shonen", "Shonen"], ["countryside", "Soft countryside"], ["mecha", "Mecha"], ["dark fantasy", "Dark fantasy"]];

export default function ThemeSearch({ t }: { t: ReturnType<typeof useTheme> }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((n) => (n + 1) % ideas.length), 3000); return () => clearInterval(id); }, []);
  return (
    <div className="ts wrap">
      <label htmlFor="ts">Name a theme. Experience my portfolio differently.</label>
      <div className="ts-bar">
        <input id="ts" value={q} maxLength={300} placeholder={ideas[i]} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && t.search(q)} />
        <button onClick={() => t.search(q)} disabled={t.busy}>{t.busy ? "Designing…" : "Transform"}</button>
      </div>
      <div className="ts-chips">
        {["original", "anime", "gaming", "football", "aerospace", "healthcare", "cybersecurity", "futuristic", "cinematic", "minimalistic", "professional", "creative"].map((k) => (
          <button key={k} aria-pressed={t.choice.id === k || (k === "anime" && genres.some(([g]) => g === t.choice.id))} onClick={() => t.apply(k)}>{presets[k]?.name ?? "Original"}</button>
        ))}
        {t.back && <button onClick={t.back}>Previous theme</button>}
      </div>
      {genres.some(([g]) => g === t.choice.id) && (
        <div className="ts-chips" role="group" aria-label="Anime genre">
          {genres.map(([g, label]) => <button key={g} aria-pressed={t.choice.id === g} disabled={!presets[g]} onClick={() => t.apply(g)}>{label}{!presets[g] && " (coming)"}</button>)}
        </div>
      )}
      <p role="status">{t.note}</p>
    </div>
  );
}
