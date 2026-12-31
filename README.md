# UniMathe für Android (Expo)

Android-Version der iOS-App UniMathe (Paket `app.unimathe.android`). Sie ist kostenlos und bietet weder In-App-Käufe noch Abos.
Planung, Befunde und Meilensteine stehen in [ANDROID_PORT_PLAN.md](ANDROID_PORT_PLAN.md).

## Stand

Meilensteine M0/M1 (Start) und Teile von M2/M3 sind umgesetzt:

- Inhaltsimport aus dem SwiftUI-Projekt mit stabilen Themen-IDs (`tools/import-content.ts`, Bericht in [docs/content-import-report.md](docs/content-import-report.md))
- Design-Tokens und Inter-Schrift wie iOS (`src/theme`); neues Design der iOS-App mit Rasterpapier-Kopf, gelben Aktionsknöpfen und blauen Karten (`src/components/home.tsx`, `src/theme/homeStyle.ts`)
- Offline-Formelrenderer mit MathJax 3.2.2 (`assets/math/renderer.html`, siehe [ADR 0001](docs/adr/0001-math-rendering.md))
- 680 interaktive Lektionsgrafiken aus UniMathe 2.0 (Regler, Ziehen, Antippen), maschinell aus den SwiftUI-Quellen übersetzt (`src/visuals/lessons`, nicht von Hand ändern): Übersetzer in `tools/swift-visuals`, Anordnung wie SwiftUI in `src/visuals/swift`, Darstellung in `src/visuals/SwiftVisual.tsx`
- Die Grafiken der bisherigen Lektionen als Animationen (`src/visuals/registry.ts`, Bildunterschriften DE/EN)
- Lektionen mit Aufgaben: Kacheln ziehen, Klausurblick, Finde den Fehler (`src/features/lesson/DragTask.tsx`, `taskHtml.ts`); dazu Tabellen, Aufgabenkästen und Platzhalter für kommende Videos
- Übernahme des Lernstands aus Version 1.x (`src/domain/progressMigration.ts`) sowie Archiv der früheren Lektionen und Aufgaben (`src/app/archive`, `archive=1` bei Lektion und Übungen)
- „Neu in UniMathe 2.0“ für Bestandsnutzer (`src/features/whatsNew`)
- Onboarding beim ersten Öffnen wie in iOS: dreizehn Schritte (Fach, Klausurtermin, Fitness, Hürden, Ziel, Lernzeit, Themen, Plan wird erstellt, Planübersicht, „100 % kostenlos, ohne Werbung“) auf blauem Karoraster (`src/features/onboarding`); statt Kaufseite zeigt der letzte Schritt, dass alles kostenlos ist, und „Plan starten“ startet den Lernplan. In den Einstellungen lässt sich das Onboarding zurücksetzen
- Screens: Kursliste → Themenraster → Themenseite → Lektion (Schritt für Schritt, Kapitelübersicht) und Zusammenfassung
- Probeklausuren (32, DE/EN): Einführung mit Notenschlüssel, Timer, schrittweise Lösungen mit Fettschrift wie in iOS, ohne Kauf (`src/app/exam`, `src/domain/exam.ts`)
- Karteikarten: 739 Karten in 48 Themen-Stapeln (DE/EN), eigener Stapel mit täglicher Abfrage nach Anki-SM-2 wie in iOS (Lernschritte, Unschärfe, Lerntag ab 4 Uhr, Tageslimits, Rückgängig) und freie Runden je Thema (`src/app/flashcards`, `src/domain/flashcards.ts`, `src/storage/flashcards.ts`).
- Lernplan wie in iOS: Vorlagen Mathe 1 / Mathe 2 oder eigene Themenauswahl, Fortschritt und nächstes Thema auf der Startseite; ein Thema gilt nach dem letzten Lektionsschritt als erledigt, Plan auch aus dem Onboarding-Fach (`src/app/plan.tsx`, `src/domain/learningPlan.ts`, `src/storage/learningPlan.ts`)
- Haptisches Feedback an denselben Stellen wie in iOS (Auswahl, Karteikarten aufdecken und bewerten, Runde/Klausur starten, Erfolge, Tab-Wechsel); auf Android über die Haptik-Engine des Geräts, in den Einstellungen abschaltbar (`src/features/haptics`)
- Bewertungsanfrage wie in iOS (`Review/ReviewManager.swift`): Lernereignisse (bediente Grafiken und beantwortete Fragen, gelesene Kapitel und Lektionen, Aufgaben, Videos, Klausuren, Karteikarten, regelmäßige Nutzung) merken eine Anfrage vor, gefragt wird erst nach dem Ende eines Lernabschnitts in einem ruhigen Moment. Weil die App auf Android kostenlos ist, etwas früher und öfter als in iOS: ab der zweiten Sitzung und 2 Minuten Lernzeit, dann nach 30 und je weiteren 45 Tagen, höchstens fünfmal im Jahr. Alle Schwellen stehen in `src/config/review.ts` (`src/domain/reviewManager.ts`, `src/domain/reviewState.ts`, `src/features/review`)
- Meme-Bewertungskarte, nur auf Android und einmalig: kommt vor der ersten Google-Anfrage; danach eine Woche Pause, und wer über die Karte in den Store gegangen ist, wird nicht mehr gefragt (`src/config/memeReview.ts`, `src/features/memeReview`)
- Matrixrechner: Gauß/Gauß-Jordan mit Schritten und LGS-Lösung, Multiplikation, Determinante, unbegrenzt nutzbar (`src/app/(tabs)/tools.tsx`, `src/domain/matrix.ts`)
- Übungen: 3.222 Aufgaben (DE) und 1.360 (EN) nach Schwierigkeit, mit schrittweisen Lösungen (`src/app/exercises`, `src/app/exercise`)
- Noch offen: automatische Antwortprüfung (M4). Die Einstellungen enthalten Sprache, Darstellung, Haptik, Support, Feedback, Bewerten und Rechtliches (ohne Pro-Version).

