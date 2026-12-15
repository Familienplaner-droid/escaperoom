# Spezialbuch: Die Aurora

**Genre:** Abenteuer · **Buch-ID:** `aurora` · **Kapitel:** 6 · **Art:** Spezialbuch (nur App, nicht in der HTML-Datei)

Das erste Buch mit der erweiterten Technik aus `docs/SPEZIALBUCH-TECHNIK.md`: mehrere Blickrichtungen
pro Raum, Hineinzoomen in Nahszenen, lebendige Bilder (Wolken, Blitze, Dampf) und kurze Videosequenzen.
Die Geschichte ist so gewählt, dass Bewegung **Teil der Geschichte** ist – ein Luftschiff im Sturm.

## Die Idee
1912. Das Luftschiff **Aurora**, das größte und schönste seiner Zeit, startet zur Jungfernfahrt über den
Atlantik. Gebaut hat es die Ingenieurin **Johanna Falk** – doch die Zeitungen nennen nur den Namen ihres
Geldgebers, **Baron von Ahlen**. Du bist **Ada**, Johannas zwölfjährige Tochter, und eigentlich solltest
du gar nicht an Bord sein. Du hast dich in einer Hutschachtel im Gepäckraum versteckt.

In der Nacht weckt dich ein Ruck. Das Schiff treibt. Die Funkstation schweigt, der Kapitän ist in seiner
Kajüte eingeschlossen, und deine Mutter ist verschwunden. Jemand will, dass die Aurora abstürzt.
Raum für Raum, vom Gepäckraum bis hinauf in den Gasraum unter der Hülle, findest du heraus, wer: der Baron
selbst, hoch verschuldet, will das Schiff für die Versicherung opfern und Johanna die Schuld geben.
Im Finale steuerst du mit deiner Mutter die Aurora durch die letzte Gewitterfront – und bei
Sonnenaufgang landet sie sicher. Diesmal steht Johannas Name in der Zeitung.

**Grundton:** Großes Abenteuer, Staunen, Tempo. Mutter und Tochter als Team. Keine Toten.
**Farbstimmung:** Messing, Mahagoni und Samt innen; draußen Gewitterblau, Wolkenweiß, Blitz-Silber,
am Ende goldenes Morgenlicht.

## Kapitel und Technik-Höhepunkte (im Konzept ausarbeiten und gegen die Rätsel-Regeln prüfen)
1. **Der Gepäckraum** – Koffer, Hutschachteln, Postsäcke, Bullauge.
   *Technik:* Prototyp-Raum. 4 Blickrichtungen, Zoom auf Kofferstapel und Bullauge, Lampe schwingt im
   Rhythmus des Schiffs (programmiert). *Video:* Intro – die Aurora startet nachts aus der Halle.
2. **Der Speisesalon** – Panoramafenster, gedeckte Tische, Flügel, Bar.
   *Technik:* Blick aus den Fenstern mit ziehenden Wolken (Ebenen, programmiert), Gläser klirren bei Böen.
3. **Die Funkstation und die Kartenkammer** – Morsegerät, Karten, Kompass, Navigationsbesteck.
   *Technik:* Zoom-Kette: Tisch → Karte → Detail. *Rätsel:* Kurs aus Karte **und** Kompass bestimmen
   (Zahlen und Gradangaben – sprachneutral).
4. **Der Maschinengondel-Steg** – schmaler Laufsteg außen am Schiff, Wind, Motorgondel.
   *Technik:* Blick nach unten auf das Meer, Dampf und Ölnebel animiert. *Video:* Der Propeller springt an.
5. **Der Gasraum** – riesige Gaszellen, Stahlgerippe, Leitern, ein Leck.
   *Technik:* Senkrecht schauen (oben/unten statt links/rechts), Blitze leuchten durch die Hülle.
6. **Die Brücke** – Steuerrad, Höhenruder, Maschinentelegraf, Johanna und der Kapitän.
   *Technik:* Finale mit Video – die Aurora bricht durch die Wolken in den Sonnenaufgang.

## Sprachneutralität
Gradzahlen, Uhrzeiten, Symbole auf dem Maschinentelegrafen. Kein Text in Videos – Untertitel darüber.

## Bilder
Cover: Die Aurora nachts im Gewitter, angestrahlt von einem Blitz, ein einzelnes erleuchtetes Fenster.
Finale (Video + Standbild): Landung im Morgenlicht, Menschenmenge, Johanna und Ada auf der Gangway.

## Ausgearbeitetes Konzept (vom Nutzer freigegeben, 03.12.2026)

