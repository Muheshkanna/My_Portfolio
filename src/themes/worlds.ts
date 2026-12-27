import { lazy, type ComponentType } from "react";
import type { Role } from "@/content";
/* One entry per theme world. Each loads only when selected. */
export const worlds: Record<string, Record<Role, ComponentType>> = {
  countryside: { ml: lazy(() => import("./anime/countryside/ML")), sde: lazy(() => import("./anime/countryside/Dev")) },
  mecha: { ml: lazy(() => import("./anime/mecha/ML")), sde: lazy(() => import("./anime/mecha/Dev")) },
  "dark fantasy": { ml: lazy(() => import("./anime/fantasy/ML")), sde: lazy(() => import("./anime/fantasy/Dev")) },
  gaming: { ml: lazy(() => import("./gaming/ML")), sde: lazy(() => import("./gaming/Dev")) },
  football: { ml: lazy(() => import("./football/ML")), sde: lazy(() => import("./football/Dev")) },
  aerospace: { ml: lazy(() => import("./aerospace/ML")), sde: lazy(() => import("./aerospace/Dev")) },
  healthcare: { ml: lazy(() => import("./healthcare/ML")), sde: lazy(() => import("./healthcare/Dev")) },
  cybersecurity: { ml: lazy(() => import("./cyber/ML")), sde: lazy(() => import("./cyber/Dev")) },
  futuristic: { ml: lazy(() => import("./future/ML")), sde: lazy(() => import("./future/Dev")) },
  cinematic: { ml: lazy(() => import("./cinematic/ML")), sde: lazy(() => import("./cinematic/Dev")) },
  minimalistic: { ml: lazy(() => import("./minimal/ML")), sde: lazy(() => import("./minimal/Dev")) },
  professional: { ml: lazy(() => import("./professional/ML")), sde: lazy(() => import("./professional/Dev")) },
  creative: { ml: lazy(() => import("./creative/ML")), sde: lazy(() => import("./creative/Dev")) },
  shonen: { ml: lazy(() => import("./anime/shonen/ML")), sde: lazy(() => import("./anime/shonen/Dev")) },
  anime: { ml: lazy(() => import("./anime/samurai/ML")), sde: lazy(() => import("./anime/samurai/Dev")) },
};
export const animeGenres: [string, RegExp][] = [
  ["shonen", /sh[oō]u?nen|anime.*(action|battle)|(action|battle).*anime/i], ["countryside", /ghibli|countryside|cozy|slice of life/i],
  ["mecha", /mecha|robot|gundam/i], ["dark fantasy", /dark fantasy|grimoire|guild/i],
];
