/**
 * Sucht Kacheln nach Titel, Stichwörtern und Inhalt, portiert aus Models/TopicSearch.swift. Ohne Katalog und Oberfläche.
 *
 * Es zählt die erste Stufe, die etwas findet: Titel und Stichwörter (exact), dann Begriffe aus der Lektion (content),
 * dann ähnliche Schreibweisen (similar), zuletzt Kacheln, die wenigstens die Hälfte der Wörter treffen (partial).
 */

export type SearchStage = 'exact' | 'content' | 'similar' | 'partial';
export const SEARCH_STAGES: readonly SearchStage[] = ['exact', 'content', 'similar', 'partial'];

/** Suchbarer Eintrag; alle Texte sind schon normalisiert. Mit `searchEntry` erzeugen. */
export interface SearchEntry {
  id: string;
  title: string;
  keywords: string;
  group: string;
  /** Kapitel und hervorgehobene Begriffe der Lektion. */
  content: string;
}

export interface SearchHit {
  id: string;
  score: number;
}

export function searchEntry(raw: {
  id: string;
  title: string;
  keywords: readonly string[];
  group: string;
  content: readonly string[];
}): SearchEntry {
  return {
    id: raw.id,
    title: normalizeSearchText(raw.title),
    keywords: normalizeSearchText(raw.keywords.join(' ')),
    group: normalizeSearchText(raw.group),
    content: normalizeSearchText(raw.content.join(' ')),
  };
}

/** Treffer, die besten zuerst. Bei gleicher Güte bleibt die Reihenfolge der Einträge. */
export function searchTopics(
  query: string,
  entries: readonly SearchEntry[],
  stages: readonly SearchStage[] = SEARCH_STAGES,
): SearchHit[] {
  const words = queryWords(query);
  if (!words.length) return [];
  for (const stage of stages) {
    const needed = stage === 'partial' ? Math.max(1, Math.floor((words.length + 1) / 2)) : words.length;
    const hits: SearchHit[] = [];
    for (const entry of entries) {
      const scores = words.map((word) => stageScore(stage, word, entry));
      if (scores.filter((s) => s > 0).length >= needed) hits.push({ id: entry.id, score: scores.reduce((a, b) => a + b, 0) });
    }
    // Array.sort ist stabil.
    if (hits.length) return hits.sort((a, b) => b.score - a.score);
  }
  return [];
}

function stageScore(stage: SearchStage, word: string, entry: SearchEntry): number {
  const exact = Math.max(strict(word, entry.title, 10), strict(word, entry.keywords, 6), strict(word, entry.group, 2));
  if (stage === 'exact') return exact;
  const content = Math.max(exact, strict(word, entry.content, 3));
  // Ähnliches zählt höchstens 4: Wer schon mehr hat, braucht die teure Prüfung nicht.
  if (stage === 'content' || content >= 4) return content;
  if (similar(word, entry.title)) return 4;
  if (content >= 3) return content;
  if (similar(word, entry.keywords)) return 3;
  return content || (similar(word, entry.content) ? 1 : 0);
}

/** Ganzes Wort vor Wortanfang vor Wortteil. Sehr kurze Eingaben zählen nur am Wortanfang. */
function strict(word: string, text: string, weight: number): number {
  if (text.includes(` ${word} `)) return weight + 2;
  if (text.includes(` ${word}`)) return weight + 1;
  return word.length >= 3 && text.includes(word) ? weight : 0;
}

/** Andere Endung („stetige“ und „Stetigkeit“) oder ein bis zwei Tippfehler. */
function similar(word: string, text: string): boolean {
  if (word.length < 4) return false;
  const allowed = word.length >= 8 ? 2 : 1;
  return text.split(' ').some((candidate) => {
    if (candidate.length < 4) return false;
    const common = commonPrefix(word, candidate);
    if (common >= 5 && (common >= word.length - 2 || common === candidate.length)) return true;
    return (
      distance(word, candidate, allowed) <= allowed ||
      (candidate.length > word.length && distance(word, candidate.slice(0, word.length), allowed) <= allowed)
    );
  });
}

function commonPrefix(a: string, b: string): number {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  return n;
}

/** Zahl der Tippfehler: fehlender, zusätzlicher, falscher oder vertauschter Buchstabe. */
function distance(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let older: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  let previousMin = 0;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      let best = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) best = Math.min(best, older[j - 2] + 1);
      row.push(best);
      if (best < rowMin) rowMin = best;
    }
    // Zwei Zeilen über der Grenze (wegen vertauschter Buchstaben): kleiner wird es nicht mehr.
    if (rowMin > limit && previousMin > limit) return limit + 1;
    previousMin = rowMin;
    older = previous;
    previous = row;
  }
  return previous[b.length];
}

/** Kleinbuchstaben ohne Akzente und Satzzeichen, mit Leerzeichen am Rand. „ä“, „ae“ und „a“ sind gleich. */
export function normalizeSearchText(text: string): string {
  const plain = text
    .replaceAll('\u00AD', '')
    .replaceAll('ß', 'ss')
    .normalize('NFD')
    .replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replaceAll('ae', 'a')
    .replaceAll('oe', 'o')
    .replaceAll('ue', 'u');
  return ` ${plain.split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(' ')} `;
}

/** Ohne Füllwörter, damit auch „Wie berechne ich die Inverse?“ etwas findet. */
function queryWords(query: string): string[] {
  const words = normalizeSearchText(query).split(' ').filter(Boolean);
  const useful = words.filter((w) => !FILLERS.has(w));
  return useful.length ? useful : words;
}

const FILLERS = new Set(
  normalizeSearchText(
    `wie was wann warum ist sind ein eine einen einer eines der die das den dem des und oder von vom zu zur zum im in mit für
    bei auf an ich man mir berechne berechnen berechnet bestimmen bestimme rechnen zeigen lösen finden aufgabe aufgaben
    thema übung übungen hilfe brauche erklärung
    how what when why is are a an the of and or to for with on i my calculate compute find solve show exercise exercises help topic`,
  )
    .split(' ')
    .filter(Boolean),
);