### Figuren
- **Ada Falk** (12) – du. Blinde Passagierin, neugierig, mutig, zeichnet alles in ihr **Notizbuch**.
- **Johanna Falk** – Adas Mutter, Konstrukteurin der Aurora. Nur Stimme (Kap. 5 durch die Tür), ab Kap. 5 an deiner Seite.
- **Baron Konrad von Ahlen** – Geldgeber, hoch verschuldet. Taucht nie im Bild auf; man hört ihn, findet seine Spuren
  (Spazierstock, Schlafpulver, Telegramm, Police).
- **Kapitän Hollmann**, **Funker Lenz**, die Mannschaft – haben beim Kapitänsdinner die Bowle getrunken, in die der Baron
  Schlafpulver gemischt hat. Sie schlafen (nur Text, keine Menschen in den Bildern).

### Rote Fäden
- **Adas Notizbuch** (Kap. 1, wird bis Kap. 4 gebraucht): Steckbrief, Mamas Zahlenregel, Adas Skizze „Wie Mama den Motor
  anwirft“ (Bildzeichen, kein Text).
- **Mamas Engländer** (Kap. 1 → 2, 4, 6): Adas Werkzeug durch das ganze Buch.
- **Stablampe** (Kap. 1 → 2, 3, 6). Offenes Feuer ist an Bord verboten (Wasserstoff!) – darum nie Streichhölzer.
- **Beweise** gegen den Baron: Schlafpulver (Kap. 2), gefälschtes Telegramm (Kap. 3), Versicherungspolice (Kap. 5) → Finale.
- Zahlen des Schiffs: **4 Motorgondeln, 12 Gaszellen** (Bauplan Kap. 1, wichtig in Kap. 4 und 5).

### Kapitel 1 – Der Gepäckraum (Prototyp, leichter, ~11 Schritte)
Ziel: durch die Postluke im Boden hinunter in den Kiel-Laufgang.
**Ansichten (4):** Nord: Tür zum Gang (von außen verriegelt), Pult des Gepäckmeisters, gerahmter Bauplan ·
Ost: Kofferstapel, Bullauge · Süd: Hutschachteln (Adas Versteck), Garderobenstange mit S-Haken ·
West: Postsäcke (festgezurrt über der Luke), Ballastnetz, **stockdunkle Ecke**.
**Nahszenen:** Bauplan (Längsschnitt als SVG – Gondeln und Zellen zählbar) · Kofferstapel → Mamas Werkzeugkoffer
(verschachtelt) · Bullauge (Sturm draußen) · Postluke (zu / offen, Blick in die Tiefe).
**Effekte:** Lampe schwingt mit dem Schiff (Lichtkegel und Schatten wandern; am äußersten Ausschlag blitzt in der dunklen
Ecke kurz etwas auf = Hinweis) · Blitze im Bullauge mit Donner · Regentropfen am Glas · Staub im Licht.
**Video:** Intro – die Aurora gleitet nachts aus der Luftschiffhalle. **Kamerafahrt** am Kapitelende (Kiel-Laufgang).
**Kette:**
1. Start mit **Notizbuch**: „Mama stellt ihre Schlösser immer auf ihr Schiff ein: erst die Motoren, dann die Gaszellen.“
2. Tür (N): von außen verriegelt – Schritte, die Stimme des Barons: „Bis zum Morgen ist alles vorbei.“
3. Bauplan (N, Nahszene): **4** Motorgondeln, **12** Gaszellen.
4. Kofferstapel (O) → Mamas Koffer (J.F.), 3 Drehringe: **4-1-2** → **Stablampe**, **Engländer**.
5. Dunkle Ecke (W) + Stablampe → aufgerollte **Halteleine**.
6. Garderobenstange (S) → **S-Haken**. 7. Kombi Leine + Haken → **Leine mit Haken**.
8. Postsäcke (W): Riemen mit festgerosteter Flügelmutter + Engländer → Säcke rollen weg, die Luke ist frei.
9. Luke öffnen (Nahszene): Wind heult herauf, unten stockdunkel. 10. Stablampe in die Luke: 3 m tiefer der Laufgang.
11. Leine mit Haken an der Luke → du kletterst hinab.
Ende: Im Kiel-Laufgang, zwischen Stoff und Streben. Vorn verschwindet ein Lichtschein Richtung Salon – „Falk ist verstaut“, sagt der Baron. Mama!
Gegenstände: notizbuch (→ bis 4), stablampe (→ 6), englaender (→ 6), leine, haken, leineHaken.
Geprüft: 412 = Notizbuch (Regel, Reihenfolge) + Bauplan (Zahlen). Leine ohne Haken: „Woran festmachen? Der Rand ist glatt.“ Ohne Licht in der Luke: „Wie tief ist das? Du siehst nichts.“

