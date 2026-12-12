import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clampReadingWpm,
  loadSettings,
  READING_WPM_DEFAULT,
  READING_WPM_MAX,
  READING_WPM_MIN,
} from "./settings";

const KEY = "captains-log:settings";

function stubStorage(raw: string | null) {
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => (k === KEY ? raw : null),
    setItem: () => undefined,
  });
}

describe("clampReadingWpm", () => {
  it("keeps values inside the allowed range", () => {
    expect(clampReadingWpm(300)).toBe(300);
    expect(clampReadingWpm(1)).toBe(READING_WPM_MIN);
    expect(clampReadingWpm(10_000)).toBe(READING_WPM_MAX);
  });

  it("rounds to whole words per minute", () => {
    expect(clampReadingWpm(243.6)).toBe(244);
  });

  it("falls back to the default for non-finite input", () => {
    expect(clampReadingWpm(Number.NaN)).toBe(READING_WPM_DEFAULT);
    expect(clampReadingWpm(Number.POSITIVE_INFINITY)).toBe(
      READING_WPM_DEFAULT,
    );
  });
});

describe("loadSettings reading speed", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("defaults to 225 wpm when nothing is stored", () => {
    stubStorage(null);
    expect(loadSettings().readingWpm).toBe(225);
  });

  it("defaults to 225 wpm when the stored value predates the setting", () => {
    stubStorage(JSON.stringify({ soundsEnabled: false, volume: 0.2 }));
    const s = loadSettings();
    expect(s.readingWpm).toBe(225);
    expect(s.soundsEnabled).toBe(false);
    expect(s.volume).toBe(0.2);
  });

  it("restores a stored wpm value", () => {
    stubStorage(JSON.stringify({ readingWpm: 300 }));
    expect(loadSettings().readingWpm).toBe(300);
  });

  it("clamps an out-of-range stored wpm value", () => {
    stubStorage(JSON.stringify({ readingWpm: 5 }));
    expect(loadSettings().readingWpm).toBe(READING_WPM_MIN);
  });
});
