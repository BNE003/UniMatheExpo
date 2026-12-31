/**
 * „Neu in UniMathe 2.0“ ohne UI (WhatsNewStore.swift, WhatsNewView.swift): wann der Screen erscheint, welche
 * Seiten er hat und was darauf steht.
 *
 * Auf Android ist alles kostenlos. Die Abschlussseite lässt deshalb die Zeile „Premium bleibt Premium“ weg und
 * nennt das Archiv ohne Einschränkung.
 */
import type { Lang } from '@/content/types';

/** Für die nächste große Neuerung erhöhen, dann erscheint der Screen wieder einmal. */
export const EDITION = '2.0';

/** Einmal je Ausgabe und nur für alle, die das Onboarding schon hinter sich haben. */
export const isPending = (seenEdition: string | null, onboardingComplete: boolean) => onboardingComplete && seenEdition !== EDITION;

export type WhatsNewPage = 'intro' | 'ball' | 'topics' | 'exercises' | 'videos' | 'keep';

/** Die neuen Aufgaben gibt es bisher nur auf Deutsch. */
export const whatsNewPages = (lang: Lang): WhatsNewPage[] =>
  lang === 'en' ? ['intro', 'ball', 'topics', 'videos', 'keep'] : ['intro', 'ball', 'topics', 'exercises', 'videos', 'keep'];

/** Stand der Kugel: liegt noch keine, rollt sie, oder liegt sie im tiefsten bzw. einem anderen Tal? */
export type BallState = 'idle' | 'rolling' | 'deepest' | 'other';

export interface PageText {
  line1: string;
  line2: string;
  copy: string;
  /** Schriftgröße der Überschrift */
  size: number;
}

export function pageText(page: WhatsNewPage, lang: Lang, ball: BallState, topicCount: number): PageText {
  const t = (de: string, en: string) => (lang === 'en' ? en : de);
  switch (page) {
    case 'intro':
      return {
        line1: 'UniMathe 2.0',
        line2: t('Mathe in Bewegung.', 'Math in motion.'),
        copy: t(
          'UniMathe ist viel besser geworden. Dreh das Gebirge mit dem Finger und schau dich um.',
          'UniMathe has become a lot better. Spin the mountains with your finger and take a look around.',
        ),
        size: 38,
      };
    case 'ball':
      return { ...ballText(ball, t), size: 34 };
    case 'topics':
      return {
        line1: t(`${topicCount} Themen`, `${topicCount} topics,`),
        line2: t('statt bisher 48.', 'up from 48.'),
        copy: t(
          'Große Kapitel sind jetzt in kleine Themen aufgeteilt, neue Inhalte sind dazugekommen. Dreh die Kugel!',
          'Big chapters are now split into small topics, so you find what you need faster. Spin the globe!',
        ),
        size: 34,
      };
    case 'exercises':
      return {
        line1: 'Über 3.200',
        line2: 'bessere Aufgaben.',
        copy: 'Vorher waren es 1.360. Viele sind klausurtypisch, und jeder Lösungsweg ist in Worten erklärt. Wisch durch den Stapel!',
        size: 34,
      };
    case 'videos':
      return {
        line1: t('Klausuraufgaben,', 'Explainer videos,'),
        line2: t('im Video erklärt.', 'now in English.'),
        copy: t(
          '16 Klausuraufgaben rechnen wir dir im Video Schritt für Schritt vor. Dazu kommen über 90 Erklärvideos in den Lektionen.',
          'More than 90 explainer videos in the lessons show you the idea behind the formulas.',
        ),
        size: 34,
      };
    case 'keep':
      return {
        line1: t('Viel Neues.', 'Lots of new things.'),
        line2: t('Und alles bleibt deins.', "And it's all still yours."),
        copy: t(
          'Danke, dass du schon so lange mit UniMathe lernst. Was du dir erarbeitet hast, nimmst du einfach mit.',
          "Thank you for learning with UniMathe. Everything you've worked for comes with you.",
        ),
        size: 32,
      };
  }
}

