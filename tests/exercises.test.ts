/** HTML und Schrittüberschriften der Übungen sowie die Zusammenfassungen (src/features/exercises, src/features/summary). */
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { findDeckTopic, loadArchiveExercises, loadExercises, loadFlashcards, loadSummary, manifest } from '../src/content/load';
import { LANGS, type Exercise } from '../src/content/types';
import { archivedTiles } from '../src/domain/catalog';
import { cardTopicId } from '../src/domain/flashcards';
import { DIFFICULTIES } from '../src/features/exercises/difficulty';
import {
  descriptionPreview,
  escapeLoneLessThan,
  exerciseListHtml,
  exerciseStepsHtml,
  exerciseTextHtml,
  isPlainText,
} from '../src/features/exercises/html';
import { parseExerciseStep } from '../src/features/exercises/steps';
import { topicSummaryHtml } from '../src/features/summary/html';

const allExercises: Exercise[] = LANGS.flatMap((lang) => [
  ...manifest.courses.flatMap((c) => c.topics).flatMap((t) => loadExercises(lang, t.id)?.exercises ?? []),
  ...archivedTiles('exercises', lang).flatMap((t) => loadArchiveExercises(lang, t.id)?.exercises ?? []),
]);

/** Ohne Stile; dort steht `>` in Selektoren. */
const body = (html: string) => html.replace(/<style>[\s\S]*?<\/style>/g, '');

test('Schrittüberschrift aus <b>…</b> oder „Schritt N: …“, ohne die Nummer', () => {
  assert.deepEqual(parseExerciseStep('<b>Worum es geht</b>\nText'), { title: 'Worum es geht', content: 'Text' });
  assert.deepEqual(parseExerciseStep('<b>a) Lösen</b>$$x$$'), { title: 'a) Lösen', content: '$$x$$' });
  assert.deepEqual(parseExerciseStep('Schritt 2: Umformen\nText'), { title: 'Umformen', content: 'Text' });
  assert.deepEqual(parseExerciseStep('<b>Step 3: Solve</b>\nText'), { title: 'Solve', content: 'Text' });
  assert.deepEqual(parseExerciseStep('<b>Schritt 4</b>\nText'), { title: undefined, content: 'Text' });
  assert.deepEqual(parseExerciseStep('Schritt 1: ohne Umbruch'), { title: undefined, content: 'Schritt 1: ohne Umbruch' });
  assert.deepEqual(parseExerciseStep('Nur Text'), { title: undefined, content: 'Nur Text' });
});

test('Kleinerzeichen in Formeln bleiben erhalten, Auszeichnung auch', () => {
  assert.equal(escapeLoneLessThan('\\(\\sum_{j<k} a\\) <b>x</b><br>'), '\\(\\sum_{j&lt;k} a\\) <b>x</b><br>');
  assert.equal(escapeLoneLessThan("$a<b$, <td style='x'>1</td>"), "$a&lt;b$, <td style='x'>1</td>");
  assert.equal(escapeLoneLessThan('$x < 0$'), '$x &lt; 0$');
});

test('Satzzeichen bleiben an der Formel davor, abgesetzte Formeln unverändert', () => {
  assert.match(exerciseTextHtml('mit \\(x\\), dann', 17), /<span class="nowrap">\\\(x\\\),<\/span> dann/);
  assert.match(exerciseTextHtml('also$$x$$.', 17), /also\$\$x\$\$\./);
});

test('Vorschau langer Aufgaben schneidet nie in Formeln oder Elementen', () => {
  assert.equal(descriptionPreview('kurz\n\nText'), 'kurz\nText');
  const long = `${'a'.repeat(700)}\nRest`;
  assert.equal(descriptionPreview(long), 'a'.repeat(700));
  const formula = `$$${'a'.repeat(700)}\nb$$\nRest`;
  assert.equal(descriptionPreview(formula), `$$${'a'.repeat(700)}\nb$$`);
  for (const e of allExercises) {
    const preview = descriptionPreview(e.description);
    assert.equal(preview.split('$').length % 2, 1, e.title);
    assert.equal(preview.split('\\(').length, preview.split('\\)').length, e.title);
  }
});

