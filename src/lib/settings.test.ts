import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  loadSettings,
  READING_WPM_DEFAULT,
  READING_WPM_MAX,
  READING_WPM_MIN,
} from "./settings";

describe("loadSettings reading speed", () => {
  let store: Record<string, string>;

  beforeEach(() => {
    store = {};
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => (k in store ? store[k] : null),
      setItem: (k: string, v: string) => {
        store[k] = v;
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("defaults to 225 wpm when nothing is stored", () => {
    expect(loadSettings().readingWpm).toBe(READING_WPM_DEFAULT);
    expect(READING_WPM_DEFAULT).toBe(225);
  });

  it("keeps a stored value within range", () => {
    store["captains-log:settings"] = JSON.stringify({ readingWpm: 300 });
    expect(loadSettings().readingWpm).toBe(300);
  });

  it("clamps out-of-range values", () => {
    store["captains-log:settings"] = JSON.stringify({ readingWpm: 5 });
    expect(loadSettings().readingWpm).toBe(READING_WPM_MIN);
    store["captains-log:settings"] = JSON.stringify({ readingWpm: 99999 });
    expect(loadSettings().readingWpm).toBe(READING_WPM_MAX);
  });

  it("falls back to default for non-numeric values", () => {
    store["captains-log:settings"] = JSON.stringify({ readingWpm: "fast" });
    expect(loadSettings().readingWpm).toBe(READING_WPM_DEFAULT);
  });
});
