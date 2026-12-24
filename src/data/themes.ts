export type ThemeId = "daylight" | "nebula" | "sunset" | "matrix" | "aurum";

export type Theme = {
  id: ThemeId;
  name: string;
  vibe: string;
  unlockXp: number;
  swatch: [string, string, string, string];
};

export const THEMES: Theme[] = [
  { id: "daylight", name: "Rose Ivory", vibe: "Warm ivory, plum and copper", unlockXp: 0, swatch: ["#fbf7f4", "#7b2d5e", "#a95640", "#24121f"] },
  { id: "nebula", name: "Plum Night", vibe: "Rose and peach after dark", unlockXp: 0, swatch: ["#100a13", "#eda6c8", "#f2bd8d", "#f8eef4"] },
  { id: "sunset", name: "Sunset", vibe: "Warm Punjab evenings", unlockXp: 100, swatch: ["#0d0705", "#ff8a4c", "#ffcf7a", "#fff1e6"] },
  { id: "matrix", name: "Terminal", vibe: "Green phosphor hacker", unlockXp: 250, swatch: ["#030a06", "#5fe39a", "#b6f25a", "#d7ffe1"] },
  { id: "aurum", name: "Aurum", vibe: "Gold, like a jeweller's vault", unlockXp: 500, swatch: ["#090704", "#e0bf74", "#fff0c8", "#fbf6e9"] },
];

export const themeById = Object.fromEntries(THEMES.map((t) => [t.id, t])) as Record<ThemeId, Theme>;
