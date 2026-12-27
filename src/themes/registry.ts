import { z } from "zod";
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/);
export const schema = z.object({
  name: z.string().min(1).max(40),
  bg: hex, card: hex, ink: hex, accent: hex, accent2: hex,
  font: z.enum(["sans", "serif", "display", "mono"]),
  radius: z.number().min(0).max(40),
  layout: z.enum(["grid", "list", "stagger"]),
  motion: z.enum(["calm", "cinematic", "playful"]),
  decor: z.enum(["none", "petals", "stars", "grid"]),
}).strict();
export type Theme = z.infer<typeof schema>;

export const presets: Record<string, Theme> = {
  anime: { name: "Anime", bg: "#111a30", card: "#1b2645", ink: "#f4ecd8", accent: "#e4572e", accent2: "#d9a441", font: "serif", radius: 22, layout: "list", motion: "cinematic", decor: "petals" },
  shonen: { name: "Shonen", bg: "#101a3d", card: "#1b2858", ink: "#ffffff", accent: "#ff7a1a", accent2: "#2bb3ff", font: "display", radius: 0, layout: "grid", motion: "playful", decor: "none" },
  countryside: { name: "Soft countryside", bg: "#e9f0dc", card: "#fffdf5", ink: "#24341f", accent: "#2f6b2a", accent2: "#8a4b1f", font: "serif", radius: 16, layout: "grid", motion: "calm", decor: "none" },
  mecha: { name: "Mecha", bg: "#14213a", card: "#1f3154", ink: "#eef7ff", accent: "#ffd166", accent2: "#48e5ff", font: "display", radius: 0, layout: "grid", motion: "cinematic", decor: "none" },
  "dark fantasy": { name: "Dark fantasy", bg: "#241a33", card: "#33254a", ink: "#f3e9d8", accent: "#ffb257", accent2: "#b05a5a", font: "serif", radius: 6, layout: "grid", motion: "cinematic", decor: "none" },
  gaming: { name: "Gaming", bg: "#1b1f4b", card: "#2a2f6b", ink: "#f4f6ff", accent: "#5dffa9", accent2: "#ff5fa2", font: "display", radius: 8, layout: "grid", motion: "playful", decor: "none" },
  football: { name: "Football", bg: "#0f5132", card: "#0b1f16", ink: "#f5fff8", accent: "#ffdd33", accent2: "#e63946", font: "display", radius: 4, layout: "grid", motion: "playful", decor: "none" },
  aerospace: { name: "Aerospace", bg: "#10233f", card: "#173258", ink: "#eef4ff", accent: "#ff9f43", accent2: "#7fb4ff", font: "display", radius: 4, layout: "grid", motion: "cinematic", decor: "none" },
  healthcare: { name: "Healthcare", bg: "#f2fbfa", card: "#ffffff", ink: "#0f3d3e", accent: "#0f766e", accent2: "#14b8a6", font: "sans", radius: 20, layout: "grid", motion: "calm", decor: "none" },
  cybersecurity: { name: "Cybersecurity", bg: "#06262a", card: "#0a353a", ink: "#d8fff1", accent: "#2fffb3", accent2: "#ff5470", font: "mono", radius: 6, layout: "grid", motion: "cinematic", decor: "none" },
  futuristic: { name: "Futuristic", bg: "#f7f9fc", card: "#ffffff", ink: "#0d2340", accent: "#0e7490", accent2: "#1d6fd6", font: "display", radius: 24, layout: "grid", motion: "playful", decor: "none" },
  cinematic: { name: "Cinematic", bg: "#12333c", card: "#1b4650", ink: "#fdf1dc", accent: "#f4a95a", accent2: "#ff5a4f", font: "serif", radius: 4, layout: "list", motion: "cinematic", decor: "none" },
  minimalistic: { name: "Minimalistic", bg: "#ffffff", card: "#ffffff", ink: "#111111", accent: "#111111", accent2: "#555555", font: "sans", radius: 2, layout: "list", motion: "calm", decor: "none" },
  professional: { name: "Professional", bg: "#ffffff", card: "#f7f8fa", ink: "#14202e", accent: "#1f5fbf", accent2: "#5a6b80", font: "sans", radius: 8, layout: "grid", motion: "calm", decor: "none" },
  creative: { name: "Creative", bg: "#ffdd33", card: "#ffffff", ink: "#161616", accent: "#e0301e", accent2: "#1b3bd6", font: "display", radius: 0, layout: "stagger", motion: "playful", decor: "grid" },
};
const words: Record<string, RegExp> = {
  anime: /anime|samurai|sakura|japan|ghibli|sh[oō]u?nen|mecha/i,
  professional: /professional|minimal|clean|recruiter|corporate/i,
  creative: /creative|bold|art|experimental/i,
};
export const exactPreset = (q: string) => (presets[q.trim().toLowerCase()] ? q.trim().toLowerCase() : null);
export const closestPreset = (q: string) => Object.keys(words).find((k) => words[k].test(q)) ?? null;

const lum = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
export const readable = (on: string) => (contrast(on, "#ffffff") > contrast(on, "#111111") ? "#ffffff" : "#111111");
/* Generated or shared themes must stay readable */
export const safe = (input: unknown): Theme | null => {
  const r = schema.safeParse(input);
  if (!r.success) return null;
  const t = r.data as Theme;
  const ink = contrast(t.ink, t.bg) >= 4.5 ? t.ink : readable(t.bg);
  return { ...t, ink, card: contrast(ink, t.card) >= 4.5 ? t.card : t.bg };
};
