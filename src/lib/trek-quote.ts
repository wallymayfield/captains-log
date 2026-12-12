// Fetches a random Star Trek quote from a public quotes API and formats
// it as a markdown blockquote for insertion into the editor.

// Public Star Trek quotes endpoint. The response is parsed tolerantly
// (see parseQuotes) so that minor schema differences do not break it.
export const TREK_QUOTE_API_URL =
  "https://stapi.co/api/v2/rest/quote/search?pageSize=100";

export type TrekQuote = {
  text: string;
  speaker: string | null;
};

type UnknownRecord = Record<string, unknown>;

function isRecord(v: unknown): v is UnknownRecord {
  return typeof v === "object" && v !== null;
}

function speakerOf(item: UnknownRecord): string | null {
  if (typeof item.character === "string" && item.character.trim()) {
    return item.character.trim();
  }
  if (typeof item.author === "string" && item.author.trim()) {
    return item.author.trim();
  }
  if (Array.isArray(item.characters)) {
    const first = item.characters.find(isRecord);
    if (first && typeof first.name === "string" && first.name.trim()) {
      return first.name.trim();
    }
  }
  return null;
}

/** Extracts quotes from an API response body. Accepts either a bare
 *  array or an object with a `quotes` array. */
export function parseQuotes(body: unknown): TrekQuote[] {
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.quotes)
      ? body.quotes
      : [];
  const out: TrekQuote[] = [];
  for (const item of list) {
    if (!isRecord(item) || typeof item.quote !== "string") continue;
    const text = item.quote.trim();
    if (!text) continue;
    out.push({ text, speaker: speakerOf(item) });
  }
  return out;
}

export function pickRandom<T>(items: readonly T[], rand = Math.random): T {
  if (items.length === 0) throw new Error("No quotes to choose from.");
  const index = Math.min(Math.floor(rand() * items.length), items.length - 1);
  return items[index] as T;
}

export async function fetchRandomTrekQuote(): Promise<TrekQuote> {
  const res = await window.fetch(TREK_QUOTE_API_URL, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Quote service responded ${res.status}.`);
  }
  const quotes = parseQuotes(await res.json());
  if (quotes.length === 0) {
    throw new Error("Quote service returned no quotes.");
  }
  return pickRandom(quotes);
}

/** Formats a quote as a markdown blockquote, padded with newlines so it
 *  starts and ends on its own paragraph. */
export function formatQuoteMarkdown(quote: TrekQuote, before: string): string {
  const lines = quote.text.split(/\r?\n/).map((l) => `> ${l}`);
  if (quote.speaker) lines.push(`>`, `> — ${quote.speaker}`);
  const block = lines.join("\n") + "\n";
  // Ensure a blank line separates the quote from preceding text.
  let lead = "";
  if (before.length > 0 && !before.endsWith("\n\n")) {
    lead = before.endsWith("\n") ? "\n" : "\n\n";
  }
  return lead + block;
}
