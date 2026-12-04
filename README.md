# Flos Trainingslager für den Lautern-Auswärtsblock 🔴⚪

Ein kleiner Adventskalender, um die FCK-Fangesänge bis zum Auswärtsspiel in Bielefeld (Fr. 11.12.2026, 18:30) zu lernen. Ab dem 4.12. öffnet sich jeden Tag ein Türchen mit einem Lied zum Anhören und dem Text zum Mitlesen.

## Inhalte bearbeiten

Alle Inhalte stehen in **`lieder.js`**: Titel, Tipp, Liedtext und Audio für jedes Türchen.

### Videos

Jedes Türchen zeigt ein YouTube-Video direkt im Kalender. In `lieder.js` steht dafür z. B.
`video: { id: "cNb_fUrWqmI", hochkant: true },` – die ID ist der Teil der YouTube-Adresse nach `shorts/` bzw. `v=`, `hochkant: true` für Shorts.

### Songs hinzufügen (optional, statt Video)

1. Die MP3-Datei in den Ordner **`audio/`** hochladen, z. B. `audio/01-betzelied.mp3`.
   Auf GitHub geht das so: Ordner `audio` öffnen → **Add file → Upload files**.
2. In `lieder.js` beim passenden Türchen eintragen:
   `audio: "audio/01-betzelied.mp3",`
3. Speichern (**Commit changes**). Nach etwa einer Minute ist die Seite aktualisiert.

Ohne Audiodatei zeigt das Türchen einen YouTube-Button an: entweder deinen eigenen `link` oder eine YouTube-Suche nach dem Titel.

### Liedtext eintragen

Den Text zwischen die Backticks schreiben, Zeilenumbrüche bleiben erhalten:

```js
text: `Erste Zeile
Zweite Zeile`
```

## Vorschau

Mit `?vorschau` am Ende der Adresse sind alle Türchen offen, auch die künftigen. Damit kannst du alles prüfen, bevor dein Nachbar es sieht.

Der Haken „Sitzt!“ wird nur im Browser des jeweiligen Geräts gespeichert.

## Extras

- **Fortschrittsbalken:** zeigt, wie viele Lieder schon abgehakt sind. Wenn alle sitzen, erscheint der Button „Urkunde abholen“ mit einer Urkunde zum Teilen.
- **FCK-Fun-Fact** und **Pfälzisch für Nordlichter:** stehen in `lieder.js` pro Türchen unter `funfact` und `pfaelzisch`.