## Einrichtung

Voraussetzung: Node 22.13 oder neuer (`.nvmrc`: 26).

```bash
nvm use
npm install
```

## Skripte

| Befehl | Zweck |
|---|---|
| `npm run import-content` | Inhalte aus dem Swift-Repo übernehmen (Pfad in `tools/content.config.json` oder `--swift-repo`) |
| `npm run import-captions` | Bildunterschriften der Grafiken aus `LessonVectorVisuals.swift` übernehmen; englische Texte für rein deutsche Swift-Grafiken stehen in `tools/visual-captions-en.json` |
| `npm run build-icons` | App-Icon, adaptives Android-Icon (Vorder-/Hintergrund, Monochrom) und Splash aus dem iOS-App-Icon erzeugen |
| `npm run build-math` | `assets/math/renderer.html` neu bauen (nach Änderungen in `tools/math-renderer/`) |
| `npm run preview-math -- 3.3 de` | Formel-Vorschau im Browser erzeugen (`.preview/math-preview.html`, über einen lokalen HTTP-Server öffnen) |
| `npm run preview-visuals -- de` | Alle Grafiken in jeder Phase als SVG-Galerie (`.preview/visuals.html`, über einen lokalen HTTP-Server öffnen) |
| `npm run dump-swift-visuals -- <Ordner>` | Schritt 1 für neue Lektionsgrafiken: Syntaxbäume aus dem Swift-Repo ausgeben (Mac mit Xcode, Ordner außerhalb des Repos) |
| `npm run port-visuals -- <Ordner>` | Schritt 2: `src/visuals/lessons` daraus neu erzeugen; meldet alles, was sich nicht übersetzen ließ |
| `npm run preview-lesson-visuals -- check 1/1` | Alle Lektionsgrafiken anordnen und zufällig bedienen; `html [Namen]` schreibt eine Galerie nach `.preview` (`REFERENCE=<Ordner>` stellt Bilder aus der iOS-App daneben) |
| `npm run build-font-metrics` | Zeichenbreiten und Formelzeichen für die Lektionsgrafiken neu erzeugen (nach Änderungen an `assets/fonts`) |
| `npm test` | Unit-Tests (Lektionslogik, Grafik-Konsistenz) |
| `npm run typecheck` / `npm run lint` | TypeScript und ESLint |

## Auf einem Android-Gerät starten

Die App braucht einen **Development Build**, nicht Expo Go, weil WebView, SVG und Schriften nativ eingebunden sind.

- **Lokal:** Android Studio mit SDK installieren, Gerät per USB mit aktiviertem USB-Debugging anschließen, dann `npx expo run:android`.
- **Ohne lokales SDK:** `npx eas-cli@latest build -p android --profile development` (Expo-Konto nötig), die APK auf dem Gerät installieren und anschließend `npx expo start` ausführen.

Zum Prüfen der Lektion eignet sich „Aussagenlogik“ (Grundlagen der Höheren Mathematik): Schritt 1 Grafik, 2 Tabelle, 4 Körbe, 5 Video, 10 Verständnisfrage, 11 Lücken, 28 Klausurblick, 34 Reihenfolge, 36 Finde den Fehler.