### Kapitel 2 – Der Speisesalon (~11 Schritte)
Ziel: Dienstür zum Mannschaftsgang (Schlüssel des Obersteward liegt in der Registrierkasse).
**Ansichten (4):** Fensterfront mit Kapitänstisch · Bar mit Registrierkasse · Flügel · Eingang mit Garderobe und Speisekarten-Ständer, Dienstür.
**Nahszenen:** Kapitänstisch (4 Gedecke mit Resten, Bowle) · Bar (Zettel des Obersteward) · unter dem Flügel (dunkel) ·
Speisekarte (Bildzeichen + Preise als SVG) · **Spezial: Registrierkasse** (Tastenreihen Hunderter/Zehner/Einer, Kurbel).
**Effekte:** Wolkenebenen ziehen an den Panoramafenstern (Parallaxe), Blitze, Kronleuchter pendelt, **Böen**: alle ~20 s
klirren die Gläser und das Bild ruckt leicht.
**Kette:**
1. Intro-Böe: Die Kurbel der Kasse rollt klirrend unter den Flügel.
2. Kapitänstisch → **Schlafpulver** (Briefchen am Platz des Barons; Beweis 1) und **Bowlenkelle**.
3. Bar-Zettel: „Schlüssel in der Kasse. Lade erst öffnen, wenn der Kapitänstisch abgerechnet ist.“
4. Unter dem Flügel: stockdunkel → Stablampe: die Kurbel, ganz hinten.
5. Garderobe → **Spazierstock** des Barons (Silberknauf v.A.). Allein: Die Kurbel rollt noch weiter weg.
6. Kombi Stock + Kelle → **Kellen-Stock** → 7. unter dem Flügel → **Kurbel**. 8. Kurbel an die Kasse.
9. Speisekarte: Suppe 3, Fisch 14, Braten 18, Torte 5, Bowle 21 (Mark).
10. Kapitänstisch genau ansehen: Kapitän Suppe/Fisch/Torte · Baron Suppe/Braten/Torte · Mama nur Fisch (früh gegangen) ·
    Funker Suppe/Braten/Torte · 1 Bowle → **109**. Eintippen, Kurbel drehen → **Dienstschlüssel**.
11. Dienstür auf.
Ende: Im Gang brennt Licht in der Funkstation. Der Funker schläft auf der Pritsche – und das Antennenkabel ist durchgeschnitten.
Gegenstände: schlafpulver (→ 6), kelle, stock, kellenStock, kurbel, dienstschluessel.
Geprüft: 109 = Zettel (was) + Speisekarte (Preise) + Tisch (Gerichte). 3 Stellen, Rückmeldung erst nach der Kurbel.
Entschieden: Registrierkasse bleibt (passt zum Dinner, dreistelliger Code ist schwer zu erraten).

### Kapitel 3 – Funkstation und Kartenkammer (~11 Schritte)
Ziel: Funkgerät reparieren und einen Notruf mit der Position senden.
**Ansichten (3):** Funkstation (Gerät, Morsetaste, Vorhang zur Pritsche, Werkzeugschublade) · Kartentisch · Wand
(Windkompass, Chronometer, Kartenschrank, Fenster).
**Nahszenen:** **Zoom-Kette Kartentisch → Karte → Detail** (Gitter A–H × 1–8, Kreuz „22:00“) · Funkgerät (Kabel) ·
Windkompass · Logbuch · **Spezial: Morsetaste** (kurz/lang tippen, Senden-Hebel).
**Effekte:** Funken an der Funkenstrecke beim Senden, Kompassnadel zittert, Regen am Fenster, Sekundenzeiger.
**Kette:**
1. Funkgerät: Antennenkabel durchgeschnitten. 2. Vorhang: Der Funker schläft; an seiner Jacke ein **kleiner Schlüssel**.
3. Werkzeugschublade → **Zange** und ein **Telegramm-Durchschlag** (der Baron hat gefunkt: „Konstrukteurin Falk
   verantwortlich für Defekt“ – Beweis 2). 4. Kartenschrank → **Kabelrolle** (Zange nötig zum Abschneiden) → **Kabel**.
5. Kombi Kabel + Zange → **abisoliertes Kabel** → 6. am Funkgerät: Es summt.
7. Logbuch: „22:00 Motoren aus. Wir treiben mit dem Wind, ein Feld pro Stunde. Notruf: SOS, dann das Feld.“
8. Karte (Zoom-Kette): Kreuz 22:00 auf **C3**, die Gewitterfront bei G7. 9. Windkompass: Drift nach **Südost**.
   Chronometer: **01:00** → 3 Felder → **F6**.
