import { useEffect, useState } from "react";
import { animeGenres } from "./worlds";
import { presets, safe, closestPreset, type Theme } from "./registry";

export type Choice = { id: string; theme: Theme | null };
const original: Choice = { id: "original", theme: null };
const fromId = (id: string | null): Choice | null =>
  id === "original" ? original : id && presets[id] ? { id, theme: presets[id] } : null;
const parse = (json: string | null): Choice | null => {
  try { const t = safe(JSON.parse(json ?? "")); return t ? { id: "custom", theme: t } : null; } catch { return null; }
};
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };

/* "shounen theme", "shonen style" and "shonen" all mean the same thing */
const filler = /\b(theme|themed|style|styled|mode|design|look|vibe|version|type|anime(?=\s+\S)|portfolio|please|show|me|give|a|an|the|in|make|it|into|i|want|switch|to)\b/g;
const aliases: Record<string, string> = {
  shounen: "shonen", "shōnen": "shonen", samurai: "anime", "soft countryside": "countryside", "soft country side": "countryside",
  "cyber security": "cybersecurity", minimal: "minimalistic", minimalist: "minimalistic", game: "gaming", games: "gaming",
  soccer: "football", "foot ball": "football", space: "aerospace", "aero space": "aerospace", health: "healthcare", medical: "healthcare",
  cinema: "cinematic", futurism: "futuristic", creativity: "creative",
};
const themeName = (q: string) => {
  const n = q.toLowerCase().replace(filler, " ").replace(/[^\p{L} ]/gu, " ").replace(/\s+/g, " ").trim();
  return aliases[n] ?? n;
};

export const useTheme = () => {
  const [choice, setChoice] = useState<Choice>(() => {
    const q = new URLSearchParams(location.search);
    return parse(q.get("custom")) ?? fromId(q.get("theme")) ?? parse(read("themeCustom")) ?? fromId(read("themeId")) ?? original;
  });
  const [previous, setPrevious] = useState<Choice | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    const custom = choice.id === "custom" ? JSON.stringify(choice.theme) : "";
    try { localStorage.setItem("themeId", choice.id); localStorage.setItem("themeCustom", custom); } catch { /* storage blocked */ }
    const url = new URL(location.href);
    url.searchParams.delete("theme"); url.searchParams.delete("custom");
    if (custom) url.searchParams.set("custom", custom);
    else if (choice.id !== "original") url.searchParams.set("theme", choice.id);
    history.replaceState(null, "", url);
  }, [choice]);

  const apply = (next: Choice) => { setPrevious(choice); setChoice(next); };

  const search = async (prompt: string) => {
    if (!prompt.trim() || busy) return;
    setNote("");
    const exact = fromId(themeName(prompt));
    if (exact) return apply(exact);
    const genre = animeGenres.find(([, re]) => re.test(prompt));
    if (/anime|samurai/i.test(prompt) || genre) {
      const built = /samurai/i.test(prompt) ? null : fromId(genre?.[0] ?? null);
      apply(built ?? fromId("anime")!);
      if (genre && !built && !/samurai/i.test(prompt)) setNote(`The ${genre[0]} anime style isn’t built yet, so here is samurai.`);
      return;
    }
    if (/gaming|video ?game|arcade/i.test(prompt)) return apply(fromId("gaming")!);
    if (/football|soccer/i.test(prompt)) return apply(fromId("football")!);
    if (/aero|\bspace|rocket|nasa/i.test(prompt)) return apply(fromId("aerospace")!);
    if (/health|medical|hospital|clinic/i.test(prompt)) return apply(fromId("healthcare")!);
    if (/cyber ?secur|security|hack/i.test(prompt)) return apply(fromId("cybersecurity")!);
    if (/futur|holograph/i.test(prompt)) return apply(fromId("futuristic")!);
    if (/cinema|\bfilm|movie/i.test(prompt)) return apply(fromId("cinematic")!);
    if (/minimalis/i.test(prompt)) return apply(fromId("minimalistic")!);
    setBusy(true);
    try {
      const res = await fetch("/api/theme", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      if (res.status === 429) return setNote("Too many requests. Try again in a minute.");
      const theme = res.ok ? safe(await res.json()) : null;
      if (!theme) throw new Error();
      apply({ id: "custom", theme });
    } catch {
      const near = fromId(closestPreset(prompt));
      if (near) { apply(near); setNote(`Custom themes aren’t available right now, so here is ${near.theme!.name}.`); }
      else setNote("Custom themes aren’t available right now. Pick one of the themes below.");
    } finally { setBusy(false); }
  };

  return { choice, busy, note, search, apply: (id: string) => apply(fromId(id)!), back: previous ? () => apply(previous) : null };
};
