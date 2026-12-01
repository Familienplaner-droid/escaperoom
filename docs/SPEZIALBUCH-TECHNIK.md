# Spezialbücher: erweiterte Technik

Spezialbücher sind aufwendiger als normale Bücher: mehr Bewegung, mehr Bilder, kurze Videos.
Sie sind **nur für die App** gedacht (Veröffentlichung im Store) und werden **nicht** in die
HTML-Datei für Schüler (`tools/html_datei.py`) aufgenommen. Alles aus `docs/NEUES-BUCH.md` gilt weiter.

## Grundsätze
- Die Engine wird **erweitert, nicht umgebaut**. Alle normalen Bücher müssen unverändert laufen –
  nach jeder Engine-Änderung `tools/playtest*.py` für alle fertigen Bücher ausführen.
- Neue Fähigkeiten sind optionale Felder. Ein Raum ohne diese Felder verhält sich wie bisher.
- Bewegung hat einen Zweck: Orientierung, Spannung oder ein Hinweis. Kein Effekt nur um des Effekts willen.
- Die Rätsel-Regeln gelten unverändert. Zusätzlich: Ein Hinweis darf in einer anderen Blickrichtung
  oder Nahszene liegen, aber der Spieler muss erkennen können, dass es dort etwas gibt
  (Lupe zeigt auch „unentdeckte Richtungen/Nahszenen“ an).
- Zuerst ein **Prototyp** (ein einziger Raum mit allem), auf dem Handy des Nutzers testen,
  erst dann das restliche Buch.

## 1. Blickrichtungen (`views`)
Ein Raum besteht aus 2–4 Ansichten (z. B. Nord/Ost/Süd/West oder oben/unten). Wischen oder Pfeile
wechseln die Ansicht mit einer seitlichen Kamerabewegung (die Bilder gleiten, leichte Parallaxe).
Jede Ansicht hat eigenes Bild, eigene Klickflächen, eigene Overlays. Der Zustand `S.f` ist für den
ganzen Raum gemeinsam.
```js
views:[{id:'nord', img:'gepaeck_n.jpg', hot:[…], ov:f=>…}, {id:'ost', …}, …], view:'nord'
```
Bilder: je Ansicht ein Raumbild im üblichen Format. **Referenzbild ist immer die bereits fertige
Nachbar-Ansicht** (gleiche Lampe, gleiche Wandfarbe, gleiche Lichtrichtung). Im Prompt beschreiben,
was am linken/rechten Rand zu sehen sein muss, damit die Übergänge passen.

## 2. Hineinzoomen (`scenes`)
Eine Klickfläche kann zu einer Nahszene führen: Die Kamera fährt per CSS-Transform auf den Bildausschnitt,
dann wird überblendet zum detaillierten Nahbild. Zurück fährt die Kamera wieder heraus. Nahszenen
können verschachtelt sein (Tisch → Karte → Detail) und haben eigene Klickflächen.
```js
{id:'tisch', r:[…], zoom:'kartentisch'}           // Klickfläche
scenes:{kartentisch:{img:'tisch_nah.jpg', from:[x,y,w,h], hot:[…], ov:…}}
```
`from` ist der Ausschnitt im Elternbild, aus dem herangezoomt wird. Bilder: Referenzbild ist die
Ansicht, aus der man kommt; Prompt beschreibt genau den Ausschnitt („close-up of the desk on the left …“).

## 3. Lebendige Bilder (programmiert, keine Videos)
Wiederverwendbare Effekte in einem eigenen Modul (`www/js/fx.js`), pro Ansicht konfigurierbar:
Kerzen-/Lampenflackern (Lichtschein in einer Maske), Regen und Tropfen, ziehende Wolkenebenen,
Nebel, Staub im Lichtstrahl, Blitze (Aufhellen + Donner-Sound), Wasser-Glitzern, schwingende Lampe,
Dampf. Umsetzung mit Canvas/CSS, auf schwachen Handys automatisch reduziert
(`prefers-reduced-motion` respektieren, Bildrate begrenzen, pausieren wenn nicht sichtbar).

## 4. Kamerafahrten aus Standbildern
Für Intros und Kapitelenden: Schwenks und Zooms über gemalte Bilder, mit 2–3 Tiefenebenen
(Vordergrund freigestellt) für Parallaxe. Wird zur Laufzeit abgespielt, keine Videodatei nötig.

## 5. Videosequenzen
- Quelle: Der Nutzer erzeugt aus einem fertigen Bild mit einem KI-Videowerkzeug einen kurzen Clip
  (5–10 s). Für jedes Video liefert Claude einen Prompt + welches Bild als Startbild dient.
- Format im Spiel: MP4 (H.264), 720 p hoch, ohne Ton-Spur oder mit leiser Atmo, ca. 1–3 MB pro Clip.
  Mit `ffmpeg` zuschneiden, Anfang/Ende an Standbilder anpassen (das Video endet genau auf dem
  Raumbild, damit der Übergang unsichtbar ist).
- **Kein Text im Video.** Erzähltext als Untertitel darüber (läuft über `tr()`).
- Immer überspringbar (Tippen), und nach dem ersten Ansehen im Kapitelmenü erneut abspielbar.
- Größenbudget beachten: Ziel < 150 MB für die ganze App. Wird es mehr, Spezialbücher als
  nachladbare Pakete planen (Play Asset Delivery) – erst dann, nicht vorher.

## 6. Schüler-Datei
Bücher mit `special:true` werden von `tools/html_datei.py` ausgelassen. Diese Filterung beim Bau des
ersten Spezialbuchs einbauen (z. B. Einstieg `index.js` mit einem Build-Schalter) und testen.

## Ablauf für das erste Spezialbuch
1. Konzept + Rätselkette (wie immer) und **Bilderliste je Raum** (Ansichten, Nahszenen, Videos).
2. Engine-Erweiterung für `views`, `scenes`, `fx` und Video – mit einem Test-Raum aus Platzhaltern.
3. Prototyp-Raum mit echten Bildern → Nutzer testet auf dem Handy → Anpassungen.
4. Restliche Kapitel. „Stand“ im Konzept aktuell halten.
