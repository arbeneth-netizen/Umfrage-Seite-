// Sprachförderung (Deutsch) für "Wer fliegt?" – Format pro Zeile: Frage | Lösung | Erklärung
// Die Erklärung wird erst gezeigt, wenn die Runde vorbei ist.
const QUIZ_SPRACHE = {
  sprache: `
Groß oder klein? „das auto ist rot.“ – Welche Wörter schreibt man groß? | Das, Auto | Am Satzanfang schreibt man immer groß. „Auto“ ist ein Nomen (ein Ding) – Nomen schreibt man immer groß.
Groß oder klein? „ich gehe morgen in die schule.“ – Welche Wörter schreibt man groß? | Ich, Schule | „Ich“ steht am Satzanfang. „Schule“ ist ein Nomen. „morgen“ ist hier ein Zeitwort (Adverb) und wird kleingeschrieben.
Groß oder klein? „das laufen macht mir spaß.“ | Das, Laufen, Spaß | „Laufen“ ist hier ein Nomen, weil „das“ davorsteht (Nominalisierung). „Spaß“ ist ein Nomen.
Groß oder klein? „beim essen soll man nicht sprechen.“ | Beim, Essen | „beim“ = „bei dem“. Steht ein Artikel (auch versteckt in beim, zum, im) vor einem Verb, wird es zum Nomen: das Essen.
Groß oder klein? „wir haben viel gutes erlebt.“ | Wir, Gutes | Nach „viel, nichts, etwas, alles, wenig“ wird ein Adjektiv zum Nomen und großgeschrieben: viel Gutes, nichts Neues.
Groß oder klein? „ich wünsche dir alles gute!“ | Ich, Gute | Nach „alles“ wird das Adjektiv großgeschrieben: alles Gute, alles Liebe.
Groß oder klein? „hast du etwas neues gehört?“ | Hast, Neues | „etwas“ ist ein Signalwort. Danach wird das Adjektiv zum Nomen: etwas Neues.
Groß oder klein? „am montag habe ich sport.“ | Am, Montag, Sport | Wochentage sind Nomen und werden großgeschrieben. „Sport“ ist auch ein Nomen.
Groß oder klein? „ich komme montags immer zu spät.“ | Ich | „montags“ mit -s am Ende ist ein Adverb (= jeden Montag) und wird kleingeschrieben. „spät“ ist ein Adjektiv.
Groß oder klein? „heute abend gehen wir ins kino.“ | Heute, Abend, Kino | Nach „heute, gestern, morgen“ schreibt man die Tageszeit groß: heute Abend, gestern Morgen.
Groß oder klein? „abends lese ich gern.“ | Abends | „abends“ (mit -s) ist ein Adverb. Es wird nur großgeschrieben, weil es am Satzanfang steht.
Groß oder klein? „sie spricht gut deutsch.“ | Sie, Deutsch | Wenn „Deutsch“ die Sprache meint (was spricht sie? – Deutsch), schreibt man groß. Als Adjektiv (das deutsche Auto) klein.
Groß oder klein? „das ist ein deutsches auto.“ | Das, Auto | „deutsches“ ist hier ein Adjektiv (wie ist das Auto?) und wird kleingeschrieben. „Auto“ ist ein Nomen.
Groß oder klein? „mein freund kommt aus der türkei.“ | Mein, Freund, Türkei | Ländernamen sind Nomen und werden großgeschrieben. „Freund“ ist ein Nomen.
Groß oder klein? „die kinder spielen im garten.“ | Die, Kinder, Garten | Nomen (Lebewesen, Dinge, Orte) schreibt man groß: Kinder, Garten.
Groß oder klein? „meine freundschaft mit ihr ist stark.“ | Meine, Freundschaft | Wörter mit -schaft, -heit, -keit, -ung, -nis sind immer Nomen und werden großgeschrieben.
Groß oder klein? „die freiheit ist wichtig.“ | Die, Freiheit | Wörter mit der Endung -heit sind Nomen: die Freiheit, die Gesundheit.
Groß oder klein? „ich habe keine ahnung.“ | Ich, Ahnung | „Ahnung“ ist ein Nomen (man kann „die“ davorsetzen: die Ahnung).
Groß oder klein? „wir fahren mit dem fahrrad.“ | Wir, Fahrrad | „Fahrrad“ ist ein Nomen. Probe: Kann man einen Artikel (der, die, das) davorsetzen? Dann ist es ein Nomen.
Groß oder klein? „ich habe angst vor hunden.“ | Ich, Angst, Hunden | „Angst“ ist hier ein Nomen. Nur in „mir ist angst“ würde man es kleinschreiben. „Hunden“ ist ein Nomen.
Groß oder klein? „können sie mir bitte helfen?“ (höflich) | Können, Sie | Die höfliche Anrede „Sie, Ihnen, Ihr“ schreibt man immer groß.
Groß oder klein? „kommst du heute zu mir?“ | Kommst | „du“ schreibt man normalerweise klein. Nur in Briefen darf man „Du“ auch großschreiben.
Groß oder klein? „das schöne an ferien ist das ausschlafen.“ | Das, Schöne, Ferien, Ausschlafen | „das Schöne“ und „das Ausschlafen“ sind durch den Artikel zu Nomen geworden. „Ferien“ ist ein Nomen.
Groß oder klein? „er ist der schnellste in der klasse.“ | Er, Schnellste, Klasse | „der Schnellste“ ist ein nominalisiertes Adjektiv (mit Artikel) und wird großgeschrieben.
Groß oder klein? „sie läuft am schnellsten.“ | Sie | „am schnellsten“ (Superlativ mit „am“) wird kleingeschrieben, weil man fragen kann: Wie läuft sie? – am schnellsten.
Groß oder klein? „zum lernen brauche ich ruhe.“ | Zum, Lernen, Ruhe | „zum“ = „zu dem“. Danach wird das Verb zum Nomen: zum Lernen. „Ruhe“ ist ein Nomen.
Groß oder klein? „ich gehe jetzt schlafen.“ | Ich | „schlafen“ ist hier ein Verb (ohne Artikel davor). „jetzt“ ist ein Adverb.
Groß oder klein? „beim schwimmen ist mir kalt.“ | Beim, Schwimmen | „beim“ = „bei dem“ → das Schwimmen ist ein Nomen. „kalt“ ist ein Adjektiv.
Groß oder klein? „im allgemeinen bin ich zufrieden.“ | Im, Allgemeinen | Feste Wendung: „im Allgemeinen“ schreibt man groß, weil „im“ (in dem) einen Artikel enthält.
Groß oder klein? „ich habe nichts besonderes vor.“ | Ich, Besonderes | Nach „nichts“ wird das Adjektiv zum Nomen: nichts Besonderes.
Groß oder klein? „sie hat blaue augen.“ | Sie, Augen | „blaue“ ist ein Adjektiv (wie sind die Augen?) – klein. „Augen“ ist ein Nomen – groß.
Groß oder klein? „das blau des himmels ist schön.“ | Das, Blau, Himmels | Mit Artikel wird die Farbe zum Nomen: das Blau. „Himmels“ ist ein Nomen.
Groß oder klein? „ich habe drei geschwister.“ | Ich, Geschwister | Zahlen wie „drei“ schreibt man klein. „Geschwister“ ist ein Nomen.
Groß oder klein? „er hat in mathe eine drei bekommen.“ | Er, Mathe, Drei | Als Note ist „die Drei“ ein Nomen und wird großgeschrieben. Schulfächer sind Nomen.
Groß oder klein? „der erste und der letzte bekommen einen preis.“ | Der, Erste, Letzte, Preis | Mit Artikel werden „erste“ und „letzte“ zu Nomen: der Erste, der Letzte.
Groß oder klein? „vielen dank für ihre hilfe!“ (höflich) | Vielen, Dank, Ihre, Hilfe | „Dank“ und „Hilfe“ sind Nomen. „Ihre“ ist die höfliche Anrede und wird großgeschrieben.
Welches Wort ist richtig geschrieben: „die Mutter“ oder „die mutter“? | die Mutter | „Mutter“ ist ein Nomen (Person). Nomen schreibt man im Deutschen immer groß.
Was schreibt man immer groß im Deutschen? (drei Beispiele) | Satzanfang, Nomen, Eigennamen (und höfliche Anrede Sie) | Groß schreibt man: den Satzanfang, alle Nomen (der Tisch), Namen (Anna, Berlin) und die höfliche Anrede (Sie, Ihnen).
Wie erkennt man ein Nomen? (ein Trick) | Man kann einen Artikel davorsetzen (der, die, das, ein, eine) | Wenn „der, die, das“ oder „ein/eine“ davor passt, ist es meistens ein Nomen: der Baum, die Freude.
Welche Endungen zeigen fast immer ein Nomen? (drei Beispiele) | -ung, -heit, -keit, -schaft, -nis, -tum | Diese Nachsilben machen ein Nomen: Zeitung, Gesundheit, Freundlichkeit, Mannschaft, Ergebnis, Reichtum.
Welcher Artikel ist richtig: der, die oder das „Tisch“? | der Tisch | Tisch ist maskulin (männlich). Lerne Nomen immer mit Artikel: der Tisch, die Tische.
Welcher Artikel ist richtig: der, die oder das „Lampe“? | die Lampe | Viele Nomen mit -e am Ende sind feminin: die Lampe, die Tasche, die Blume.
Welcher Artikel ist richtig: der, die oder das „Buch“? | das Buch | Buch ist neutral (sächlich). Plural: die Bücher.
Welcher Artikel ist richtig: der, die oder das „Mädchen“? | das Mädchen | Wörter mit -chen und -lein sind immer neutral, auch bei Personen: das Mädchen, das Brötchen, das Fräulein.
Welcher Artikel ist richtig: der, die oder das „Zeitung“? | die Zeitung | Alle Nomen mit -ung sind feminin: die Zeitung, die Wohnung, die Übung.
Welcher Artikel ist richtig: der, die oder das „Freiheit“? | die Freiheit | Nomen mit -heit und -keit sind immer feminin: die Freiheit, die Möglichkeit.
Welcher Artikel ist richtig: der, die oder das „Lehrer“? | der Lehrer | Viele Berufe/Personen mit -er sind maskulin: der Lehrer, der Bäcker. Weiblich: die Lehrerin.
Welcher Artikel ist richtig: der, die oder das „Wetter“? | das Wetter | Nicht alle Wörter mit -er sind maskulin: das Wetter, das Fenster, das Messer, das Zimmer.
Welcher Artikel ist richtig: der, die oder das „Sonne“? | die Sonne | Die Sonne ist feminin, der Mond maskulin. In anderen Sprachen ist es oft umgekehrt!
Welcher Artikel ist richtig: der, die oder das „Mond“? | der Mond | Der Mond ist maskulin. Merke: die Sonne, der Mond, die Sterne (Plural).
Welcher Artikel ist richtig: der, die oder das „Handy“? | das Handy | Das Handy ist neutral. Viele neue Wörter aus dem Englischen sind neutral: das Handy, das Internet, das Video.
Welcher Artikel ist richtig: der, die oder das „Auto“? | das Auto | Das Auto ist neutral. Plural: die Autos.
Welcher Artikel ist richtig: der, die oder das „Montag“? | der Montag | Alle Wochentage, Monate und Jahreszeiten sind maskulin: der Montag, der Mai, der Sommer.
Welcher Artikel ist richtig: der, die oder das „Winter“? | der Winter | Jahreszeiten sind maskulin: der Frühling, der Sommer, der Herbst, der Winter.
Welcher Artikel ist richtig: der, die oder das „Schwimmen“? | das Schwimmen | Wird ein Verb zum Nomen, ist es immer neutral: das Schwimmen, das Lesen, das Essen.
Welcher Artikel ist richtig: der, die oder das „Freundschaft“? | die Freundschaft | Nomen mit -schaft sind feminin: die Freundschaft, die Mannschaft.
Welcher Artikel ist richtig: der, die oder das „Ergebnis“? | das Ergebnis | Viele Nomen mit -nis sind neutral: das Ergebnis, das Zeugnis, das Geheimnis. (Aber: die Erlaubnis.)
Welcher Artikel ist richtig: der, die oder das „Information“? | die Information | Nomen mit -tion sind immer feminin: die Information, die Station, die Nation.
Welcher Artikel ist richtig: der, die oder das „Apfel“? | der Apfel | Der Apfel ist maskulin. Plural: die Äpfel (mit Umlaut).
Welcher Artikel ist richtig: der, die oder das „Butter“? | die Butter | Die Butter ist feminin. (In der Schweiz sagt man manchmal „der Butter“.)
Welcher Artikel ist richtig: der, die oder das „Kind“? | das Kind | Das Kind ist neutral. Plural: die Kinder.
Welcher Artikel ist richtig: der, die oder das „Schule“? | die Schule | Die Schule ist feminin (Endung -e).
Welcher Artikel ist richtig: der, die oder das „Fußball“? | der Fußball | Bei zusammengesetzten Wörtern bestimmt das letzte Wort den Artikel: der Fuß + der Ball = der Fußball.
Welcher Artikel ist richtig: „Haustür“? | die Haustür | Das letzte Wort bestimmt den Artikel: das Haus + die Tür = die Haustür.
Welcher Artikel ist richtig: „Schultasche“? | die Schultasche | Das letzte Wort bestimmt: die Schule + die Tasche = die Tasche → die Schultasche.
Welcher Artikel ist richtig: „Kinderzimmer“? | das Kinderzimmer | Das letzte Wort bestimmt den Artikel: das Zimmer → das Kinderzimmer.
Welcher Artikel ist richtig: „Geburtstagskuchen“? | der Geburtstagskuchen | Das letzte Wort bestimmt den Artikel: der Kuchen → der Geburtstagskuchen.
Welcher Artikel steht im Plural immer? | die | Im Plural ist der bestimmte Artikel immer „die“, egal ob der, die oder das: die Tische, die Lampen, die Bücher.
Was ist der Plural von „das Kind“? | die Kinder | Viele neutrale Wörter bilden den Plural mit -er: Kind – Kinder, Bild – Bilder.
Was ist der Plural von „der Apfel“? | die Äpfel | Manche Wörter bekommen im Plural nur einen Umlaut (a → ä): Apfel – Äpfel, Vater – Väter.
Was ist der Plural von „das Haus“? | die Häuser | Plural mit -er und Umlaut: Haus – Häuser, Buch – Bücher.
Was ist der Plural von „die Frau“? | die Frauen | Viele feminine Wörter bilden den Plural mit -en oder -n: Frau – Frauen, Lampe – Lampen.
Was ist der Plural von „der Tisch“? | die Tische | Viele maskuline Wörter bekommen im Plural -e: Tisch – Tische, Hund – Hunde.
Was ist der Plural von „die Hand“? | die Hände | Plural mit -e und Umlaut: Hand – Hände, Stadt – Städte.
Was ist der Plural von „das Auto“? | die Autos | Wörter auf -o, -a oder aus dem Englischen bekommen oft -s: Auto – Autos, Kino – Kinos, Handy – Handys.
Was ist der Plural von „der Lehrer“? | die Lehrer | Maskuline Wörter mit -er bleiben im Plural oft gleich: der Lehrer – die Lehrer. Nur der Artikel ändert sich.
Was ist der Plural von „die Lehrerin“? | die Lehrerinnen | Wörter mit -in bekommen im Plural -nen (doppeltes n!): Lehrerin – Lehrerinnen.
Was ist der Plural von „der Bruder“? | die Brüder | Plural nur mit Umlaut: Bruder – Brüder, Mutter – Mütter.
Was ist der Plural von „das Zimmer“? | die Zimmer | Wörter mit -er, -el, -en bleiben im Plural oft gleich: das Zimmer – die Zimmer.
Was ist der Plural von „der Baum“? | die Bäume | Plural mit -e und Umlaut (au → äu): Baum – Bäume, Traum – Träume.
Was ist der Plural von „die Nacht“? | die Nächte | Plural mit -e und Umlaut: Nacht – Nächte.
Was ist der Plural von „das Museum“? | die Museen | Fremdwörter auf -um bekommen oft -en: Museum – Museen, Gymnasium – Gymnasien.
Was ist der Singular von „die Eltern“? | Gibt es nicht (nur Plural) – man sagt „ein Elternteil“ | „Eltern“ gibt es nur im Plural. Für eine Person sagt man „der Elternteil“, „die Mutter“ oder „der Vater“.
Welches Wort gibt es nur im Singular: „Milch“ oder „Tasse“? | Milch | Stoffe wie Milch, Zucker, Wasser zählt man nicht. Man sagt „eine Tasse Milch“, nicht „zwei Milche“.
Welche vier Fälle (Kasus) gibt es im Deutschen? | Nominativ, Genitiv, Dativ, Akkusativ | Es gibt vier Fälle (Kasus). Man findet sie mit Fragen: Wer/Was? Wessen? Wem? Wen/Was?
Mit welcher Frage findet man den Nominativ? | Wer oder was? | Der Nominativ ist das Subjekt: „Der Hund bellt.“ – Wer bellt? Der Hund.
Mit welcher Frage findet man den Akkusativ? | Wen oder was? | „Ich sehe den Hund.“ – Wen sehe ich? Den Hund. Im Akkusativ wird „der“ zu „den“.
Mit welcher Frage findet man den Dativ? | Wem? | „Ich helfe dem Mann.“ – Wem helfe ich? Dem Mann.
Mit welcher Frage findet man den Genitiv? | Wessen? | „Das ist das Auto des Vaters.“ – Wessen Auto? Des Vaters.
Ergänze: „Ich sehe … Hund.“ (der) | den | „sehen“ braucht den Akkusativ (Wen sehe ich?). Maskulin im Akkusativ: der → den.
Ergänze: „Ich helfe … Frau.“ (die) | der | „helfen“ braucht immer den Dativ (Wem helfe ich?). Feminin im Dativ: die → der.
Ergänze: „Ich gebe … Kind ein Eis.“ (das) | dem | Wem gebe ich das Eis? Dem Kind → Dativ. Neutral im Dativ: das → dem.
Ergänze: „Ich danke … Lehrer.“ (der) | dem | „danken“ braucht den Dativ: Wem danke ich? Dem Lehrer.
Ergänze: „Ich kaufe … Apfel.“ (ein) | einen | „kaufen“ braucht den Akkusativ: Was kaufe ich? Einen Apfel. Maskulin: ein → einen.
Ergänze: „Ich habe … Bruder.“ (ein) | einen | „haben“ braucht den Akkusativ. Maskulin: ein → einen. Feminin bleibt: eine Schwester.
Ergänze: „Ich habe … Schwester.“ (eine) | eine | Feminin ändert sich im Akkusativ nicht: die → die, eine → eine. Nur maskulin ändert sich (der → den).
Ergänze: „Das gehört … Mann.“ (der) | dem | „gehören“ braucht den Dativ: Wem gehört das? Dem Mann.
Ergänze: „Das Handy … Lehrerin ist neu.“ (die) | der | Genitiv (Wessen Handy?) – feminin: die → der. Das Handy der Lehrerin.
Ergänze: „Das Fahrrad … Jungen ist kaputt.“ (der) | des | Genitiv maskulin: der → des. Oft kommt -s oder -n ans Nomen: des Jungen, des Vaters.
Wie lautet der Artikel „der“ im Dativ? | dem | der (Nominativ) – den (Akkusativ) – dem (Dativ) – des (Genitiv).
Wie lautet der Artikel „die“ (Singular) im Dativ? | der | Feminin: die (Nom.) – die (Akk.) – der (Dativ) – der (Genitiv).
Wie lautet der Artikel „die“ (Plural) im Dativ? | den (+ -n am Nomen) | Im Dativ Plural heißt es „den“, und das Nomen bekommt meistens ein -n: mit den Kindern.
Ergänze: „Ich spiele mit … Kindern.“ (die, Plural) | den | „mit“ braucht den Dativ. Dativ Plural: die → den, und das Nomen bekommt -n: den Kindern.
Welchen Fall braucht die Präposition „mit“? | Dativ | „mit“ steht immer mit Dativ: mit dem Bus, mit der Freundin, mit den Eltern.
Welchen Fall braucht die Präposition „für“? | Akkusativ | „für“ steht immer mit Akkusativ: für den Vater, für dich.
Welchen Fall braucht die Präposition „ohne“? | Akkusativ | „ohne“ steht immer mit Akkusativ: ohne den Schlüssel, ohne mich.
Welchen Fall braucht die Präposition „von“? | Dativ | „von“ steht immer mit Dativ: von dem (vom) Lehrer, von der Schule.
Welchen Fall braucht die Präposition „zu“? | Dativ | „zu“ steht immer mit Dativ: zu dem (zum) Arzt, zu der (zur) Schule.
Welchen Fall braucht die Präposition „durch“? | Akkusativ | „durch“ steht mit Akkusativ: durch den Park, durch die Stadt.
Welchen Fall braucht die Präposition „bei“? | Dativ | „bei“ steht mit Dativ: bei dem (beim) Arzt, bei meiner Oma.
Welchen Fall braucht die Präposition „aus“? | Dativ | „aus“ steht mit Dativ: aus dem Haus, aus der Türkei.
Welchen Fall braucht die Präposition „gegen“? | Akkusativ | „gegen“ steht mit Akkusativ: gegen den Baum, gegen die Regel.
Welchen Fall braucht die Präposition „nach“? | Dativ | „nach“ steht mit Dativ: nach dem Essen, nach der Schule.
Nenne die Präpositionen, die immer den Akkusativ brauchen (Merkwort „durch, für, …“). | durch, für, gegen, ohne, um (bis, entlang) | Merksatz: „DOGFU“ – durch, ohne, gegen, für, um. Danach steht immer der Akkusativ.
Nenne Präpositionen, die immer den Dativ brauchen. | aus, bei, mit, nach, seit, von, zu (gegenüber) | Merksatz: „aus, bei, mit, nach, seit, von, zu – mit dem Dativ fährst du.“
Was sind Wechselpräpositionen? | Präpositionen mit Dativ (Wo?) oder Akkusativ (Wohin?) | in, an, auf, über, unter, vor, hinter, neben, zwischen: Wo? → Dativ (im Zimmer). Wohin? → Akkusativ (ins Zimmer).
Ergänze: „Das Buch liegt auf … Tisch.“ (der) | dem | Wo liegt das Buch? → Ort, keine Bewegung → Dativ: auf dem Tisch.
Ergänze: „Ich lege das Buch auf … Tisch.“ (der) | den | Wohin lege ich das Buch? → Bewegung/Richtung → Akkusativ: auf den Tisch.
Ergänze: „Ich gehe in … Schule.“ (die) | die | Wohin gehe ich? → Akkusativ. Feminin bleibt: in die Schule.
Ergänze: „Ich bin in … Schule.“ (die) | der | Wo bin ich? → Dativ. Feminin im Dativ: die → der. In der Schule.
Ergänze: „Das Bild hängt an … Wand.“ (die) | der | Wo hängt das Bild? → Dativ: an der Wand.
Ergänze: „Ich hänge das Bild an … Wand.“ (die) | die | Wohin hänge ich das Bild? → Akkusativ: an die Wand.
Ergänze: „Die Katze schläft unter … Bett.“ (das) | dem | Wo schläft die Katze? → Dativ. Neutral im Dativ: das → dem.
Wofür steht „im“? | in dem | „im“ ist kurz für „in dem“: im Haus = in dem Haus (Dativ).
Wofür steht „ins“? | in das | „ins“ ist kurz für „in das“: ins Kino = in das Kino (Akkusativ, Wohin?).
Wofür steht „zum“? | zu dem | „zum“ = zu dem (maskulin/neutral): zum Arzt, zum Bahnhof.
Wofür steht „zur“? | zu der | „zur“ = zu der (feminin): zur Schule, zur Arbeit.
Wofür steht „vom“? | von dem | „vom“ = von dem: vom Lehrer, vom Bahnhof.
Wofür steht „am“? | an dem | „am“ = an dem: am Montag, am Fenster.
Was ist richtig: „Ich fahre zu Hause“ oder „Ich fahre nach Hause“? | Ich fahre nach Hause | „nach Hause“ = Richtung (Wohin?). „zu Hause“ = Ort (Wo?): Ich bin zu Hause.
Was ist richtig: „Ich bin nach Hause“ oder „Ich bin zu Hause“? | Ich bin zu Hause | Wo bin ich? → zu Hause. Wohin gehe ich? → nach Hause.
Was ist richtig: „Ich fahre nach Berlin“ oder „Ich fahre zu Berlin“? | nach Berlin | Bei Städten und Ländern ohne Artikel sagt man „nach“: nach Berlin, nach Italien.
Was ist richtig: „Ich fahre nach die Türkei“ oder „Ich fahre in die Türkei“? | in die Türkei | Länder mit Artikel (die Türkei, die Schweiz, die USA) benutzen „in“: in die Türkei.
Was ist richtig: „Ich gehe zum Arzt“ oder „Ich gehe nach Arzt“? | Ich gehe zum Arzt | Zu Personen und Orten wie Arzt, Bäcker, Bahnhof geht man „zu“: zum Arzt, zur Oma.
Was ist richtig: „Ich wohne in Hamburg“ oder „Ich wohne nach Hamburg“? | in Hamburg | Wo wohne ich? → Ort → in Hamburg. „nach“ nur für Richtung.
Was ist richtig: „Ich komme von der Türkei“ oder „Ich komme aus der Türkei“? | aus der Türkei | Herkunft (woher?) drückt man mit „aus“ aus: Ich komme aus der Türkei, aus Syrien.
Konjugiere „sein“ für „ich“. | ich bin | sein ist unregelmäßig: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie sind.
Konjugiere „sein“ für „ihr“. | ihr seid | „ihr seid“ (mit d) ist das Verb sein. „seit“ (mit t) bedeutet Zeit: seit gestern.
Konjugiere „haben“ für „du“. | du hast | haben: ich habe, du hast, er hat, wir haben, ihr habt, sie haben.
Konjugiere „haben“ für „er“. | er hat | haben ist unregelmäßig: er hat (nicht „er habt“).
Konjugiere „gehen“ für „du“. | du gehst | Bei „du“ endet das Verb fast immer auf -st: du gehst, du spielst, du lernst.
Konjugiere „spielen“ für „er“. | er spielt | Bei „er, sie, es“ endet das Verb auf -t: er spielt, sie lernt.
Konjugiere „spielen“ für „ihr“. | ihr spielt | Bei „ihr“ endet das Verb auf -t: ihr spielt, ihr lernt.
Konjugiere „fahren“ für „du“. | du fährst | Manche Verben bekommen bei du und er einen Umlaut: fahren → du fährst, er fährt.
Konjugiere „lesen“ für „er“. | er liest | Bei manchen Verben wird e zu ie: lesen → du liest, er liest.
Konjugiere „essen“ für „du“. | du isst | Bei manchen Verben wird e zu i: essen → du isst, er isst. (sprechen → du sprichst)
Konjugiere „sprechen“ für „er“. | er spricht | e → i: sprechen → du sprichst, er spricht.
Konjugiere „nehmen“ für „du“. | du nimmst | nehmen ist unregelmäßig: ich nehme, du nimmst, er nimmt.
Konjugiere „wissen“ für „ich“. | ich weiß | wissen: ich weiß, du weißt, er weiß, wir wissen.
Konjugiere „werden“ für „du“. | du wirst | werden: ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden.
Konjugiere „arbeiten“ für „er“. | er arbeitet | Endet der Stamm auf -t oder -d, kommt ein e dazu: er arbeitet, du findest.
Konjugiere „tanzen“ für „du“. | du tanzt | Endet der Stamm auf -s, -z, -ß, bekommt „du“ nur ein -t: du tanzt, du heißt.
Konjugiere „heißen“ für „du“. | du heißt | „du heißt“ – nur -t, weil der Stamm schon auf ß endet.
Konjugiere „können“ für „ich“. | ich kann | Modalverben haben bei ich und er dieselbe Form ohne Endung: ich kann, er kann.
Konjugiere „müssen“ für „er“. | er muss | Modalverb: ich muss, du musst, er muss (ohne -t!).
Konjugiere „wollen“ für „du“. | du willst | wollen: ich will, du willst, er will, wir wollen.
Konjugiere „dürfen“ für „ich“. | ich darf | dürfen: ich darf, du darfst, er darf, wir dürfen.
Konjugiere „mögen“ für „er“. | er mag | mögen: ich mag, du magst, er mag. Höflich: ich möchte.
Was ist der Unterschied: „Ich mag Pizza“ und „Ich möchte Pizza“? | mag = gern haben; möchte = jetzt haben wollen (höflich) | „Ich mag Pizza“ heißt: Pizza schmeckt mir allgemein. „Ich möchte Pizza“ heißt: Ich will jetzt eine Pizza.
Was bedeutet das Modalverb „dürfen“? | Erlaubnis haben | „Ich darf ins Kino“ = Es ist mir erlaubt. „Ich darf nicht“ = Es ist verboten.
Was bedeutet das Modalverb „müssen“? | Etwas ist notwendig/Pflicht | „Ich muss lernen“ = Es ist nötig. „Ich muss nicht“ = Es ist nicht nötig (aber erlaubt).
Was ist der Unterschied: „Du musst nicht kommen“ und „Du darfst nicht kommen“? | musst nicht = nicht nötig; darfst nicht = verboten | „nicht müssen“ heißt: keine Pflicht. „nicht dürfen“ heißt: Es ist verboten.
Wo steht das zweite Verb bei Modalverben? „Ich kann … (schwimmen) gut.“ | Am Ende: „Ich kann gut schwimmen.“ | Mit Modalverb steht das Modalverb auf Position 2 und das zweite Verb im Infinitiv ganz am Ende.
Wo steht das Verb im normalen Aussagesatz? | Auf Position 2 | Im Hauptsatz steht das konjugierte Verb immer an zweiter Stelle: „Ich spiele heute Fußball.“ / „Heute spiele ich Fußball.“
Was ist richtig: „Heute ich spiele Fußball“ oder „Heute spiele ich Fußball“? | Heute spiele ich Fußball | Das Verb muss auf Position 2 bleiben. Steht „heute“ vorne, kommt das Subjekt hinter das Verb.
Was ist richtig: „Morgen wir fahren nach Berlin“ oder „Morgen fahren wir nach Berlin“? | Morgen fahren wir nach Berlin | Verb auf Position 2 – auch wenn ein anderes Satzglied vorne steht (Inversion).
Wo steht das Verb in einer Ja/Nein-Frage? | Auf Position 1 | Bei Ja/Nein-Fragen steht das Verb vorne: „Kommst du mit?“ „Hast du Hunger?“
Wo steht das Verb in einer W-Frage? | Auf Position 2 (nach dem W-Wort) | „Wo wohnst du?“ – erst das W-Wort, dann das Verb, dann das Subjekt.
Wo steht das Verb im Nebensatz mit „weil“? | Am Ende | Nach „weil, dass, wenn, ob, obwohl“ steht das konjugierte Verb am Ende: „…, weil ich müde bin.“
Was ist richtig: „Ich bleibe zu Hause, weil ich bin krank“ oder „…, weil ich krank bin“? | …, weil ich krank bin | Im weil-Satz geht das Verb ans Ende.
Was ist richtig: „Ich bleibe zu Hause, denn ich bin krank“ oder „…, denn ich krank bin“? | …, denn ich bin krank | Nach „denn“ bleibt das Verb auf Position 2 (Hauptsatz). Nur nach „weil“ geht es ans Ende.
Was ist der Unterschied zwischen „weil“ und „denn“? | Gleiche Bedeutung, aber: weil → Verb am Ende; denn → Verb auf Position 2 | Beide geben einen Grund an. „weil“ leitet einen Nebensatz ein, „denn“ einen Hauptsatz.
Bilde einen Satz mit „dass“: „Ich weiß. Du hast recht.“ | Ich weiß, dass du recht hast. | Im dass-Satz steht das Verb am Ende. Vor „dass“ steht ein Komma.
Bilde einen Satz mit „wenn“: „Es regnet. Ich bleibe zu Hause.“ | Wenn es regnet, bleibe ich zu Hause. | Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem Verb: „…, bleibe ich …“.
Was ist der Unterschied zwischen „wenn“ und „als“ in der Vergangenheit? | als = einmal in der Vergangenheit; wenn = immer wieder | „Als ich klein war, …“ (einmalig). „Immer wenn ich krank war, …“ (wiederholt).
Was ist richtig: „Wenn ich 10 war, zog ich um“ oder „Als ich 10 war, zog ich um“? | Als ich 10 war … | Für ein einmaliges Ereignis in der Vergangenheit benutzt man „als“.
Was bedeutet „ob“? Beispiel: „Ich weiß nicht, ob er kommt.“ | „ob“ leitet eine indirekte Ja/Nein-Frage ein | Direkte Frage: „Kommt er?“ → Indirekt: „Ich weiß nicht, ob er kommt.“
Was ist ein trennbares Verb? Beispiel „aufstehen“ | Das Verb teilt sich: „Ich stehe um 7 Uhr auf.“ | Bei trennbaren Verben geht die Vorsilbe (auf-, an-, mit-, ein-) ans Satzende.
Bilde den Satz: „ich / anrufen / dich / morgen“ | Ich rufe dich morgen an. | „anrufen“ ist trennbar: „rufe“ auf Position 2, „an“ ganz am Ende.
Bilde den Satz: „wir / einkaufen / heute“ | Wir kaufen heute ein. | „einkaufen“ ist trennbar: kaufen … ein.
Bilde den Satz: „der Film / anfangen / um 8 Uhr“ | Der Film fängt um 8 Uhr an. | „anfangen“ ist trennbar und unregelmäßig: er fängt … an.
Ist „verstehen“ ein trennbares Verb? | Nein | Vorsilben wie ver-, be-, er-, ent-, zer-, ge- sind nicht trennbar: Ich verstehe dich.
Ist „mitkommen“ ein trennbares Verb? | Ja: „Kommst du mit?“ | „mit-“ ist trennbar. Die Vorsilbe geht ans Ende.
Wie lautet das Partizip II von „machen“? | gemacht | Regelmäßige Verben: ge- + Stamm + -t: machen → gemacht, spielen → gespielt.
Wie lautet das Partizip II von „gehen“? | gegangen | Unregelmäßige Verben enden oft auf -en und ändern den Vokal: gehen → gegangen.
Wie lautet das Partizip II von „essen“? | gegessen | essen → gegessen (unregelmäßig).
Wie lautet das Partizip II von „schreiben“? | geschrieben | schreiben → geschrieben (ei → ie).
Wie lautet das Partizip II von „trinken“? | getrunken | trinken → getrunken (i → u).
Wie lautet das Partizip II von „sehen“? | gesehen | sehen → gesehen.
Wie lautet das Partizip II von „kommen“? | gekommen | kommen → gekommen. Perfekt mit „sein“: Ich bin gekommen.
Partizip II: „Ich habe dir etwas … (bringen).“ | gebracht | bringen → gebracht (gemischtes Verb). Nicht „gebringt“!
Wie lautet das Partizip II von „denken“? | gedacht | denken → gedacht (gemischtes Verb).
Wie lautet das Partizip II von „verstehen“? | verstanden | Verben mit ver-, be-, er- bekommen kein ge-: verstehen → verstanden, bezahlen → bezahlt.
Wie lautet das Partizip II von „telefonieren“? | telefoniert | Verben auf -ieren bekommen kein ge-: telefonieren → telefoniert, studieren → studiert.
Wie lautet das Partizip II von „aufstehen“? | aufgestanden | Bei trennbaren Verben steht ge- in der Mitte: auf-ge-standen, ein-ge-kauft.
Wie lautet das Partizip II von „einkaufen“? | eingekauft | trennbar: ein + ge + kauft.
Perfekt mit „haben“ oder „sein“? „Ich … nach Hause gegangen.“ | bin | Bei Bewegung von A nach B nimmt man „sein“: Ich bin gegangen, gefahren, geflogen.
Perfekt mit „haben“ oder „sein“? „Ich … eine Pizza gegessen.“ | habe | Die meisten Verben bilden das Perfekt mit „haben“.
Perfekt mit „haben“ oder „sein“? „Er … eingeschlafen.“ | ist | Bei Veränderung eines Zustands nimmt man „sein“: einschlafen, aufwachen, sterben, werden.
Perfekt mit „haben“ oder „sein“? „Wir … zu Hause geblieben.“ | sind | „bleiben“ und „sein“ bilden das Perfekt immer mit „sein“: Ich bin geblieben, ich bin gewesen.
Perfekt mit „haben“ oder „sein“? „Sie … gestern Fußball gespielt.“ | hat | „spielen“ ist keine Ortsveränderung → Perfekt mit „haben“.
Perfekt mit „haben“ oder „sein“? „Ich … mit dem Bus gefahren.“ | bin | fahren = Bewegung von A nach B → sein.
Perfekt mit „haben“ oder „sein“? „Was … passiert?“ | ist | „passieren“ bildet das Perfekt mit „sein“: Was ist passiert?
Bilde das Perfekt: „Ich lerne Deutsch.“ | Ich habe Deutsch gelernt. | Perfekt = haben/sein (Position 2) + Partizip II (am Ende).
Bilde das Perfekt: „Wir fahren nach Köln.“ | Wir sind nach Köln gefahren. | Bewegung → sein + gefahren.
Bilde das Perfekt: „Er schläft lange.“ | Er hat lange geschlafen. | schlafen = keine Bewegung → haben + geschlafen.
Wie lautet das Präteritum von „sein“ für „ich“? | ich war | Präteritum von sein: ich war, du warst, er war, wir waren.
Wie lautet das Präteritum von „haben“ für „ich“? | ich hatte | Präteritum von haben: ich hatte, du hattest, er hatte.
Wie lautet das Präteritum von „gehen“ für „er“? | er ging | gehen → ging (unregelmäßig).
Wie lautet das Präteritum von „kommen“ für „ich“? | ich kam | kommen → kam.
Wie lautet das Präteritum von „sagen“ für „er“? | er sagte | Regelmäßige Verben bekommen -te: sagen → sagte, spielen → spielte.
Wie lautet das Präteritum von „können“ für „ich“? | ich konnte | Modalverben im Präteritum: konnte, musste, wollte, durfte (ohne Umlaut!).
Welche Zeitform benutzt man beim Sprechen meistens für die Vergangenheit? | Perfekt | Beim Sprechen sagt man meistens „Ich habe gegessen“. In Büchern und Geschichten benutzt man oft das Präteritum („Ich aß“).
Wie bildet man das Futur? „Ich … morgen lernen.“ | werde | Futur I = werden + Infinitiv am Ende: Ich werde morgen lernen.
Wie bildet man den Imperativ (Befehl) von „kommen“ für „du“? | Komm! | Imperativ du: Verbstamm ohne -st und ohne „du“: du kommst → Komm!
Wie bildet man den Imperativ von „lesen“ für „du“? | Lies! | Bei e → ie oder e → i bleibt der Vokal: du liest → Lies! du gibst → Gib!
Wie bildet man den Imperativ von „sein“ für „du“? | Sei (leise)! | sein ist unregelmäßig: Sei ruhig! Seid ruhig! Seien Sie ruhig!
Wie bildet man den höflichen Imperativ von „warten“? | Warten Sie bitte! | Höflich (Sie): Verb + Sie: Warten Sie! Kommen Sie herein!
Wie bildet man den Imperativ von „aufstehen“ für „ihr“? | Steht auf! | Imperativ ihr = ihr-Form ohne „ihr“: ihr steht auf → Steht auf!
Wie lautet der Komparativ von „klein“? | kleiner | Komparativ = Adjektiv + -er: klein → kleiner, schnell → schneller.
Wie lautet der Superlativ von „klein“? | am kleinsten | Superlativ = am + Adjektiv + -sten: am kleinsten, am schnellsten.
Wie lautet der Komparativ von „gut“? | besser | gut ist unregelmäßig: gut – besser – am besten.
Wie lautet der Komparativ von „viel“? | mehr | viel – mehr – am meisten.
Wie lautet der Komparativ von „gern“? | lieber | gern – lieber – am liebsten. „Ich trinke lieber Saft.“
Wie lautet der Komparativ von „groß“? | größer | Kurze Adjektive mit a, o, u bekommen oft einen Umlaut: groß → größer, alt → älter, jung → jünger.
Wie lautet der Superlativ von „hoch“? | am höchsten | hoch – höher – am höchsten (das c fällt im Komparativ weg).
Was ist richtig: „Ich bin größer wie du“ oder „Ich bin größer als du“? | größer als du | Beim Komparativ benutzt man „als“: größer als, schneller als.
Was ist richtig: „Ich bin so groß als du“ oder „Ich bin so groß wie du“? | so groß wie du | Bei Gleichheit sagt man „so … wie“: so groß wie, genauso schnell wie.
Ergänze die Endung: „Das ist ein schön… Haus.“ | schönes | Nach „ein“ (neutral, Nominativ) bekommt das Adjektiv -es: ein schönes Haus.
Ergänze die Endung: „Das ist der schön… Garten.“ | schöne | Nach „der/die/das“ im Nominativ Singular bekommt das Adjektiv -e: der schöne Garten.
Ergänze die Endung: „Ich habe einen neu… Rucksack.“ | neuen | Akkusativ maskulin: einen neuen Rucksack.
Ergänze die Endung: „Sie trägt eine rot… Jacke.“ | rote | Feminin (Nominativ/Akkusativ) mit „eine“: eine rote Jacke.
Ergänze die Endung: „Das ist ein klein… Hund.“ | kleiner | Nach „ein“ (maskulin, Nominativ) bekommt das Adjektiv -er: ein kleiner Hund.
Ergänze die Endung: „Ich trinke kalt… Wasser.“ | kaltes | Ohne Artikel zeigt das Adjektiv den Artikel: das Wasser → kaltes Wasser.
Ergänze das Pronomen: „Das ist Tom. … ist mein Freund.“ | Er | Für eine männliche Person (der Tom) sagt man „er“.
Ergänze das Pronomen: „Das ist Lina. Ich mag … .“ | sie | Akkusativ von „sie“ (feminin) ist auch „sie“: Ich mag sie.
Ergänze das Pronomen: „Das ist Tom. Ich helfe … .“ | ihm | „helfen“ braucht den Dativ. Dativ von „er“ ist „ihm“.
Ergänze das Pronomen: „Das ist Lina. Ich gebe … das Buch.“ | ihr | Dativ von „sie“ (feminin, Singular) ist „ihr“.
Ergänze das Pronomen: „Ich sehe … (du).“ | dich | Akkusativ: ich → mich, du → dich, er → ihn, sie → sie, es → es.
Ergänze das Pronomen: „Ich helfe … (du).“ | dir | Dativ: ich → mir, du → dir, er → ihm, sie → ihr, wir → uns, ihr → euch.
Ergänze das Pronomen: „Kannst du … (ich) helfen?“ | mir | „helfen“ braucht Dativ: ich → mir.
Ergänze das Pronomen: „Kannst du … (ich) anrufen?“ | mich | „anrufen“ braucht Akkusativ: ich → mich.
Was ist richtig: „Ich wasche mich“ oder „Ich wasche mir“? | Ich wasche mich | Reflexive Verben: Ich wasche mich. Nur mit einem weiteren Objekt: Ich wasche mir die Hände.
Was ist richtig: „Ich freue mir“ oder „Ich freue mich“? | Ich freue mich | „sich freuen“ ist reflexiv mit Akkusativ: ich freue mich, du freust dich.
Ergänze: „Er wäscht … die Haare.“ (sich) | sich | Bei er/sie/es/sie (Plural) heißt das Reflexivpronomen immer „sich“.
Ergänze das Possessivpronomen: „Das ist … Buch.“ (ich) | mein | ich → mein, du → dein, er → sein, sie → ihr, wir → unser, ihr → euer.
Ergänze das Possessivpronomen: „Das ist … Mutter.“ (er) | seine | er → sein. Feminin (die Mutter) bekommt -e: seine Mutter.
Ergänze das Possessivpronomen: „Das ist … Vater.“ (sie, Singular) | ihr | sie → ihr. Maskulin Nominativ ohne Endung: ihr Vater.
Was ist der Unterschied: „seine“ und „ihre“? | seine = von ihm; ihre = von ihr | „Tom und seine Schwester“ (Tom gehört sie). „Lina und ihre Schwester“ (Lina gehört sie).
Was ist richtig: „das“ oder „dass“? „Ich glaube, … es regnet.“ | dass | „dass“ (mit ss) ist eine Konjunktion und leitet einen Nebensatz ein. Probe: Kann man „dieses“ oder „welches“ einsetzen? Nein → dass.
Was ist richtig: „das“ oder „dass“? „… Fahrrad ist neu.“ | Das | Hier ist „das“ ein Artikel (das Fahrrad).
Was ist richtig: „das“ oder „dass“? „Das Buch, … ich lese, ist spannend.“ | das | Hier ist „das“ ein Relativpronomen. Probe: „welches“ passt (das Buch, welches ich lese) → das.
Wie kann man prüfen, ob man „das“ oder „dass“ schreibt? | Wenn „dieses“, „jenes“ oder „welches“ passt → das; sonst → dass | Beispiel: „Ich hoffe, dass …“ – „dieses“ passt nicht → dass.
Wann schreibt man „ß“ und wann „ss“? | Nach langem Vokal oder Doppellaut: ß; nach kurzem Vokal: ss | Straße (langes a) – Strasse falsch. Wasser (kurzes a) – mit ss. Fuß (lang), Fluss (kurz).
Was ist richtig: „Strasse“ oder „Straße“? | Straße | Das a ist lang → ß. (In der Schweiz schreibt man immer ss.)
Was ist richtig: „Fluß“ oder „Fluss“? | Fluss | Das u ist kurz → ss.
Was ist richtig: „heiss“ oder „heiß“? | heiß | Nach dem Doppellaut „ei“ schreibt man ß: heiß, weiß, fleißig.
Was ist richtig: „Spass“ oder „Spaß“? | Spaß | Das a in Spaß ist lang (in Deutschland) → ß.
Was ist richtig: „essen“ oder „eßen“? | essen | Das e ist kurz → ss.
Was ist richtig: „gross“ oder „groß“? | groß | Das o ist lang → ß.
Was ist richtig: „Schloß“ oder „Schloss“? | Schloss | Das o ist kurz → ss.
Was ist richtig: „Biene“ oder „Bine“? | Biene | Ein langes i schreibt man meistens als „ie“: Biene, Liebe, viel.
Was ist richtig: „Maschiene“ oder „Maschine“? | Maschine | Ausnahme: In vielen Fremdwörtern schreibt man das lange i nur mit „i“: Maschine, Kino, Musik.
Was ist richtig: „Igel“ oder „Iegel“? | Igel | Ausnahmen mit langem i ohne e: Igel, mir, dir, wir, Tiger, Kino.
Was ist richtig: „Kamm“ oder „Kam“ (für den Haar-Kamm)? | Kamm | Nach kurzem Vokal verdoppelt man oft den Konsonanten: Kamm, Ball, Sonne. „kam“ (mit einem m) ist die Vergangenheit von „kommen“.
Was ist richtig: „Bal“ oder „Ball“? | Ball | Kurzer Vokal → Doppelkonsonant: Ball, Fell, Mutter.
Was ist richtig: „Zukker“ oder „Zucker“? | Zucker | Statt „kk“ schreibt man „ck“: Zucker, Decke, backen.
Was ist richtig: „Kaze“ oder „Katze“? | Katze | Nach kurzem Vokal schreibt man „tz“ statt „zz“: Katze, Platz, sitzen.
Was ist richtig: „Bahn“ oder „Ban“? | Bahn | Das h nach einem langen Vokal heißt Dehnungs-h: Bahn, Zahn, fahren, Uhr.
Was ist richtig: „fahren“ oder „faren“? | fahren | Dehnungs-h: Das h zeigt, dass das a lang ist. Fahrrad, fahren, Fahrt.
Was ist richtig: „Fater“ oder „Vater“? | Vater | Manche Wörter schreibt man mit V, sprechen sie aber wie F: Vater, Vogel, viel, vier, von.
Was ist richtig: „fiel“ oder „viel“ in „Ich habe … Zeit“? | viel | „viel“ (mit v) bedeutet eine große Menge. „fiel“ ist die Vergangenheit von „fallen“: Er fiel hin.
Was ist richtig: „wieder“ oder „wider“ in „Komm bald … !“? | wieder | „wieder“ (mit ie) = noch einmal. „wider“ (ohne e) = gegen: der Widerspruch.
Was ist richtig: „seit“ oder „seid“? „Ich wohne … 3 Jahren hier.“ | seit | „seit“ mit t = Zeit (seit gestern). „seid“ mit d = Verb sein (ihr seid).
Was ist richtig: „seit“ oder „seid“? „Ihr … sehr nett.“ | seid | „ihr seid“ kommt von „sein“ → mit d.
Was ist richtig: „Rad“ oder „Rat“ in „Ich fahre mit dem …“? | Rad | Rad = Fahrrad. Rat = ein Tipp. Am Wortende klingt d wie t – verlängere das Wort zum Testen: Räder → d, raten → t.
Wie findet man heraus, ob ein Wort mit d oder t endet? Beispiel „Hun?“ | Verlängern: Hunde → Hund | Am Wortende hört man d und t gleich. Mit dem Plural oder einer anderen Form hört man es: Hunde → Hund, Wälder → Wald.
Wie findet man heraus, ob man „ä“ oder „e“ schreibt? Beispiel „H?nde“ | Verwandtes Wort suchen: Hand → Hände | Gibt es ein verwandtes Wort mit a, schreibt man ä: Hand – Hände, kalt – kälter. Sonst e.
Was ist richtig: „Eltern“ oder „Ältern“? | Eltern | Obwohl es von „alt“ kommt, schreibt man heute „Eltern“ mit E.
Was ist richtig: „Bäume“ oder „Beume“? | Bäume | Baum → Bäume. Gibt es ein verwandtes Wort mit au, schreibt man äu.
Was ist richtig: „Leute“ oder „Läute“ (für Menschen)? | Leute | Es gibt kein verwandtes Wort mit au → eu.
Wie trennt man das Wort „Schule“? | Schu-le | Man trennt nach Silben (Klatschen hilft!): Schu-le, Ta-fel.
Wie trennt man das Wort „Fenster“? | Fens-ter | Zwischen zwei Konsonanten trennt man: Fens-ter, Kin-der.
Wie trennt man das Wort „Zucker“? | Zu-cker | „ck“ wird nicht getrennt: Zu-cker, ba-cken.
Wie trennt man das Wort „Mutter“? | Mut-ter | Doppelkonsonanten trennt man: Mut-ter, Son-ne.
Wie viele Silben hat das Wort „Bananenschale“? | 5 (Ba-na-nen-scha-le) | Silben kann man klatschen: Ba – na – nen – scha – le.
Wo setzt man ein Komma? „Ich weiß dass du kommst.“ | Ich weiß, dass du kommst. | Vor „dass“ steht immer ein Komma, weil ein Nebensatz beginnt.
Wo setzt man ein Komma? „Ich bleibe zu Hause weil ich krank bin.“ | …Hause, weil … | Vor „weil“ steht ein Komma (Nebensatz).
Wo setzt man Kommas? „Ich kaufe Äpfel Bananen und Birnen.“ | Äpfel, Bananen und Birnen | Bei Aufzählungen trennt man mit Komma. Vor „und“ steht kein Komma.
Steht vor „aber“ ein Komma? | Ja | Vor „aber, sondern, doch“ steht immer ein Komma: „Ich bin müde, aber ich lerne noch.“
Steht vor „und“ ein Komma? | Meistens nein | Bei Aufzählungen kein Komma vor „und“: Brot und Butter.
Welches Satzzeichen steht am Ende einer Frage? | Fragezeichen (?) | „Wie heißt du?“ – Fragen enden mit einem Fragezeichen.
Welches Satzzeichen steht nach einem Befehl oder Ausruf? | Ausrufezeichen (!) | „Komm her!“ „Toll!“ – Befehle und Ausrufe enden oft mit !
Wie nennt man „der, die, das“? | Bestimmter Artikel | der, die, das = bestimmte Artikel. ein, eine = unbestimmte Artikel.
Wann benutzt man „ein“ statt „der“? | Wenn etwas neu oder unbekannt ist | „Ich habe einen Hund.“ (neu im Gespräch) → „Der Hund heißt Bello.“ (jetzt bekannt)
Was ist der negative Artikel von „ein/eine“? | kein/keine | „Ich habe einen Bruder.“ → „Ich habe keinen Bruder.“
Was ist richtig: „Ich habe nicht Hunger“ oder „Ich habe keinen Hunger“? | Ich habe keinen Hunger | Nomen ohne Artikel oder mit ein verneint man mit „kein“. Verben und Adjektive mit „nicht“: Ich bin nicht müde.
Was ist richtig: „Ich bin kein müde“ oder „Ich bin nicht müde“? | Ich bin nicht müde | Adjektive und Verben verneint man mit „nicht“.
Wie nennt man ein Wort für eine Tätigkeit (z. B. laufen)? | Verb (Tunwort) | Verben sagen, was jemand tut: laufen, spielen, lesen.
Wie nennt man ein Wort für eine Eigenschaft (z. B. schnell)? | Adjektiv (Wiewort) | Adjektive beschreiben, wie etwas ist: schnell, schön, groß.
Wie nennt man ein Wort für eine Person, ein Tier oder Ding? | Nomen (Namenwort, Substantiv) | Nomen sind Namen für Dinge, Lebewesen und Gefühle: der Hund, die Freude. Man schreibt sie groß.
Welche Wortart ist „unter, auf, neben“? | Präposition (Verhältniswort) | Präpositionen zeigen Ort, Zeit oder Richtung: unter dem Tisch, auf dem Dach.
Welche Wortart ist „ich, du, er, sie“? | Pronomen (Fürwort) | Pronomen stehen für ein Nomen: „Tom ist nett. Er hilft mir.“
Welche Wortart ist „und, aber, weil“? | Konjunktion (Bindewort) | Konjunktionen verbinden Wörter oder Sätze.
Welche Wortart ist „heute, hier, gern“? | Adverb | Adverbien sagen, wann, wo oder wie etwas passiert: heute, dort, gern.
Was ist das Subjekt in „Meine Schwester liest ein Buch“? | Meine Schwester | Das Subjekt findet man mit „Wer oder was?“: Wer liest? – Meine Schwester.
Was ist das Prädikat in „Meine Schwester liest ein Buch“? | liest | Das Prädikat ist das Verb. Es sagt, was das Subjekt tut.
Was ist das Akkusativobjekt in „Meine Schwester liest ein Buch“? | ein Buch | Wen oder was liest sie? – ein Buch.
Nenne das Gegenteil (Antonym) von „groß“. | klein | Gegenteile nennt man Antonyme: groß – klein.
Was ist das Gegenteil von „laut“? | leise | laut – leise.
Was ist das Gegenteil von „früh“? | spät | früh – spät.
Was ist das Gegenteil von „voll“? | leer | voll – leer.
Was ist das Gegenteil von „schwer“? | leicht | schwer – leicht (beim Gewicht und bei Aufgaben).
Was ist das Gegenteil von „ehrlich“? | unehrlich | Mit der Vorsilbe „un-“ bildet man oft das Gegenteil: ehrlich – unehrlich, freundlich – unfreundlich.
Was ist das Gegenteil von „gewinnen“? | verlieren | gewinnen – verlieren.
Was ist das Gegenteil von „kaufen“? | verkaufen | kaufen – verkaufen.
Was ist das Gegenteil von „immer“? | nie | immer – nie (niemals).
Was ist das Gegenteil von „Freund“? | Feind | der Freund – der Feind.
Nenne ein anderes Wort (Synonym) für „schnell“. | rasch, flott, zügig | Synonyme sind Wörter mit gleicher oder ähnlicher Bedeutung.
Nenne ein anderes Wort für „sagen“. | sprechen, erzählen, meinen, rufen, flüstern | Im Aufsatz klingt es besser, wenn man nicht immer „sagen“ schreibt.
Nenne ein anderes Wort für „schön“. | hübsch, toll, wunderbar | Synonyme machen Texte abwechslungsreich.
Nenne ein anderes Wort für „anfangen“. | beginnen, starten | anfangen = beginnen.
Nenne ein anderes Wort für „Junge“. | Bub, Knabe (alt), Kerl | In Süddeutschland und Österreich sagt man auch „Bub“.
Was bedeutet „Ich verstehe nur Bahnhof“? | Ich verstehe gar nichts | Eine Redewendung: Wer „nur Bahnhof“ versteht, versteht nichts.
Was bedeutet „Daumen drücken“? | Jemandem Glück wünschen | „Ich drücke dir die Daumen!“ = Ich wünsche dir viel Glück.
Was bedeutet „Tomaten auf den Augen haben“? | Etwas Offensichtliches nicht sehen | Wer Tomaten auf den Augen hat, übersieht etwas.
Was bedeutet „Das ist nicht mein Bier“? | Das ist nicht meine Sache | Redewendung: Damit habe ich nichts zu tun.
Was bedeutet „ins Fettnäpfchen treten“? | Etwas Peinliches sagen oder tun | Wer ins Fettnäpfchen tritt, macht aus Versehen etwas Unpassendes.
Was bedeutet „die Nase voll haben“? | Genug von etwas haben | „Ich habe die Nase voll!“ = Ich will das nicht mehr.
Was heißt die Redewendung „jemandem einen Bären aufbinden“? | Jemandem etwas Falsches erzählen | Wer einen Bären aufbindet, schwindelt.
Was bedeutet „auf dem Schlauch stehen“? | Etwas gerade nicht verstehen | „Ich stehe auf dem Schlauch“ = Ich komme gerade nicht drauf.
Was bedeutet „Hals- und Beinbruch!“? | Viel Glück! | Eine lustige Art, Glück zu wünschen (z. B. vor einer Prüfung).
Was bedeutet „Ich glaub, mein Schwein pfeift“? | Ich bin sehr überrascht | Ausdruck großer Überraschung.
Was bedeutet „Schwein haben“? | Glück haben | „Da hast du Schwein gehabt!“ = Du hattest Glück.
Was bedeutet „etwas auf die lange Bank schieben“? | Etwas aufschieben | Wer etwas auf die lange Bank schiebt, macht es später (statt jetzt).
Was bedeutet „um den heißen Brei herumreden“? | Nicht direkt sagen, was man meint | Man redet herum, statt zum Punkt zu kommen.
Was bedeutet „zwei Fliegen mit einer Klappe schlagen“? | Zwei Dinge auf einmal erledigen | Mit einer Handlung erreicht man zwei Ziele.
Was bedeutet „Ende gut, alles gut“? | Wenn es gut endet, ist alles in Ordnung | Ein Sprichwort: Probleme sind egal, wenn das Ende gut ist.
Was bedeutet „Übung macht den Meister“? | Wer viel übt, wird gut | Sprichwort: Durch Üben lernt man etwas richtig.
Wie fragt man höflich nach dem Weg? | Entschuldigung, können Sie mir bitte sagen, wo … ist? | Höflich: „Entschuldigung“ + Sie-Form + „bitte“.
Wen spricht man mit „Sie“ an? | Erwachsene, die man nicht gut kennt, Lehrer, im Amt/Laden | „Sie“ ist die höfliche Form. „du“ sagt man zu Freunden, Familie und Kindern.
Was antwortet man auf „Danke!“? | Bitte! / Gern geschehen! | Auf „Danke“ antwortet man „Bitte“ oder „Gern geschehen“.
Was sagt man, wenn man jemanden aus Versehen anrempelt? | Entschuldigung! / Tut mir leid! | So entschuldigt man sich höflich.
Was ist höflicher: „Ich will ein Wasser“ oder „Ich hätte gern ein Wasser“? | Ich hätte gern ein Wasser | „Ich hätte gern“ und „Ich möchte“ klingen höflicher als „Ich will“.
Was ist höflicher: „Gib mir das Salz!“ oder „Könntest du mir bitte das Salz geben?“ | Könntest du mir bitte das Salz geben? | Fragen mit „könnten“ oder „würden“ und „bitte“ sind höflicher als Befehle.
Wie begrüßt man sich in Süddeutschland und Österreich oft? | Grüß Gott / Servus | In Bayern und Österreich sagt man oft „Grüß Gott“ oder „Servus“, im Norden „Moin“.
Wie begrüßt man sich in Norddeutschland oft? | Moin | „Moin“ sagt man im Norden zu jeder Tageszeit.
Wie sagt man die Uhrzeit 7:30 umgangssprachlich? | halb acht | Bei „halb“ zählt man zur nächsten Stunde: 7:30 = halb acht.
Wie sagt man die Uhrzeit 8:15 umgangssprachlich? | Viertel nach acht | 8:15 = Viertel nach acht (in manchen Regionen: viertel neun).
Wie sagt man die Uhrzeit 8:45 umgangssprachlich? | Viertel vor neun | 8:45 = Viertel vor neun (in manchen Regionen: dreiviertel neun).
Wie sagt man 20:00 Uhr umgangssprachlich? | acht Uhr (abends) | Im Alltag sagt man oft „acht Uhr abends“ statt „zwanzig Uhr“.
Wie heißt das Datum „03.10.“ ausgesprochen? | der dritte Oktober | Daten spricht man mit Ordnungszahl: der dritte Oktober. „Am dritten Oktober“.
Wie schreibt man die Zahl 21 als Wort? | einundzwanzig | Im Deutschen sagt man erst die Einer, dann die Zehner: ein-und-zwanzig.
Wie schreibt man die Zahl 99 als Wort? | neunundneunzig | Erst die Einer (neun), dann „und“, dann die Zehner (neunzig).
Wie schreibt man die Zahl 1000 als Wort? | (ein)tausend | 1000 = tausend oder eintausend.
Welches Fragewort fragt nach dem Ort? | Wo? | Wo wohnst du? – In Berlin.
Welches Fragewort fragt nach der Richtung? | Wohin? | Wohin gehst du? – In die Schule.
Welches Fragewort fragt nach der Herkunft? | Woher? | Woher kommst du? – Aus Syrien.
Welches Fragewort fragt nach dem Grund? | Warum? (Wieso? Weshalb?) | Warum bist du zu spät? – Weil der Bus nicht kam.
Welches Fragewort fragt nach der Zeit? | Wann? | Wann beginnt der Unterricht? – Um 8 Uhr.
Welches Fragewort fragt nach der Art und Weise? | Wie? | Wie kommst du zur Schule? – Mit dem Fahrrad.
Welches Fragewort fragt nach der Menge (zählbar)? | Wie viele? | Wie viele Geschwister hast du? – Zwei.
Welches Fragewort fragt nach dem Preis? | Wie viel kostet …? | „Wie viel kostet das?“ – „Drei Euro.“
Was bedeutet „Feierabend“? | Das Ende des Arbeitstags | „Feierabend!“ sagt man, wenn die Arbeit vorbei ist.
Was bedeutet „Brotzeit“ (Bayern)? | Eine kleine Zwischenmahlzeit | In Süddeutschland sagt man „Brotzeit“ für einen Snack.
Was ist der Unterschied zwischen „spät“ und „später“? | spät = nicht früh; später = nach einiger Zeit | „Es ist spät“ (Uhrzeit). „Ich komme später“ (nicht jetzt, sondern danach).
Was ist der Unterschied zwischen „kennen“ und „wissen“? | kennen = Personen, Orte, Dinge; wissen = Fakten, Informationen | „Ich kenne Tom.“ „Ich weiß, wo Tom wohnt.“
Was ist richtig: „Ich kenne, wo er wohnt“ oder „Ich weiß, wo er wohnt“? | Ich weiß, wo er wohnt | Bei Informationen (wo, wann, dass …) benutzt man „wissen“.
Was ist der Unterschied zwischen „lernen“ und „lehren“? | lernen = selbst Wissen bekommen; lehren = anderen etwas beibringen | Der Schüler lernt. Die Lehrerin lehrt (unterrichtet).
Was ist der Unterschied zwischen „leihen“ und „ausleihen“ / „borgen“? | Man leiht jemandem etwas (gibt) oder leiht sich etwas (nimmt) | „Ich leihe dir mein Buch“ (ich gebe). „Ich leihe mir ein Buch“ (ich nehme).
Was ist der Unterschied zwischen „legen“ und „liegen“? | legen = etwas hinlegen (Bewegung); liegen = sich an einem Ort befinden | „Ich lege das Buch auf den Tisch. Jetzt liegt es auf dem Tisch.“
Was ist der Unterschied zwischen „stellen“ und „stehen“? | stellen = hinstellen (Bewegung); stehen = an einem Ort sein | „Ich stelle die Flasche in den Kühlschrank. Sie steht im Kühlschrank.“
Was ist der Unterschied zwischen „setzen“ und „sitzen“? | setzen = Bewegung; sitzen = Zustand | „Ich setze mich auf den Stuhl. Jetzt sitze ich auf dem Stuhl.“
Was ist der Unterschied zwischen „hängen“ (Bewegung) und „hängen“ (Zustand) im Perfekt? | Ich habe das Bild aufgehängt / Das Bild hat gehangen | Mit Objekt (etwas hängen) ist es regelmäßig: gehängt. Ohne Objekt (es hängt) unregelmäßig: gehangen.
Was ist richtig: „Der Fernseher ist kaputt“ oder „Der Fernseher ist kaputtgegangen“? | Beides ist richtig | „ist kaputt“ = Zustand. „ist kaputtgegangen“ = es ist passiert (Perfekt).
Wie sagt man „I’m 14 years old“ auf Deutsch richtig? | Ich bin 14 Jahre alt. | Auf Deutsch benutzt man „sein“: Ich bin 14. (Nicht: „Ich habe 14 Jahre“.)
Was ist richtig: „Ich habe 14 Jahre“ oder „Ich bin 14 Jahre alt“? | Ich bin 14 Jahre alt | Für das Alter benutzt man im Deutschen „sein“ – nicht „haben“ wie in manchen anderen Sprachen.
Was ist richtig: „Ich habe kalt“ oder „Mir ist kalt“? | Mir ist kalt | Für das Gefühl von Kälte sagt man „Mir ist kalt“ (Dativ). Für Hunger und Durst: „Ich habe Hunger.“
Was ist richtig: „Ich bin Hunger“ oder „Ich habe Hunger“? | Ich habe Hunger | Hunger und Durst „hat“ man: Ich habe Hunger, ich habe Durst. Aber: Ich bin hungrig.
Was ist richtig: „Ich mache ein Foto“ oder „Ich nehme ein Foto“? | Ich mache ein Foto | Auf Deutsch „macht“ man ein Foto (im Englischen „take“).
Was ist richtig: „Ich mache Sport“ oder „Ich spiele Sport“? | Ich mache Sport | Man macht Sport. Aber: Man spielt Fußball, Tennis, Basketball.
Was ist richtig: „Ich gehe mit dem Fuß“ oder „Ich gehe zu Fuß“? | Ich gehe zu Fuß | Feste Wendung: zu Fuß gehen. Aber: mit dem Bus, mit dem Fahrrad fahren.
Was ist richtig: „Ich fahre mit Bus“ oder „Ich fahre mit dem Bus“? | Ich fahre mit dem Bus | Nach „mit“ kommt ein Artikel im Dativ: mit dem Bus, mit der U-Bahn.
Was ist richtig: „Ich wohne bei meine Oma“ oder „Ich wohne bei meiner Oma“? | bei meiner Oma | „bei“ braucht den Dativ. Feminin: meine → meiner.
Was ist richtig: „Ich gehe mit meinen Freunden“ oder „Ich gehe mit meine Freunde“? | mit meinen Freunden | „mit“ + Dativ Plural: meinen Freunden (Artikel -en, Nomen -n).
Was ist richtig: „wegen dem Regen“ oder „wegen des Regens“? | wegen des Regens (Standardsprache) | In der Schriftsprache steht nach „wegen“ der Genitiv. Im Alltag hört man oft auch den Dativ.
Was ist richtig: „Ich bin am Lernen“ oder „Ich am lernen bin“? | Ich bin am Lernen | Umgangssprachlich: „am Lernen sein“ = gerade lernen. Das Verb steht auf Position 2.
Was ist richtig: „Mein Bruder ist älter als ich“ oder „Mein Bruder ist älter als mich“? | älter als ich | Nach „als“ steht derselbe Fall wie beim Vergleichswort – hier Nominativ (ich bin alt).
Was ist der Unterschied zwischen „Ich bin gelaufen“ und „Ich lief“? | Gleiche Bedeutung: Perfekt (gesprochen) und Präteritum (geschrieben) | Beide sind Vergangenheit. Perfekt sagt man eher beim Sprechen, Präteritum steht oft in Geschichten.
Was ist der Unterschied zwischen „ein bisschen“ und „ein paar“? | ein bisschen = wenig (unzählbar); ein paar = einige (zählbar) | „ein bisschen Zucker“ – „ein paar Äpfel“.
Was ist der Unterschied zwischen „ein paar“ und „ein Paar“? | ein paar = einige; ein Paar = zwei zusammengehörige | „ein paar Freunde“ (einige). „ein Paar Schuhe“ (zwei Schuhe).
Was ist der Unterschied zwischen „Mal“ und „mal“? | das Mal = Nomen (das erste Mal); mal = Adverb (Komm mal her!) | „Das erste Mal“ mit Artikel – groß. „Komm mal!“, „dreimal“ – klein.
Was ist richtig: „dreimal“ oder „drei Mal“? | dreimal (auch „drei Mal“ ist erlaubt) | Normalerweise schreibt man „dreimal“ zusammen und klein. „drei Mal“ ist auch erlaubt.
Wie nennt man ein Wort aus zwei Nomen, z. B. „Haustür“? | Zusammengesetztes Nomen (Kompositum) | Im Deutschen kann man Nomen zusammensetzen: Haus + Tür = Haustür.
Warum schreibt man „Schifffahrt“ mit drei f? | Schiff + Fahrt = Schifffahrt | Seit der Rechtschreibreform bleiben alle drei Buchstaben stehen: Schifffahrt, Teeei.
Welches Verb passt: „eine Frage …“? | stellen | Feste Verbindung: eine Frage stellen (nicht „machen“).
Welches Verb passt: „eine Entscheidung …“? | treffen | Feste Verbindung: eine Entscheidung treffen.
Welches Verb passt: „Hausaufgaben …“? | machen | Man macht Hausaufgaben.
Welches Verb passt: „Zähne …“? | putzen | Man putzt sich die Zähne.
Welches Verb passt: „einen Fehler …“? | machen | Man macht einen Fehler.
Welches Verb passt: „Rücksicht …“? | nehmen | Feste Verbindung: Rücksicht nehmen.
Welches Verb passt: „Bescheid …“? | sagen (geben, wissen) | „Sag mir Bescheid!“ = Informiere mich.
Wie heißt die weibliche Form von „der Arzt“? | die Ärztin | Weibliche Berufsbezeichnungen bekommen oft -in (und manchmal einen Umlaut): Arzt – Ärztin.
Wie heißt die weibliche Form von „der Koch“? | die Köchin | Koch → Köchin (mit Umlaut).
Wie heißt die weibliche Form von „der Verkäufer“? | die Verkäuferin | -er → -erin: Verkäufer → Verkäuferin.
Wie heißt das Nomen zu „freundlich“? | die Freundlichkeit | Aus Adjektiven auf -lich wird oft ein Nomen mit -keit: freundlich → Freundlichkeit.
Wie heißt das Nomen zu „gesund“? | die Gesundheit | Mit -heit wird aus dem Adjektiv ein Nomen: gesund → Gesundheit.
Wie heißt das Nomen zu „wohnen“? | die Wohnung | Mit -ung wird aus dem Verb ein Nomen: wohnen → Wohnung.
Wie heißt das Adjektiv zu „die Freude“? | fröhlich (froh, freudig) | Aus Nomen werden mit -lich oder -ig oft Adjektive.
Wie heißt das Adjektiv zu „die Sonne“? | sonnig | Mit -ig: Sonne → sonnig, Wind → windig, Regen → regnerisch.
Wie heißt das Verb zu „die Erklärung“? | erklären | Nomen mit -ung kommen oft von Verben: Erklärung → erklären.
`,
};
