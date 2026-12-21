# Tic Tac Toe: Sonne vs. Regenbogen – Anleitung

## Was ist das?

**Tic Tac Toe: Sonne vs. Regenbogen** ist ein farbenfrohes Tic-Tac-Toe-Spiel für den Browser mit animierten Wolken, austauschbaren Emojis und interaktivem Tutorial.

## Dateistruktur

| Datei | Zweck |
|-------|-------|
| `index.html` | HTML-Struktur und Seitenelemente |
| `style.css` | Design, Farben, Animationen |
| `script.js` | Spiellogik, KI und Tutorial |
| `anleitung.md` | Diese Anleitung |

## Spielmodi

- **Zwei Spieler gegeneinander (PvP):** Zwei Personen spielen auf einem Gerät abwechselnd.
- **Gegen den Computer (Cpu):** Du spielst gegen einen Computergegner.

## Tutorial

Klicke im Startmenü auf **„📚 Tutorial"**, um eine Schritt-für-Schritt-Anleitung zu den besten Strategien zu erhalten:

1. **Grundregeln** – Wie gewinnt man?
2. **Optimaler erster Zug** – Warum die Mitte so stark ist
3. **Verteidigung** – Wann und wie man blockt
4. **Angriff** – Wie man eigene Reihen zum Gewinnen nutzt
5. **Doppelangriff (Fork)** – Die fortgeschrittene Strategie
6. **Unentschieden erzwingen** – Wie man nie verliert

Jeder Schritt zeigt ein Beispielbrett und eine Erklärung. Nutze die Buttons **„Zurück"** und **„Weiter"** zum Navigieren.

## Wie spielt man?

1. **Datei öffnen:** Öffne `index.html` in einem Webbrowser.
2. **Einstellungen vornehmen:**
   - Wähle den **Spielmodus** (Zwei Spieler oder gegen Computer).
   - Wähle für **Spieler 1** und **Spieler 2** jeweils ein Emoji aus der Auswahl oder gib ein eigenes Emoji ein.
   - Die Emojis müssen unterschiedlich sein.
3. **Spiel starten:** Klicke auf **„Spiel starten"**.
4. **Zug machen:** Klicke auf ein freies Feld im 3×3-Raster, um deinen Zug zu setzen.
5. **Gewinnen:** Wer zuerst drei Symbole in einer Reihe (horizontal, vertikal oder diagonal) hat, gewinnt. Die Gewinnreihe wird gelb hervorgehoben.
6. **Neues Spiel:** Klicke auf **„Neues Spiel"**, um das Brett zurückzusetzen, oder auf **„⚙️ Einstellungen"**, um zu den Einstellungen zurückzukehren.

## Features

- **📚 Interaktives Tutorial** mit 6 Schritten zu optimalen Strategien
- **Animierte Wolken** im Hintergrund für eine sommerliche Atmosphäre.
- **Emojis auswählen:** Wähle aus 16 vorgegebenen Emojis oder gib ein eigenes ein.
- **Einstellungen werden gespeichert** im Browser (localStorage), sodass deine Auswahl beim nächsten Öffnen erhalten bleibt.
- **Computer-KI:** Der Computer blockiert Gewinnzüge des Gegners und nimmt selbst Gewinnzüge wahr.

## Technische Details

- **Technologie:** Reines HTML, CSS und JavaScript (keine Abhängigkeiten, kein Build-Schritt)
- **Speicherung:** Einstellungen werden im `localStorage` des Browsers gespeichert
- **Design:** Gradient-Hintergrund (Himmelblau), Comic-Sans-Schrift, animierte Wolken
- **GitHub Pages:** Direkt unter `https://airwalk-td.github.io/tic-tac-toe/` erreichbar