test('Jede Aufgabe ergibt geschlossenes HTML ohne verschluckte Zeichen', () => {
  assert.ok(allExercises.length > 5000);
  for (const e of allExercises) {
    const html = body(exerciseListHtml([e], 'de') + exerciseTextHtml(e.description, 17) + exerciseStepsHtml(e.solutionSteps, 'de'));
    for (const tag of ['b', 'div', 'span', 'table', 'td']) {
      const open = html.match(new RegExp(`<${tag}[\\s>]`, 'g'))?.length ?? 0;
      assert.equal(open, html.split(`</${tag}>`).length - 1, `${e.topic}: ${e.title} <${tag}>`);
    }
  }
});

test('Listenkarte: Kennzeichen, Nummer, Beschriftung und Aktion', () => {
  const exercise: Exercise = { id: 7, topic: 't', title: 'Titel mit $n$', description: 'd', difficulty: 'hard', points: 5, solutionSteps: [] };
  const plain = body(exerciseListHtml([exercise], 'de'));
  assert.match(plain, /data-action="open:7"/);
  assert.match(plain, /aria-label="1\. Titel mit n, Schwer, 5 Punkte"/);
  assert.doesNotMatch(plain, /Klausurtypisch|Lösungsvideo/);
  const marked = { ...exercise, examTypical: true, video: { id: 'v', title: 'v', url: 'u' } };
  assert.match(body(exerciseListHtml([marked], 'de')), /Klausurtypisch.*Lösungsvideo/);
  assert.match(body(exerciseListHtml([marked], 'en')), /Typical exam task.*Video solution.*5 points/);
});

test('Lösungsschritte: nur aufgedeckte, gelber Rahmen erst beim letzten der ganzen Lösung', () => {
  const steps = ['<b>A</b>\na', 'b', '<b>Merke</b>\nc'];
  assert.equal(exerciseStepsHtml(steps, 'de', 0), '');
  const two = body(exerciseStepsHtml(steps, 'de', 2));
  assert.doesNotMatch(two, /xe-last|Merke/);
  assert.match(two, />Schritt 2</);
  assert.match(body(exerciseStepsHtml(steps, 'de', 3)), /xe-card xe-last xe-new.*Merke/);
});

test('Jedes Thema hat in beiden Sprachen Aufgaben in allen Stufen', () => {
  for (const lang of LANGS) {
    for (const topic of manifest.courses.flatMap((c) => c.topics)) {
      const exercises = loadExercises(lang, topic.id)?.exercises ?? [];
      for (const d of DIFFICULTIES) assert.ok(exercises.some((e) => e.difficulty === d), `${lang} ${topic.id} ${d}`);
      assert.equal(new Set(exercises.map((e) => e.id)).size, exercises.length, `${lang} ${topic.id}: doppelte ID`);
    }
    for (const tile of archivedTiles('exercises', lang)) assert.ok(findDeckTopic(tile.id), tile.id);
  }
  assert.ok(isPlainText('Vier Schritte vor Gericht') && !isPlainText('$n$'));
});

test('Zusammenfassungen: Nummern als Feld, keine Formel als Tag gelesen', () => {
  assert.match(topicSummaryHtml('<h2>1. Worum es geht</h2>', 'de', 'dark'), /<h2><span class="num">1<\/span><span>Worum es geht<\/span><\/h2>/);
  for (const lang of LANGS) {
    for (const topic of manifest.courses.flatMap((c) => c.topics)) {
      const summary = loadSummary(lang, topic.id);
      assert.ok(summary?.html, `${lang} ${topic.id}`);
      assert.doesNotMatch(body(topicSummaryHtml(summary.html, lang, 'light')), /<[jk]\b|<i\}/, `${lang} ${topic.id}`);
    }
  }
});

test('Jeder Karteikartenstapel gehört zu einem Thema, auch zu abgelösten Kacheln', () => {
  assert.equal(cardTopicId('1.9-02'), '1.9');
  assert.equal(cardTopicId('ana-fourier-02'), 'ana-fourier');
  for (const lang of LANGS) {
    const { decks } = loadFlashcards(lang);
    assert.equal(decks.length, 48);
    for (const deck of decks) {
      assert.ok(findDeckTopic(deck.topicId), deck.topicId);
      for (const card of deck.cards) assert.equal(cardTopicId(card.id), deck.topicId);
    }
  }
});
