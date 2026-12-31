/** Überschrift und Text eines Lösungsschritts (ExerciseStep in Views/ExerciseDetailView.swift). */
export interface ExerciseStep {
  title?: string;
  content: string;
}

/** In den Dateien steht die Überschrift als „<b>…</b>“ oder „Schritt 2: …“ in der ersten Zeile. */
export function parseExerciseStep(text: string): ExerciseStep {
  let title: string | undefined;
  let content = text;
  const boldEnd = text.startsWith('<b>') ? text.indexOf('</b>') : -1;
  const lineEnd = /^(Schritt|Step) \d+: /.test(text) ? text.indexOf('\n') : -1;
  if (boldEnd >= 0) {
    title = text.slice(3, boldEnd);
    content = text.slice(boldEnd + 4);
  } else if (lineEnd >= 0) {
    title = text.slice(0, lineEnd);
    content = text.slice(lineEnd);
  }
  // Die Nummer steht schon im Kreis davor.
  title = title?.replace(/^(Schritt|Step) \d+(: |$)/, '');
  return { title: title || undefined, content: content.trim() };
}