10. Merkblatt (Morsealphabet, Wand). 11. Morsetaste: **SOS F6**, senden.
Ende: Die Antwort piept herein (Untertitel): „Verstanden. Front reicht bis 900 m. Landeplatz Kurs 70.“ → **Funkspruch**.
Aber ohne Motoren treibt ihr direkt in die Front.
Gegenstände: schluesselchen, zange (→ 5), telegramm (→ 6), kabel, kabelAb, funkspruch (→ 6).
Geprüft: F6 = Karte (Start) + Logbuch (Regel) + Kompass (Richtung) + Chronometer (Stunden). Morse: Merkblatt + Logbuch.
Alles sprachneutral (SOS, Buchstabe + Zahl).

### Kapitel 4 – Der Maschinengondel-Steg (~10 Schritte)
Ziel: Den hinteren Motor wieder anwerfen.
**Ansichten (3):** Steg (schmaler Laufsteg außen, Gondel voraus, Tankhahn) · **Blick nach unten** (Sicherheitsnetz,
darunter Wolken und Meer) · Gondel innen (Motor, Hebelreihe, Zündmagnet, Anleitungsschild).
**Nahszenen:** Anleitungsschild (5 Bildzeichen, zwei zerkratzt) · Zündmagnet · Tankhahn · Netz.
**Effekte:** Sturmwind (Wolkenfetzen jagen vorbei, Regen schräg), Ölnebel und Dampf am Motor, Steg schwankt,
Blitze – **im Netz glänzt etwas nur beim Blitz**.
**Video:** Der Propeller springt an.
**Kette:**
1. Steg: **Sicherheitsgurt** am Haken → an die Reling klinken (sonst: „Mamas Regel: draußen immer angeleint.“)
2. Gondel: Zündmagnet – die **Kappe fehlt**. 3. Anleitungsschild: Schritte 3–5 lesbar, 1–2 zerkratzt.
4. Notizbuch (Kap. 1): Adas Skizze zeigt die Schritte 1–3 → ganze Reihenfolge.
5. Blick nach unten: beim Blitz glänzt die Kappe im Netz. 6. **Landehaken** am Steg nehmen →
7. angeleint mit dem Landehaken → **Zündkappe**. 8. Kappe einsetzen.
9. Tankhahn: vom Baron festgeschlagen. **Ersatzrohr** (Gondel) + Engländer = **langer Hebel** → Hahn auf.
10. **Spezial: Hebelreihe** – 5 Hebel in der richtigen Reihenfolge, dann Anlasser. Rückmeldung erst am Ende.
Ende (Video): Der Propeller dreht hoch, die Aurora wendet gegen den Wind. Doch oben flattert die Hülle – ein Leck. Und hoch
oben im Gasraum blinkt eine Lampe: kurz, kurz, lang … Mama!
Gegenstände: gurt, landehaken, zuendkappe, rohr, hebel (Engländer + Rohr).
Geprüft: Reihenfolge = Schild + Notizbuch (5! = 120 Möglichkeiten, Prüfung erst beim Anlassen).

### Kapitel 5 – Der Gasraum (~10 Schritte)
Ziel: Mama befreien und das Gas retten.
**Ansichten (3, senkrecht):** Oben (Gaszellen, Netze, Riss in der Außenhülle) · Mitte (Laufgang, Tür der Segelmacherkammer,
Ventilzug-Tafel, Gasanzeige) · Unten (Kiel, Wartungsschrank, Wartungsplan).
**Nahszenen:** Gasanzeige (12 Flüssigkeitssäulen, SVG, drei sinken **live**) · Wartungsplan (Zelle → Symbol) ·
**Spezial: Ventilzug-Tafel** (12 Griffe mit Symbolen) · Türangeln · Segelmacherkammer (nach dem Befreien).
**Effekte:** Blitze leuchten durch die Hülle (Zellen werden zu Silhouetten), Zellen „atmen“, Hülle flattert am Riss, Staub.
**Kette:**
1. Tür klopfen → **Mama** (Dialog): „Der Baron hat Ventile geöffnet! Schließ sie. Und die Angeln der Tür sind auf deiner Seite.“
2. Gasanzeige: Zellen **3, 8, 11** sinken. 3. Wartungsplan: Zelle → Symbol am Griff.
4. Ventilzug-Tafel: die drei Griffe ziehen, Hauptzug → die Säulen stehen still.
5. Wartungsschrank (Mutter + Engländer) → **Ölkanne**, **Spannlack**. 6. Öl auf die rostige Angel →
7. Zange (Kap. 3) zieht beide Bolzen → Tür ab, **Mama ist frei**. Sie gibt dir die **Police**, die dem Baron aus der Tasche
   fiel (Beweis 3), und **Segeltuch**. 8. Kombi Segeltuch + Spannlack → **Flicken**. 9. Leiter hinauf (Oben), Flicken auf den Riss.
