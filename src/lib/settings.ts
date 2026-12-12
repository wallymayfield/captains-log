export type Settings = {
  soundsEnabled: boolean;
  volume: number; // 0..1
  readingWpm: number; // words per minute, used by the READ estimate
};

export const READING_WPM_MIN = 100;
export const READING_WPM_MAX = 500;
export const READING_WPM_DEFAULT = 225;

const DEFAULTS: Settings = {
  soundsEnabled: true,
  volume: 0.5,
  readingWpm: READING_WPM_DEFAULT,
};
const KEY = "captains-log:settings";

export function clampReadingWpm(v: number): number {
  if (!Number.isFinite(v)) return READING_WPM_DEFAULT;
  return Math.round(Math.max(READING_WPM_MIN, Math.min(READING_WPM_MAX, v)));
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULTS;
    const p = parsed as Record<string, unknown>;
    return {
      soundsEnabled: p["soundsEnabled"] === false ? false : true,
      volume:
        typeof p["volume"] === "number"
          ? Math.max(0, Math.min(1, p["volume"]))
          : DEFAULTS.volume,
      readingWpm:
        typeof p["readingWpm"] === "number"
          ? clampReadingWpm(p["readingWpm"])
          : DEFAULTS.readingWpm,
    };
  } catch {
    return DEFAULTS;
  }
}

export function saveSettings(s: Settings): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* localStorage unavailable; settings won't persist this session */
  }
}
