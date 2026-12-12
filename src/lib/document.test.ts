import { describe, expect, it } from "vitest";
import {
  formatISODate,
  newDoc,
  readingMinutes,
  sentenceCount,
  wordCount,
} from "./document";

describe("formatISODate", () => {
  it("zero-pads month and day", () => {
    expect(formatISODate(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

describe("wordCount", () => {
  it("counts whitespace-separated runs", () => {
    expect(wordCount("hello  world\n\nthird line")).toBe(4);
  });

  it("returns 0 for empty/whitespace-only input", () => {
    expect(wordCount("")).toBe(0);
    expect(wordCount("   \n\t  ")).toBe(0);
  });
});

describe("sentenceCount", () => {
  it("counts runs of . ! ? followed by whitespace or end", () => {
    expect(sentenceCount("Hello world. How are you? Fine!")).toBe(3);
  });

  it("treats unterminated text as one sentence", () => {
    expect(sentenceCount("no terminator here")).toBe(1);
  });

  it("collapses repeated terminators and ignores blank input", () => {
    expect(sentenceCount("Wait... what?!  Yes.")).toBe(3);
    expect(sentenceCount("")).toBe(0);
    expect(sentenceCount("   \n\t  ")).toBe(0);
  });

  it("does not split inside tokens like 3.14 or a.b", () => {
    expect(sentenceCount("Pi is 3.14 and a.b is fine.")).toBe(1);
  });
});

describe("readingMinutes", () => {
  it("returns 0 for 0 words", () => {
    expect(readingMinutes(0)).toBe(0);
  });

  it("rounds up to at least 1 minute for any non-zero count", () => {
    expect(readingMinutes(1)).toBe(1);
    expect(readingMinutes(225)).toBe(1);
    expect(readingMinutes(226)).toBe(2);
  });
});

describe("newDoc", () => {
  it("starts with empty fields and an ISO date", () => {
    const d = newDoc(new Date(2026, 3, 27));
    expect(d.title).toBe("");
    expect(d.excerpt).toBe("");
    expect(d.body).toBe("");
    expect(d.date).toBe("2026-04-27");
  });
});