Ende: Mama drückt dich fest. „Du solltest gar nicht hier sein … zum Glück bist du es.“ Jetzt zur Brücke.
Gegenstände: oel, lack, segeltuch, flicken, police (→ 6).
Geprüft: Griffe = Anzeige (welche Zellen) + Plan (welcher Griff) + Mama (was tun). 220 Möglichkeiten, Prüfung beim Hauptzug.

### Kapitel 6 – Die Brücke (Finale, ~11 Schritte)
Ziel: Mit Mama durch die Gewitterfront steuern; den Baron überführen.
**Ansichten (4):** Steuerstand (Seitenruder-Rad, Höhenruder-Rad) · Frontfenster (die Gewitterfront) · Ballast-Tafel und
Maschinentelegraf · Tür der Kapitänskajüte (verschlossen, drinnen schnarcht der Kapitän).
**Nahszenen:** Kompass (dunkel) · Höhenmesser · Ballast-Tafel (6 Tanks mit Füllanzeige und kg) · Telegraf (Bildzeichen) ·
**Spezial: Steuerstand** – Kurs, Ballast, Telegraf einstellen, dann „Los!“.
**Effekte:** Blitze und Regen am Frontfenster, Wolkenebenen, Instrumente zittern.
**Videos:** Die Aurora bricht durch die Wolken in den Sonnenaufgang · Landung (Menschenmenge, Ada und Johanna auf der Gangway).
**Kette:**
1. Steuerrad mit einer Kette blockiert, Schäkel festgedreht → Engländer. 2. Kompass dunkel → Stablampe.
3. Funkspruch (Kap. 3): Kurs **70**, Front bis **900 m**. 4. Höhenmesser: **500 m**.
5. Mama: „100 m Abstand über der Front. 100 kg Ballast = 50 m.“ → **1000 kg** abwerfen.
6. Ballast-Tafel: A 300 (leer), B 400, C 200, D 600 (leer), E 500, F 100 → einzige Lösung **B + E + F**
   (Falle: A + D + F ergibt auch 1000, aber die Tanks sind leer).
7. Mama: „Durch die Front nur mit halber Kraft.“ 8. Steuerstand: 70° · B+E+F · halbe Kraft → **Los!** (Video).
9. Kombi Telegramm + Police → **Beweismappe**, + Schlafpulver → **vollständige Beweismappe**.
10. Kajüte: Der Kapitän wacht auf; Mappe unter der Tür durchschieben → er glaubt euch.
Ende (Video Landung): Der Baron wird beim Versuch, sich im Postraum zu verstecken, festgehalten. Am Morgen steht in der
Zeitung: „Johanna Falk landet die Aurora“ (Text nur im Untertitel).
Geprüft: Steuerung = Funkspruch + Höhenmesser + Mama + Füllanzeigen. Prüfung erst bei „Los!“.

### Technik-Plan (Engine, buchneutral, optional)
- `views:[…]` mit Wischen/Pfeilen, Gleiten mit leichter Parallaxe; Lupe zeigt auch Richtungen mit Unentdecktem.
- `scenes:{…}` + Klickfläche `zoom:'name'`, Kamera fährt per CSS-Transform hinein, verschachtelt, Zurück-Knopf.
- `www/js/fx.js`: Lampe schwingt, Blitz, Regen, Wolkenebenen, Staub, Böe, Dampf; drosselt sich selbst.
- `video` (Intro/Ende/Ereignis) mit Untertiteln, Tippen überspringt; Kamerafahrt aus Standbild.
- `special:true` → `tools/html_datei.py` lässt das Buch aus.

### Videos (gesamt 4)
Intro Kap. 1, Propeller Kap. 4, Durchbruch Kap. 6, Landung Kap. 6. Werkzeug: Bild-zu-Video mit **Start- und Endbild**
(z. B. Kling, Runway, Luma oder Google Veo).

