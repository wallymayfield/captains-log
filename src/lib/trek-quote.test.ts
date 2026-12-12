import { describe, expect, it } from "vitest";
import { formatQuoteMarkdown, parseQuotes, pickRandom } from "./trek-quote";

describe("parseQuotes", () => {
  it("reads a bare array of quote objects", () => {
    expect(
      parseQuotes([{ quote: " Make it so. ", character: "Picard" }]),
    ).toEqual([{ text: "Make it so.", speaker: "Picard" }]);
  });

  it("reads a wrapped quotes array with nested characters", () => {
    expect(
      parseQuotes({
        quotes: [{ quote: "Live long.", characters: [{ name: "Spock" }] }],
      }),
    ).toEqual([{ text: "Live long.", speaker: "Spock" }]);
  });

  it("drops entries without text and keeps a null speaker", () => {
    expect(
      parseQuotes([{ quote: "" }, { nothing: true }, { quote: "Engage." }]),
    ).toEqual([{ text: "Engage.", speaker: null }]);
  });

  it("returns an empty list for unexpected shapes", () => {
    expect(parseQuotes(null)).toEqual([]);
    expect(parseQuotes("nope")).toEqual([]);
  });
});

describe("pickRandom", () => {
  it("uses the random source to pick an item", () => {
    expect(pickRandom(["a", "b", "c"], () => 0.99)).toBe("c");
    expect(pickRandom(["a", "b", "c"], () => 0)).toBe("a");
  });

  it("throws on an empty list", () => {
    expect(() => pickRandom([])).toThrow();
  });
});

describe("formatQuoteMarkdown", () => {
  const q = { text: "Make it so.", speaker: "Picard" };

  it("formats a blockquote with an attribution line", () => {
    expect(formatQuoteMarkdown(q, "")).toBe("> Make it so.\n>\n> — Picard\n");
  });

  it("separates from preceding text with a blank line", () => {
    expect(formatQuoteMarkdown(q, "Intro")).toBe(
      "\n\n> Make it so.\n>\n> — Picard\n",
    );
  });

  it("needs only one newline after a line break, none after a blank line", () => {
    expect(formatQuoteMarkdown({ text: "x", speaker: null }, "a\n")).toBe(
      "\n> x\n",
    );
    expect(formatQuoteMarkdown({ text: "x", speaker: null }, "a\n\n")).toBe(
      "> x\n",
    );
  });
});
