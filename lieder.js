// ============================================================
//  Flos Trainingslager – Inhalte
//  Pro Türchen: Titel, Tipp, Video, Liedtext, Fun Fact, Pfälzisch.
//
//  video:  { id: "YouTube-ID", hochkant: true }  – hochkant: true für Shorts
//  audio:  optional MP3 im Ordner "audio/", z. B. "audio/01.mp3"
//  text:   Liedtext zwischen den Backticks `...`
//  pfaelzisch.kurz: die richtige Antwort im Rätsel (kurz halten)
// ============================================================

window.KALENDER = {
  fuer: "Flo",                    // Name für die Urkunde
  start: "2026-12-04",            // Türchen 1 öffnet an diesem Tag
  anstoss: "2026-12-11T18:30",    // Anpfiff in Bielefeld
  spiel: "Arminia Bielefeld – 1. FC Kaiserslautern · SchücoArena",

  tueren: [
    {
      titel: "Schalalala Kaiserslautern",
      tipp: "Der perfekte Einstieg: kaum Text, viel Melodie. Einfach mitsummen, bis es von allein kommt.",
      video: { id: "cNb_fUrWqmI", hochkant: true },
      text: `Schalalalalalala Kaiserslautern`,
      funfact: "Bei der WM 1954 standen fünf Spieler des FCK im Weltmeister-Team – mehr als von jedem anderen Verein.",
      pfaelzisch: { wort: "Woi", kurz: "Wein", bedeutung: "Wein. Wird in der Pfalz gern als Schorle getrunken." }
    },
    {
      titel: "Hört ihr die Kurve schrein",
      tipp: "Ein Klassiker der Kurve – die letzte Zeile darf ruhig richtig laut werden.",
      video: { id: "gq6lVKl6nwk", hochkant: true },
      text: `Hört ihr die Kurve schrein,
alles für den Verein.
Wir lassen dich nie im Stich,
Lautern, ich liebe dich!`,
      funfact: "Das Stadion auf dem Betzenberg heißt seit 1985 Fritz-Walter-Stadion, benannt nach dem Weltmeister-Kapitän von 1954.",
      pfaelzisch: { wort: "Dubbeglas", kurz: "Schoppenglas mit Tupfen", bedeutung: "Das typische Pfälzer Schoppenglas mit den eingedrückten Punkten (Dubbe = Tupfen)." }
    },
    {
      titel: "Lautern allez",
      tipp: "Kurz, laut, endlos wiederholbar. Beim letzten „allez“ wird’s immer schneller.",
      video: { id: "G4BuHkF0AL0", hochkant: false },
      text: `Lautern allez, Lautern allez,
Lautern allez, allez, allez, allez!`,
      funfact: "1998 wurde der FCK unter Otto Rehhagel Deutscher Meister – als Aufsteiger. Das hat in der Bundesliga sonst niemand geschafft.",
      pfaelzisch: { wort: "Lautre", kurz: "Kaiserslautern", bedeutung: "So sagt der Pfälzer zu Kaiserslautern." }
    },
    {
      titel: "Deutscher Pokalsieger 1996",
      tipp: "Ein bisschen Selbstironie gehört dazu: 1996 den Pokal geholt – und trotzdem abgestiegen.",
      video: { id: "Kz1z3FpDUXw", hochkant: true },
      text: `Trotz der zweiten Liga,
deutscher Pokalsieger!
1996, FCK!`,
      funfact: "Seinen ersten DFB-Pokal holte der FCK 1990. Im Pokalfinale 1996 hieß der Gegner Karlsruher SC.",
      pfaelzisch: { wort: "ajo", kurz: "Ja / na klar", bedeutung: "„Ja“ bzw. „na klar“ – passt fast immer." }
    },
    {
      titel: "Forza FCK",
      tipp: "Rot-weiß-rot olé – hier gehen die Schals hoch.",
      video: { id: "TQzv4m6EXg8", hochkant: true },
      text: `Forza FCK,
rot weiß rot olé.
Mein Leben hab ich dir vermacht,
jeden Tag und jede Nacht.`,
      funfact: "Rekordspieler des FCK in der Bundesliga ist Werner Melzer mit 374 Einsätzen.",
      pfaelzisch: { wort: "ebbes", kurz: "Etwas", bedeutung: "Etwas. „Willscht ebbes trinke?“" }
    },
    {
      titel: "Ein Leben lang",
      tipp: "Das Treue-Lied – das singt der Gästeblock auch, wenn es mal nicht läuft.",
      video: { id: "fx-HyT7nuxc", hochkant: true },
      text: `Ein Leben lang
wollen wir zu dir stehen.
Bis der Tod uns trennt,
bis die Welt untergeht,
für immer FCK!`,
      funfact: "Trainer Torsten Lieberknecht ist ein echter Pfälzer aus Haßloch. Als Jugendspieler wurde er 1992 mit den A-Junioren des FCK Deutscher Meister – zusammen mit Thomas Hengen.",
      pfaelzisch: { wort: "Dummel dich!", kurz: "Beeil dich!", bedeutung: "Beeil dich! – nützlich, wenn der Zug zum Stadion gleich fährt." }
    },
    {
      titel: "Das Palzlied",
      tipp: "Das Palzlied zum Schluss – vor dem Anpfiff singt es das ganze Stadion. Mit Kalmit, Dahner Höh und ganz viel Heimatgefühl. Für Nordlichter die Königsdisziplin!",
      video: { id: "_IrQmwloi3M", hochkant: true },
      text: `Warscht du ämol uff de Kalmit odder uff de Dahner Heh?
Hoscht du ämol amme Herbschtag meuens die Newwel steige seh?
Bischt mol barfuss dursch die Wies gerennt oder unner Bäm
Disch blo hiegelet, die Are zu un äfach bloß geträmt? Des wär alles nix Besondres, sagscht du, un du mischt jetzt geh
Weil es geb außer de Palz jo a noch anneres zu seh
Sischer hoscht du rescht, wann du sagscht, dass ders annerschtwu a gfallt
Awwer annerschtwu is annerscht und halt net wie in de Palz.`,
      funfact: "Nach dem Umbau für die WM 2006 fasste das Fritz-Walter-Stadion 49.327 Zuschauer.",
      pfaelzisch: { wort: "annerschtwu", kurz: "Anderswo", bedeutung: "Anderswo. Und annerschtwu is annerscht – eben nicht wie in de Palz." }
    },
    {
      titel: "Spieltag! Das Betzelied",
      tipp: "Heute 18:30 in Bielefeld – und zum Abschluss die Hymne vom Betzenberg, 1978 geschrieben, Fritz Walter hatte die Idee. Beim Refrain „Olé Olé“ singt jeder mit. Im Gästeblock gibt der Vorsänger mit dem Megafon das Lied vor – einfach auf ihn achten und einsteigen. Darunter nochmal alle Lieder zum Durchhören. Auf geht’s, Lautern!",
      video: { id: "At2a074KXg4", hochkant: false },
      wiederholung: true,
      text: `Wenn am Wochenende die Massen,
in die Fußballstadien zieh'n,
da kann ich es nicht lassen,
mich zieht's zum Betze hin,
die Stimmung ist dort ganz famos,
wie kann's auch anders sein,
und geht das Spiel dann richtig los,
stimmen alle mit mir ein:

Olé Olé, Olé Ola,
der FCK ist wieder da!
Olé Olé, Olé Ola,
die roten Teufel sind ganz wunderbar!

Jeder Club ist uns willkommen,
jede Mannschaft gern geseh'n (außer Bayern),
doch die Punkte werden ihnen abgenommen,
bevor sie wieder nach Hause geh'n,
das war schon bei Fritz Walter so,
und wird nie anders sein,
der FCK wird niemals untergeh'n,
darauf stimmen alle ein:

Olé Olé, Olé Ola,
der FCK ist wieder da!
Olé Olé, Olé Ola,
die roten Teufel sind ganz wunderbar!

Läuft im Spiel mal nichts zusammen,
und es will und will nichts geh'n (so wie immer),
so woll'n wir doch geschlossen,
hinter uns'rer Mannschaft steh'n (so wie immer),
wenn am Schluss wir dann doch Sieger sind,
dann wird es allen klar,
solang's in Deutschland Fußball gibt,
gibt es auch den FCK!

Olé Olé, Olé Ola,
der FCK ist wieder da!
Olé Olé, Olé Ola,
die roten Teufel sind ganz wunderbar!`,
      funfact: "43 Pflichtspiele gab es bisher zwischen Bielefeld und dem FCK: 21 Siege für Lautern, nur 10 für die Arminia.",
      pfaelzisch: { wort: "Betze", kurz: "Der Betzenberg", bedeutung: "Der Betzenberg – Berg, Stadion und Heimat in einem Wort." }
    }
  ]
};