## Stand
- 03.12.2026: Konzept vom Nutzer freigegeben.
- **Engine erweitert** (siehe `docs/SPEZIALBUCH-TECHNIK.md`, Abschnitt „Umsetzung“): `views`, `scenes`, `www/js/fx.js`,
  Filme/Kamerafahrten, Wandname beim Drehen, Film-Knopf im Kapitelmenü, `special`-Filter für die Schüler-Datei.
  Alle 6 normalen Bücher mit ihren `tools/playtest*.py` fehlerfrei durchgespielt.
- **Kapitel 1 (Gepäckraum) als Prototyp eingebaut – mit PLATZHALTER-Bildern** (`tools/aurora_platzhalter.py`,
  inkl. Platzhalter-Video `video/intro1.mp4`). `tools/playtest_aurora.py` spielt Kap. 1 fehlerfrei durch.
  Buch ist in `www/books/index.js` angemeldet (als Spezialbuch, letztes im Regal).
- Bild-Prompts für Kap. 1 im Chat geliefert. Benötigte Dateien (`www/books/aurora/img/`):
  Ansichten `sued.jpg`, `sued_leer.jpg` (ohne S-Haken), `west.jpg`, `west_frei.jpg` (Säcke beiseite, Luke zu),
  `west_offen.jpg`, `nord.jpg`, `ost.jpg` (ohne Deckenlampe, die ist `lampe_fx.png`); Nahszenen `bauplan_nah.jpg`
  (leeres Blaupapier, Schiff kommt als SVG), `stapel_nah.jpg`, `koffer_zu/offen/leer.jpg`, `bullauge_nah.jpg`
  (Glaskreis Mitte 543/700, Radius 330), `luke_zu.jpg`, `luke_offen.jpg`; `intro1.jpg` (9:16, Startbild Video),
  `ende1.jpg` (Kamerafahrt), `cover.jpg`; Icons `notizbuch, stablampe, englaender, leine, haken, leineHaken`.png.
  Video: `video/intro1.mp4`.
- 03.12. abends: 14 echte Bilder eingebaut und Klickflächen neu ausgemessen: sued, sued_leer, west, west_frei, west_offen,
  nord, ost, lampe_fx.png (freigestellt, 230 × 296, hängt am gemalten Kettenende 543/185), bauplan_nah, stapel_nah,
  koffer_zu/offen/leer (Gravur „J.F.“ kommt als SVG aufs leere Schild), bullauge_nah (Glas: Mitte 543/604, Radius 372;
  in ost.jpg: Mitte 826/441, Radius 128).
- West (3 Bilder) und Nord vom Nutzer ohne Kleiderstange neu geliefert und eingesetzt.
- Ebenfalls eingebaut: luke_zu/offen (Hebel [530,420,480,360], Schacht [280,285,640,550]), intro1.jpg (941 × 1672),
  ende1.jpg, cover.jpg, alle 6 Icons (freigestellt, 256 px) + Nahansichten `img/big/*.webp`.
  Video `video/intro1.mp4`: Werkzeug lieferte 1280 × 720 mit schwarzen Rändern → auf 400 × 720 zugeschnitten, 6 s, mit Ton.
  **Kapitel 1 hat damit keine Platzhalter mehr.** `tools/aurora_platzhalter.py` würde die echten Bilder überschreiben –
  nicht mehr ausführen (nur als Vorlage für spätere Kapitel).
- 03.12. nachts: Nutzer-Rückmeldung „schwarzer Streifen zwischen den Wänden“ → Drehen neu gebaut: Wände hängen
  nahtlos aneinander und folgen beim Wischen dem Finger.
- 05.12.: Kapitel 2 (Speisesalon) gebaut, mit Platzhaltern (`tools/aurora_platzhalter2.py` – legt nur fehlende Dateien an).
  `tools/playtest_aurora.py` spielt Kap. 1 + 2 fehlerfrei durch. Engine: Nachbarwände/Nahszenen werden vorab geladen.
  **Neu: Panorama-Verfahren** – pro Raum zwei 3:2-Bilder mit je zwei Wänden, `tools/panorama.py pano.png links.jpg rechts.jpg`
  teilt sie in 1086 × 1448. Kap. 2: Panorama A = fenster|bar, Panorama B = eingang|fluegel (Ring fenster → bar → eingang → fluegel).
  Spazierstock an der Garderobe ist ein Overlay (Icon `spazierstock.png`), damit die Wand keine Zustandsvarianten braucht.
  Kap.-2-Bilder: fenster, bar, eingang, fluegel (aus Panoramen), tisch, tisch_ohne_kelle, bar_nah, bar_nah_kurbel,
  bar_nah_offen, unter_fluegel, unter_fluegel_leer, ende2; Icons schlafpulver, kelle, spazierstock, kellenStock, kurbel,
  dienstschluessel. Prompts im Chat geliefert. Danach Klickflächen neu ausmessen.
