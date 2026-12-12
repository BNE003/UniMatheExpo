# UniMathe für Android (Expo)

Android-Version der iOS-App UniMathe (Paket `app.unimathe.android`). Sie ist kostenlos und bietet weder In-App-Käufe noch Abos.
Planung, Befunde und Meilensteine stehen in [ANDROID_PORT_PLAN.md](ANDROID_PORT_PLAN.md).

## Stand

Meilensteine M0/M1 (Start) und Teile von M2/M3 sind umgesetzt:

- Inhaltsimport aus dem SwiftUI-Projekt mit stabilen Themen-IDs (`tools/import-content.ts`, Bericht in [docs/content-import-report.md](docs/content-import-report.md))
- Design-Tokens und Inter-Schrift wie iOS (`src/theme`); neues Design der iOS-App mit Rasterpapier-Kopf, gelben Aktionsknöpfen und blauen Karten (`src/components/home.tsx`, `src/theme/homeStyle.ts`)
- Offline-Formelrenderer mit MathJax 3.2.2 (`assets/math/renderer.html`, siehe [ADR 0001](docs/adr/0001-math-rendering.md))
- Alle 121 erklärenden Grafiken der iOS-App als Animationen (`src/visuals`, Bildunterschriften DE/EN)
- Onboarding beim ersten Öffnen wie in iOS: dreizehn Schritte (Fach, Klausurtermin, Fitness, Hürden, Ziel, Lernzeit, Themen, Plan wird erstellt, Planübersicht, „100 % kostenlos, ohne Werbung“) auf blauem Karoraster (`src/features/onboarding`); statt Kaufseite zeigt der letzte Schritt, dass alles kostenlos ist, und „Plan starten“ startet den Lernplan. In den Einstellungen lässt sich das Onboarding zurücksetzen
- Screens: Kursliste → Themenraster → Themenseite → Lektion (Schritt für Schritt, Kapitelübersicht) und Zusammenfassung
- Probeklausuren (32, DE/EN): Einführung mit Notenschlüssel, Timer, schrittweise Lösungen mit Fettschrift wie in iOS, ohne Kauf (`src/app/exam`, `src/domain/exam.ts`)
- Karteikarten: 739 Karten in 48 Themen-Stapeln (DE/EN), eigener Stapel mit täglicher Abfrage nach Anki-SM-2 wie in iOS (Lernschritte, Unschärfe, Lerntag ab 4 Uhr, Tageslimits, Rückgängig) und freie Runden je Thema (`src/app/flashcards`, `src/domain/flashcards.ts`, `src/storage/flashcards.ts`).
- Lernplan wie in iOS: Vorlagen Mathe 1 / Mathe 2 oder eigene Themenauswahl, Fortschritt und nächstes Thema auf der Startseite; ein Thema gilt nach dem letzten Lektionsschritt als erledigt, Plan auch aus dem Onboarding-Fach (`src/app/plan.tsx`, `src/domain/learningPlan.ts`, `src/storage/learningPlan.ts`)
- Haptisches Feedback an denselben Stellen wie in iOS (Auswahl, Karteikarten aufdecken und bewerten, Runde/Klausur starten, Erfolge, Tab-Wechsel); auf Android über die Haptik-Engine des Geräts, in den Einstellungen abschaltbar (`src/features/haptics`)
- Bewertungsabfrage wie in iOS (`ReviewPrompter.swift`): nur nach Erfolgserlebnissen (2./5./10./20. ganz gesehenes Video, Lektion fertig, gute Karteikarten-Runde, Klausur zur Hälfte gelöst), Lernmomente erst nach 2 Tagen Eingewöhnung, Abstand 0 → 7 → 30 → 90 Tage (`src/domain/reviewPrompt.ts`, `src/features/review`)
- Matrixrechner: Gauß/Gauß-Jordan mit Schritten und LGS-Lösung, Multiplikation, Determinante, unbegrenzt nutzbar (`src/app/(tabs)/tools.tsx`, `src/domain/matrix.ts`)
- Übungen: alle 1.360 Aufgaben pro Sprache nach Schwierigkeit, mit schrittweisen Lösungen (`src/app/exercises`, `src/app/exercise`)
- Noch offen: automatische Antwortprüfung (M4), Lernfortschritt (M5). Die Einstellungen enthalten Sprache, Darstellung, Haptik, Support, Feedback, Bewerten und Rechtliches (ohne Pro-Version).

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
| `npm test` | Unit-Tests (Lektionslogik, Grafik-Konsistenz) |
| `npm run typecheck` / `npm run lint` | TypeScript und ESLint |

## Auf einem Android-Gerät starten

Die App braucht einen **Development Build**, nicht Expo Go, weil WebView, SVG und Schriften nativ eingebunden sind.

- **Lokal:** Android Studio mit SDK installieren, Gerät per USB mit aktiviertem USB-Debugging anschließen, dann `npx expo run:android`.
- **Ohne lokales SDK:** `npx eas-cli@latest build -p android --profile development` (Expo-Konto nötig), die APK auf dem Gerät installieren und anschließend `npx expo start` ausführen.

Zum Prüfen des Durchstichs: Start → „Lineare Algebra“ → „Lineare Abbildungen“ → „Lernen“. Die Lektion hat 35 Schritte (DE) mit 6 Grafiken, zum Beispiel Schritt 3 (Linearitätsprüfung) und Schritt 13 (Scherung).
