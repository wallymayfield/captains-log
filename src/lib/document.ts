export type Doc = {
  title: string;
  date: string;
  excerpt: string;
  body: string;
};

export function formatISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function newDoc(date: Date = new Date()): Doc {
  return {
    title: "",
    date: formatISODate(date),
    excerpt: "",
    body: "",
  };
}

const WORD_RE = /\S+/g;

export function wordCount(text: string): number {
  return (text.match(WORD_RE) ?? []).length;
}

// A sentence ends at . ! or ? runs followed by whitespace or end of text, or
// at a line break. Empty fragments are not counted.
const SENTENCE_BREAK_RE = /[.!?]+(?=\s|$)|\n+/;

export function sentenceCount(text: string): number {
  return text.split(SENTENCE_BREAK_RE).filter((s) => /\S/.test(s)).length;
}

// 225 wpm baseline; 0 words → 0 minutes.
export function readingMinutes(words: number): number {
  return words === 0 ? 0 : Math.max(1, Math.ceil(words / 225));
}

export function docsEqual(a: Doc, b: Doc): boolean {
  return (
    a.title === b.title &&
    a.date === b.date &&
    a.excerpt === b.excerpt &&
    a.body === b.body
  );
}

export function basename(p: string): string {
  const parts = p.split(/[\\/]/);
  return parts[parts.length - 1] ?? p;
}