- 05.12. abends: alle Kap.-2-Bilder eingebaut (Panoramen geteilt, Klickflächen ausgemessen), Spazierstock-Overlay
  `stock_fx.png` (gespiegelt an die Garderobe gelehnt). Kap. 2 hat keine Platzhalter mehr. Nächster Schritt: Nutzer-Test,
  dann Kapitel 3 (Funkstation und Kartenkammer) – wieder mit Panorama-Prompts.
- 05.12. spät: Nutzer: Zoom in den Tisch wirkt wie „draufgelegt“ → Zoom neu: Nahansicht blendet während der Kamerafahrt ein
  und fährt selbst nach (scale 1.16 → 1), altes Bild wird leicht unscharf, Start erst nach dem Dekodieren.
- Kurbel war im Panorama an die Kasse gemalt → `bar.jpg` retuschiert (ohne Kurbel), Original als `bar_kurbel.jpg` (nach dem Einsetzen).
  Bei neuen Panoramen darauf achten, dass Gegenstände, die erst später auftauchen, nicht schon gemalt sind.
- 05.12. nachts: **Kapitel 3** gebaut, mit Platzhaltern (`tools/aurora_platzhalter3.py`). 4 Ansichten statt 3:
  Panorama A = funk|instrumente, Panorama B = kartentisch|pritsche. Zoom-Kette kartentisch → ktisch → karte.
  Gitter, Kreuz 22:00 (C3), Gewitterwolke (G7), Windrose = SVG; Windkompass-Nadel (135°, zittert) und Chronometer
  (01:00, Sekundenzeiger läuft) = SVG mit SMIL-Animation; Instrumente/Karte werden OHNE Nadel/Zeiger/Gitter gemalt.
  Spezial-UI Morsetaste (kurz/lang/Lücke, Senden; akzeptiert auch ohne Lücken). Telegramm (21:40, vor dem Ausfall um 22:00)
  ist Beweis 2. Playtest Kap. 1–3 fehlerfrei. Prompts im Chat geliefert.
- 06.12.: alle Kap.-3-Bilder eingebaut, Klickflächen ausgemessen; Nadel/Zeiger auch an der Instrumentenwand im Raum (SVG).
  Kap. 3 hat keine Platzhalter mehr. Nächster Schritt: Nutzer-Test, dann Kapitel 4 (Maschinengondel-Steg, Video Propeller).
- 06.12.: **Kapitel 4** gebaut, mit Platzhaltern (`tools/aurora_platzhalter4.py`, Platzhalter-Video `video/propeller4.mp4`).
  2 Ansichten aus einem Panorama (luke|steg, kein Rundblick); Nahszenen gondel (→ schild, magnet), unten (Netz), tank.
  Gurt und Landehaken sind Ebenen (`gurt_fx.png`, `landehaken_fx.png`, aus den Original-Icons zu schneiden).
  Zündkappe im Netz nur beim Blitz sichtbar (glint sync lightning; Tippen während `fxNow().flash>.25`).
  Hebelreihe-UI: Reihenfolge Tropfen, Funke, Hebel, Druck, Propeller (Notizbuch 1–3 + Schild 3–5, Felder 1–2 ganz zerkratzt).
  Engländer + Rohr = langer Hebel, nach dem Tankhahn bekommt man den Engländer zurück (wird in Kap. 6 gebraucht).
  Video `propeller4.mp4`: Start `prop_start.jpg`, Ende `prop_end.jpg` (9:16). Playtest Kap. 1–4 fehlerfrei.
- 06.12. abends: Kap.-4-Bilder eingebaut (Panorama, Netz, Gondel, Schild, Magnet, Tank, 5 Icons, Gurt/Landehaken als Ebenen).
  prop_start/prop_end.jpg und Video propeller4.mp4 (720 × 1280, 5 s) eingebaut – Kap. 4 ohne Platzhalter.
- 09.12.: **Kapitel 5** gebaut, mit Platzhaltern (`tools/aurora_platzhalter5.py`). Senkrechte Ansichten (viewAxis 'y'):
  oben | mitte | kiel – drei Einzelbilder (Panorama geht senkrecht nicht), Ränder in den Prompts abgestimmt.
  Gasanzeige (SVG: 12 Säulen, 3/8/11 sinken über 90 s ab Kapitelstart), Wartungsplan (SVG, 2 Reihen à 6, Zelle → Symbol),
  Ventiltafel-UI (Stern, Kreuz, Ring + Hauptzug). Tür: unterer Bolzen mit Zange, oberer erst nach Öl. Mama frei → Police
  (Beweis 3) + Segeltuch; Segeltuch + Spannlack = Flicken; Riss nur mit Mama (hält die Leiter). Sieg, wenn Ventile, Mama, Flicken.
  Bilder heißen kiel5.jpg (nicht unten.jpg – das gehört zu Kap. 4). Playtest Kap. 1–5 fehlerfrei.