function ballText(ball: BallState, t: (de: string, en: string) => string): Omit<PageText, 'size'> {
  switch (ball) {
    case 'deepest':
      return {
        line1: t('Gefunden:', 'You found'),
        line2: t('das tiefste Tal!', 'the deepest valley!'),
        copy: t(
          'Die Kugel folgt immer dem steilsten Weg bergab, also dem negativen Gradienten. Über 500 neue Grafiken warten in den Lektionen.',
          'The ball always takes the steepest way down, which is the negative gradient. The lessons are full of graphics to play with.',
        ),
      };
    case 'other':
      return {
        line1: t('Ein Tal, aber', 'A valley, but'),
        line2: t('nicht das tiefste.', 'not the deepest.'),
        copy: t(
          'Der Startpunkt entscheidet, wo die Kugel landet. Dreh das Gebirge und versuch eine andere Stelle.',
          'The starting point decides where the ball ends up. Spin the mountains and try another spot.',
        ),
      };
    default:
      return {
        line1: t('Triff das', 'Find the'),
        line2: t('tiefste Tal.', 'deepest valley.'),
        copy:
          ball === 'rolling'
            ? t('Sie rollt …', 'Rolling …')
            : t('Tipp ins Gebirge und lass eine Kugel los. Wo landet sie?', 'Tap the mountains to drop a ball. Where will it end up?'),
      };
  }
}

export interface KeepRow {
  icon: string;
  title: string;
  detail: string;
}

/** Was beim Umstieg erhalten bleibt. Das Archiv gibt es nur, wo Inhalte schon ersetzt sind (derzeit im Deutschen). */
export function keepRows(lang: Lang, hasArchive: boolean): KeepRow[] {
  const t = (de: string, en: string) => (lang === 'en' ? en : de);
  const rows: KeepRow[] = [
    {
      icon: 'chart.line.uptrend.xyaxis',
      title: t('Dein Lernfortschritt ist gesichert', 'Your progress is safe'),
      detail: hasArchive
        ? t('Viele Lektionen sind neu. Was du schon kennst, ist dort markiert.', 'Many lessons are new. What you already know is marked there.')
        : t('Unveränderte Lektionen setzt du da fort, wo du aufgehört hast.', 'In unchanged lessons, pick up right where you left off.'),
    },
  ];
  if (hasArchive) {
    rows.push({
      icon: 'archivebox.fill',
      title: t('Das Alte liegt im Archiv', 'The classics are in the archive'),
      detail: t(
        'Alle bisherigen Lektionen und Übungen findest du in den Einstellungen unter „Archiv“.',
        'Find all previous lessons and exercises in Settings under “Archive”.',
      ),
    });
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Videokarussell

export interface Clip {
  title: string;
  url: string;
  isSolution: boolean;
}

const VIDEO_HOST = 'https://pub-bb840c0bd1a04013b558a1514edbc417.r2.dev/videos';
const clip = (title: string, path: string, isSolution = false): Clip => ({ title, url: `${VIDEO_HOST}/${path}.jpg`, isSolution });

/** Deutsch: Lösungsvideos zu Klausuraufgaben. Die gibt es noch nicht auf Englisch, dort laufen Lektionsvideos. */
export const CLIPS: Record<Lang, readonly Clip[]> = {
  de: [
    clip('Extremwerte mit e-Funktion', 'aufgaben/aufgabe-extremwerte', true),
    clip('Am nächsten, am weitesten', 'aufgaben/aufgabe-lagrange', true),
    clip('S und D Schritt für Schritt', 'aufgaben/aufgabe-diagonalisierung', true),
    clip('Kurvendiskussion mit Logarithmus', 'aufgaben/aufgabe-kurvendiskussion', true),
    clip('Schnitt und Summe zweier Unterräume', 'aufgaben/aufgabe-schnitt-summe', true),
    clip('Rekursive Folge und ihr Grenzwert', 'aufgaben/aufgabe-rekursive-folge', true),
    clip('Erst zeichnen, dann tauschen', 'aufgaben/aufgabe-integral-tauschen', true),
  ],
  en: [
    clip('Directions that remain', 'eigenwerte/inapp-ew-v0-intro-en'),
    clip('Straight on a small scale', 'differentialrechnung/inapp-dr-v0-intro-en'),
    clip('Eight corners', 'mengen/inapp-mg-v2-wuerfel-en'),
    clip('One plane, two descriptions', 'vektorraeume/inapp-vr-v2-ebene-en'),
    clip('Numbers that rotate', 'komplexe-zahlen/inapp-kz-v0-intro-en'),
  ],
};

/** Abstand einer Karte zur Mitte auf dem kürzeren Weg um den Ring. */
export function ringOffset(index: number, current: number, count: number): number {
  const offset = (index - current + count) % count;
  return offset > Math.floor(count / 2) ? offset - count : offset;
}