- 10.12.: Kap.-5-Bilder eingebaut (oben/mitte/kiel5, Nahansichten, Icons), Koordinaten angepasst. Zusätzliche
  Nahansicht `tafel_nah.jpg` (Szene 'tafel'): Symbole per SVG auf die 12 Plaketten, Gasanzeige im Fenster darunter;
  Griffe antippen → Ventiltafel-UI. Kap. 5 ohne Platzhalter, Playtest Kap. 1–5 fehlerfrei.
  Police-Icon: englisches Wort per Inpainting entfernt; Aufschrift kommt jetzt übersetzbar aus dem Spiel
  (Item-Feld `lbl`). Regel für neue Bilder: **keine Schrift im Bild**, Wörter legt das Spiel darüber.
- 11.12.: Nutzer-Feedback Kap. 5: Gasanzeige-Nahbild entfernt (Anzeige-Fläche zoomt jetzt auf 'tafel', Säulen im
  Fenster dort). Schrank: `schrank_leer.jpg` (retuschiert) nach dem Herausnehmen, `kiel5_offen.jpg` (Kiel mit offenem,
  leerem Schrank, zusammengesetzt) sobald offen. Neues `tuer_offen.jpg` vom Nutzer: Angeln links leer, Tür schwenkt
  auf der Schlossseite nach rechts auf (passt zum Rätsel). Kammer-Fläche angepasst.
  `mitte_offen.jpg` (Laufgang mit offener Tür) ab Mamas Befreiung; Türfläche dann 'tuer5b'.
  Nächstes: Kapitel 6 (Brücke, Finale, 2 Videos).
- 11.12. abends: **Kapitel 6** gebaut, mit Platzhaltern (`tools/aurora_platzhalter6.py`). 4 Wände im Kreis:
  west (Höhenruderrad, Höhenmesser) | nord (Fensterfront, Steuerrad mit Kette, Kompass) | ost (Ballast-Tafel, Telegraf) |
  sued (Kapitänskajüte). Panorama 1 = West|Nord, Panorama 2 = Ost|Süd. Varianten: nord6_frei (Kette ab), *_morgen
  (nach dem Durchbruch). Nahszenen kompass/hoehe/ballast/tele – Zahlen, Buchstaben und Bildzeichen per SVG.
  Steuerstand-UI (Kurs ±10, Tanks A–F, Telegraf 4 Kreis-Zeichen), Prüfung erst bei „Los!“ → Film durchbruch6.mp4.
  Beweismappe (Telegramm+Police, +Schlafpulver) unter der Kajütentür durch → Sieg, Endfilm landung6.mp4,
  endImg landung_end.jpg. Playtest Kap. 1–6 fehlerfrei. Prompts im Chat geliefert.
  Panoramen eingebaut (west6/nord6, ost6/sued6), Klickflächen gemessen. *_morgen der Innenwände per Skript
  (warmes Licht, Bullauge/Fensterrand mit Morgenhimmel übermalt). nord6_frei/nord6_morgen vorläufig Kopie von nord6 –
  Nutzer erstellt sie mit nord6.jpg als Referenz. Es fehlen noch: Nahbilder kompass/hoehe/ballast/tele, mappe.png,
  4 Video-Standbilder, 2 Videos.
- 15.12.: Alle Kap.-6-Bilder echt (nord6_frei/_morgen, 4 Nahansichten, mappe.png, durch_start/_end, landung_end).
  SVG-Lagen an die Nahbilder angepasst. landung6.mp4 echt (10 s, nur aus Bild 13, Untertitel angepasst).
  durchbruch6.mp4: endgültig selbst erzeugt (ffmpeg, 8 s): Kamerafahrt, Blitze, Überblendung durch_start → durch_end,
  Ton aus Rauschen (Regen, Donner, Brummen). Nutzer wollte kein Veo-Video mehr.
  Danach: Buch komplett – Endkontrolle auf dem Handy.
- Hinweis für spätere Videos: im Werkzeug ausdrücklich Hochformat 9:16 einstellen.
- Bekannt: Pfeile sitzen mittig am linken/rechten Rand – in den Bildern dort nichts Wichtiges platzieren.
