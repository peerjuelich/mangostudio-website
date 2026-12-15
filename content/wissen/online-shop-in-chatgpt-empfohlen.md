---
name: Wie wird mein Online-Shop in ChatGPT und Google empfohlen?
slug: online-shop-in-chatgpt-empfohlen
category: Branchen
seo_title: SEO für Online-Shops: in ChatGPT und Google empfohlen
meta_description: ChatGPT und Google wählen Produkte aus Produktdaten, Shopseiten und Testberichten. So bereiten Sie Ihren Online-Shop vor, Stand Dezember 2026.
answer: ChatGPT und Google stellen Produkte aus Produktdaten der Händler, aus den Shopseiten selbst und aus Quellen wie Testberichten und Bestenlisten zusammen; einen Platz in diesen Antworten kann niemand kaufen oder garantieren. Wer seinen Shop für die Crawler beider Anbieter offen hält, vollständige Produktdaten über das Google Merchant Center und den Produkt-Feed von OpenAI liefert und jede Produktseite sauber beschreibt, erfüllt die Voraussetzungen, die OpenAI und Google im Dezember 2026 dokumentieren. In der KI-Empfehlungsstudie 2026 von Mango Studio (Oktober 2026) stammten 61 % der Quellen, die ChatGPT bei Fragen nach Anbietern zitierte, von der eigenen Website des Anbieters.
answer_word: empfohlen
reading_time: 16
offer_page: /sichtbarkeits-analyse
written_on: 15.12.2026
---

<h2>Kurz gesagt</h2>
<table>
<thead>
<tr><th>Frage</th><th>ChatGPT (Stand Dezember 2026)</th><th>Google (Stand Dezember 2026)</th></tr>
</thead>
<tbody>
<tr><td>Woher kommen die Produkte?</td><td>Strukturierte Produktdaten von Händlern und Drittanbietern, Shopify-Händler über den Shopify Catalog, dazu die Websuche</td><td>Shopping Graph, Daten aus dem Merchant Center und Seiten im Google-Index</td></tr>
<tr><td>Wie liefere ich Produktdaten?</td><td>Produkt-Feed über den Business Hub von OpenAI, per Upload, HTTPS-Adresse oder SFTP</td><td>Feed im Google Merchant Center und strukturierte Daten auf jeder Produktseite</td></tr>
<tr><td>Was muss technisch offen sein?</td><td>Der Crawler OAI-SearchBot darf in der robots.txt nicht ausgesperrt sein</td><td>Die Seite muss indexiert und für ein Snippet in der Suche geeignet sein</td></tr>
<tr><td>Gibt es eine Garantie?</td><td>Nein, ein Feed garantiert laut OpenAI keine Empfehlung, und Produktergebnisse sind keine Anzeigen</td><td>Nein, auch kostenlose Einträge werden laut Google nicht garantiert angezeigt</td></tr>
<tr><td>Produkt oder Shop?</td><td>Produktfragen beantwortet ChatGPT mit Produktdaten, Fragen nach einem Händler mit dem, was über den Shop bekannt ist</td><td>Merchant Center für Produkte, eigene Website, Artikel und Bestenlisten für den Shop als Anbieter</td></tr>
<tr><td>Kauf direkt im Chat?</td><td>OpenAI setzt seit März 2026 auf die eigenen Kassen der Händler</td><td>Agentischer Checkout laut Google bisher für Händler in den USA</td></tr>
</tbody>
</table>

<h2>Wie wählt ChatGPT Produkte und Händler aus?</h2>
<p>Wenn eine Frage nach Kaufabsicht klingt, zeigt ChatGPT Produktoptionen mit Bildern, Details und Kaufmöglichkeiten. OpenAI schreibt in seiner Hilfe zum Einkaufen mit ChatGPT (geprüft am 15.12.2026), dass diese Produktergebnisse keine Anzeigen sind und Werbung getrennt davon behandelt wird. Ein Shop kann sich also nicht in diese Ergebnisse einkaufen.</p>
<p>Für die Auswahl der Produkte nennt OpenAI mehrere Grundlagen: die Frage selbst und den Kontext der Person, etwa ihre gespeicherten Erinnerungen, außerdem strukturierte Daten von eigenen und fremden Anbietern wie Preis und Beschreibung, frühere Antworten von ChatGPT sowie die Sicherheits- und Produktrichtlinien von OpenAI. OpenAI weist ausdrücklich darauf hin, dass nicht jedes passende Produkt gezeigt wird.</p>
<p>Verkaufen mehrere Händler dasselbe Produkt, ordnet ChatGPT sie laut derselben Hilfeseite nach Faktoren wie Verfügbarkeit, Preis und Qualität und danach, ob der Händler das Produkt selbst herstellt oder vor allem damit handelt. Für einen kleinen Shop heißt das: Lieferbarkeit und ein klarer Preis in den Produktdaten zählen, und ein Hersteller, der direkt verkauft, sollte das auf seiner Website deutlich sagen.</p>
<p>Der Preis in der ersten Antwort stammt laut OpenAI meist vom zuerst genannten Händler und muss nicht der günstigste sein. Ein Hinweis auf den besten Preis kann erscheinen, wenn mehrere Händler dasselbe Produkt anbieten. Ein Shop mit aktuellen Preisen in seinen Daten hat dort bessere Karten als einer, dessen Daten veraltete Preise enthalten.</p>

<h2>Wie bekomme ich meine Produkte zu ChatGPT?</h2>
<p>Shops auf Shopify sind laut OpenAI-Hilfe (geprüft am 15.12.2026) automatisch über den Shopify Catalog eingebunden. Alle anderen Händler können Zugang für einen direkten Produkt-Feed beantragen, also eine Datei mit allen Produkten, Preisen und Lagerständen. Seit der Ankündigung „Powering Product Discovery in ChatGPT“ vom 24.03.2026 nutzt OpenAI dafür das Agentic Commerce Protocol, einen offenen Standard, über den Händler Produktdaten und Aktionen an ChatGPT liefern.</p>
<p>Der Weg dorthin führt laut der Entwickler-Dokumentation von OpenAI (geprüft am 15.12.2026) über den Business Hub. Dort beanspruchen Sie Ihr Unternehmen, bestätigen Ihre Identität und laden danach Ihre Produkte hoch. Die Identitätsprüfung ist laut OpenAI Voraussetzung für den Upload. Den Feed liefern Sie per manuellem Upload, über eine HTTPS-Adresse, unter der die Datei liegt, oder per SFTP, einem gesicherten Weg zur Dateiübertragung, jeweils als vollständigen Stand Ihres Sortiments.</p>
<p>Jeder Eintrag im Feed braucht die Pflichtfelder aus dem Produkt-Feed-Schema von OpenAI, und die Produktkennung sollte über die Zeit gleich bleiben. Sie wählen selbst, in welchen Ländern und Währungen Sie verkaufen. Eine Liste der Länder, in denen der Feed angenommen wird, nennt die Seite nicht, und zu Deutschland macht sie keine eigene Aussage.</p>
<p>Wie viel ein Feed bewirkt, ordnet OpenAI selbst nüchtern ein. In der Hilfe zum Einrichten eines Unternehmens auf ChatGPT (geprüft am 15.12.2026) steht, dass ein verbundener Produkt-Feed nicht garantiert, dass ChatGPT Ihre Produkte empfiehlt, dass das Beanspruchen des Profils die Sichtbarkeit nicht verändert und dass Werbung die unabhängigen Antworten von ChatGPT nicht beeinflusst. Der Feed sorgt dafür, dass ChatGPT Preis und Verfügbarkeit Ihrer Produkte kennt. Ob Ihr Produkt in einer Antwort auftaucht, entscheidet weiterhin die Antwort selbst.</p>

<p>Neben dem Feed muss ChatGPT Ihren Shop auch lesen dürfen. Die Suche in ChatGPT nutzt einen eigenen Crawler namens OAI-SearchBot, also ein Programm, das Websites automatisch liest. Laut der Übersicht der OpenAI-Crawler (geprüft am 15.12.2026) erscheint eine Website, die diesen Crawler in ihrer robots.txt aussperrt, nicht in den Suchantworten von ChatGPT; sie kann höchstens noch als reiner Navigationslink auftauchen. Die robots.txt ist die Textdatei im Hauptverzeichnis Ihres Shops, die Crawlern sagt, welche Bereiche sie lesen dürfen.</p>
<p>Davon getrennt ist GPTBot, der Inhalte für das Training der KI-Modelle von OpenAI sammelt. Wer GPTBot sperrt, verhindert laut OpenAI die Nutzung fürs Training, bleibt aber für die Suche sichtbar, solange OAI-SearchBot erlaubt ist. Ein dritter Zugriff, ChatGPT-User, ruft Seiten nur auf, wenn eine Person in ChatGPT danach fragt, und entscheidet laut OpenAI nicht darüber, ob Inhalte in der Suche erscheinen.</p>
<p>Nach einer Änderung der robots.txt kann es laut der Crawler-Übersicht von OpenAI (geprüft am 15.12.2026) rund 24 Stunden dauern, bis die Suchergebnisse sie berücksichtigen. Prüfen Sie deshalb zuerst die robots.txt Ihres Shops. Manche Shop-Systeme und Sicherheits-Plugins bringen eigene Regeln mit, die Bots pauschal blockieren, ohne dass der Inhaber davon weiß.</p>

<h2>Wie kommen meine Produkte in die KI-Übersicht und den KI-Modus von Google?</h2>
<p>Google beschreibt in seiner Dokumentation zu KI-Funktionen in der Suche (zuletzt aktualisiert am 02.12.2026, geprüft am 15.12.2026), dass eine Seite indexiert und für die Anzeige mit einem Snippet geeignet sein muss, um als Quelle in der <a href="/glossar/ki-uebersicht">KI-Übersicht</a> oder im <a href="/glossar/ki-modus">KI-Modus</a> in Frage zu kommen. Ein Snippet ist der kurze Textauszug unter einem Suchergebnis. Google sagt zugleich, dass auch erfüllte Voraussetzungen keine Anzeige garantieren.</p>
<p>Für Shops ist ein Satz aus dieser Dokumentation besonders wichtig: Laut Google können das Merchant Center und das Unternehmensprofil dazu beitragen, dass Produkte und Leistungen in KI-Antworten und in den übrigen Suchergebnissen sichtbar sind. Strukturierte Daten sind laut Google keine Pflicht für die KI-Funktionen. Google empfiehlt sie aber weiterhin, weil sie Ihre Seiten für Rich Results geeignet machen, also für Suchergebnisse mit Zusatzangaben wie Preis oder Sternen.</p>
<p>Hinter den Produktantworten steht der Shopping Graph, Googles Datenbank der Produktangebote. Laut dem Google-Blog vom 13.11.2025 enthält er mehr als 50 Milliarden Produkteinträge, von denen 2 Milliarden jede Stunde aktualisiert werden. Im KI-Modus können Menschen laut demselben Beitrag beschreiben, was sie suchen, und erhalten Preise, Bewertungen und Lagerbestand, je nach Frage auch mit einkaufbaren Bildern oder Vergleichstabellen.</p>
<p>Der KI-Modus ist in Deutschland seit dem 08.10.2025 auf Deutsch verfügbar, so der deutsche Google-Blog in seiner Ankündigung für Deutschland, Österreich und die Schweiz. Deutschsprachige Kunden können ihre Kauffragen dort also als ganze Sätze stellen, und Google beantwortet sie mit Produkten aus dem Shopping Graph.</p>

<h3>Welche Produktdaten braucht mein Shop dafür?</h3>
<p>Google kennt zwei Wege, Produktdaten zu bekommen: einen Feed im Merchant Center und strukturierte Daten direkt im Code Ihrer Produktseiten. Strukturierte Daten sind ein festes Format, mit dem Sie Suchmaschinen Name, Preis und Verfügbarkeit eines Produkts maschinenlesbar mitteilen. Laut Googles Dokumentation zu Produkt-Markup (zuletzt aktualisiert am 10.12.2025, geprüft am 15.12.2026) erhöht die Nutzung beider Wege die Eignung und hilft Google, Ihre Daten zu verstehen und zu prüfen.</p>
<p>Die folgende Tabelle zeigt, was Google laut seinen Hilfeseiten für kostenlose Einträge im Merchant Center und für strukturierte Daten bei Händlereinträgen verlangt (geprüft am 15.12.2026).</p>
<table>
<thead>
<tr><th>Angabe</th><th>Merchant Center, kostenlose Einträge</th><th>Strukturierte Daten für Händlereinträge</th></tr>
</thead>
<tbody>
<tr><td>Produktname</td><td>Pflicht (title)</td><td>Pflicht (name)</td></tr>
<tr><td>Bild</td><td>Pflicht (image link)</td><td>Pflicht (image)</td></tr>
<tr><td>Preis und Währung</td><td>Pflicht (price)</td><td>Pflicht (price über null, priceCurrency)</td></tr>
<tr><td>Verfügbarkeit</td><td>Pflicht (availability)</td><td>Empfohlen (availability)</td></tr>
<tr><td>Beschreibung</td><td>Pflicht (description)</td><td>Nicht als Pflicht genannt</td></tr>
<tr><td>Versand</td><td>In Deutschland und Österreich Pflicht</td><td>Empfohlen, am besten als Regel für den ganzen Shop</td></tr>
<tr><td>Rückgabe</td><td>Rückgaberichtlinie hinterlegen</td><td>Empfohlen, am besten für den ganzen Shop</td></tr>
<tr><td>GTIN und Marke</td><td>Je nach Produkt Pflicht</td><td>Empfohlen</td></tr>
<tr><td>Bewertungen</td><td>Nicht als Pflicht genannt</td><td>Empfohlen (aggregateRating)</td></tr>
</tbody>
</table>
<p>Für die strukturierten Daten gilt laut Google eine Bedingung, die leicht übersehen wird: Nur Seiten, auf denen man das Produkt kaufen kann, kommen für Händlereinträge in Frage. Kategorieseiten, Listen und Seiten, die nur auf andere Verkäufer verlinken, gehören nicht dazu. Jede Produktseite sollte sich deshalb auf ein Produkt oder dessen Varianten konzentrieren.</p>
<p>Im Merchant Center bietet Google außerdem sogenannte konversationelle Attribute an. Laut der Merchant-Center-Hilfe (geprüft am 15.12.2026) sind sie freiwillig und helfen KI-Systemen wie dem KI-Modus in der Suche, Produkte besser zu verstehen. Dazu gehören Fragen und Antworten zum Produkt, Links zu Dokumenten wie Bedienungsanleitungen und verwandte Produkte wie Zubehör. Zu Ländern oder Sprachen macht die Seite keine Angabe.</p>
<p>Die Einträge selbst sind laut Merchant-Center-Hilfe (geprüft am 15.12.2026) kostenlos und können unter anderem in der Google-Suche, in Google Maps, in Gemini, auf YouTube, im Shopping-Tab sowie in Google Bilder und Google Lens erscheinen. Eine Anzeige garantiert Google auch hier nicht.</p>

<h2>Welche Quellen außerhalb meines Shops zählen?</h2>
<p>Produktdaten erklären, was Sie verkaufen. Ob eine KI gerade Ihren Shop nennt, hängt auch davon ab, was andere über Sie schreiben. Die Arbeit an diesen Quellen nennt man <a href="/glossar/geo">GEO</a>, die klassische Arbeit an Google-Rankings <a href="/glossar/seo">SEO</a>. In der <a href="/studien/ki-empfehlungsstudie-2026">KI-Empfehlungsstudie 2026, Mango Studio</a> wurden am 15. und 20.10.2026 insgesamt 932 KI-Antworten auf deutsche Fragen ausgewertet, und dabei zeigte sich, woher die zitierten Quellen kamen.</p>
<table>
<thead>
<tr><th>Art der Quelle</th><th>ChatGPT</th><th>KI von Google</th></tr>
</thead>
<tbody>
<tr><td>Eigene Website des Anbieters</td><td>61 %</td><td>51 %</td></tr>
<tr><td>Verzeichnisse und Karteneinträge</td><td>16 %</td><td>3 %</td></tr>
<tr><td>Bestenlisten</td><td>6 %</td><td>13 %</td></tr>
<tr><td>Artikel</td><td>4 %</td><td>11 %</td></tr>
<tr><td>YouTube</td><td>0 %</td><td>7 %</td></tr>
<tr><td>Bewertungsportale</td><td>2 %</td><td>1 %</td></tr>
</tbody>
</table>
<p>Laut dieser Studie vom Oktober 2026 war die eigene Website bei beiden Systemen die wichtigste Quelle, bei ChatGPT mit 61 % und bei Google mit 51 % der zitierten Quellen. Für einen Shop heißt das: Ratgeberseiten, Größentabellen, Materialangaben und Antworten auf typische Kauffragen gehören auf die eigene Domain, damit die KI sie dort findet und zitieren kann.</p>
<p>Bei Google spielten in derselben Auswertung vom Oktober 2026 Bestenlisten mit 13 %, Artikel mit 11 % und YouTube mit 7 % der Quellen eine größere Rolle als bei ChatGPT. Ein Shop, dessen Produkte in Testberichten, Vergleichsartikeln oder Videos vorkommen, hat bei Google deshalb mehr Anknüpfungspunkte. Muster an Fachmagazine oder an YouTube-Kanäle aus Ihrer Nische sind ein naheliegender Weg dorthin.</p>
<p>Dieselbe Studie zeigte im Oktober 2026, dass ChatGPT und Google nur in 32 von 91 Fragepaaren mindestens ein gleiches Unternehmen nannten. Wer nur auf einen der beiden Anbieter achtet, sieht also nur einen Teil des Bildes. Wie sich die Arbeit für Google und für KI-Antworten unterscheidet, erklärt der Beitrag <a href="/wissen/seo-oder-geo">SEO oder GEO</a>.</p>

<h2>Was unterscheidet eine Produktempfehlung von einer Shop-Empfehlung?</h2>
<p>Kauffragen an ChatGPT und Google gibt es in zwei Formen, und für einen kleinen Shop ist der Unterschied wichtig. „Welche Laufschuhe eignen sich für breite Füße?“ fragt nach einem Produkt. Die Antwort nennt Modelle und Marken, Ihr Shop erscheint dabei höchstens als einer der Händler, bei denen man das Produkt kaufen kann. „Wo kaufe ich Laufschuhe für breite Füße online?“ fragt nach einem Händler. Hier geht es um Ihren Shop als Anbieter.</p>
<p>Für die Produktfrage zählen die Produktdaten aus den Abschnitten oben: Feed, Merchant Center und strukturierte Daten. Verkaufen mehrere Händler dasselbe Produkt, ordnet ChatGPT sie laut OpenAI-Hilfe (geprüft am 15.12.2026) unter anderem nach Verfügbarkeit, Preis und Qualität und danach, ob der Händler das Produkt selbst herstellt. Ein Shop mit Eigenmarke hat hier einen Vorteil, weil sein Produkt nur bei ihm erhältlich ist. Ein Shop mit Markenware steht dagegen neben großen Händlern, die dasselbe Modell führen.</p>
<p>Für die Händlerfrage zählt, was über den Shop selbst zu lesen ist: wer ihn betreibt, worauf er spezialisiert ist, wie Versand und Rückgabe geregelt sind und wer anderswo über ihn schreibt. Die KI-Empfehlungsstudie 2026 (Oktober 2026) zeigt, wie stark die Art der Frage zählt. Fragte jemand nach einem Anbieter, nannte die KI in 174 von 182 Antworten konkrete Unternehmen. Beschrieb die Person nur ihr Problem, nannte die KI in 6 von 110 Antworten einen Anbieter. Eine eigene Auswertung für Online-Shops enthält die Studie nicht.</p>
<p>Die Tabelle ordnet drei typische Fragen zu. Die Spalte zur Antwort beschreibt, was die Dokumentationen von OpenAI und Google erwarten lassen, gemessen ist sie nicht.</p>
<table>
<thead>
<tr><th>Art der Frage</th><th>Beispiel</th><th>Was die Antwort nennt</th><th>Was Ihr Shop dafür braucht</th></tr>
</thead>
<tbody>
<tr><td>Produktfrage</td><td>„Welche Laufschuhe eignen sich für breite Füße?“</td><td>Produkte und Marken, Händler als Kaufoption</td><td>Vollständige Produktdaten, eine Seite pro Produkt, bei Eigenmarke den Hinweis, dass Sie Hersteller sind</td></tr>
<tr><td>Händlerfrage</td><td>„Wo kaufe ich Laufschuhe für breite Füße online?“</td><td>Shops</td><td>Über-uns-Seite, Ratgeberseiten, Versand- und Rückgabeseite als Text, Erwähnungen in Artikeln und Bestenlisten</td></tr>
<tr><td>Preisfrage</td><td>„Wo gibt es Modell X am günstigsten?“</td><td>Händler mit Preis</td><td>Aktueller Preis und Lagerstand im Feed, gegebenenfalls ein Eintrag in Preisvergleichsportalen</td></tr>
</tbody>
</table>
<p>Bei Bewertungen lohnt ein Blick auf die Kosten. Trusted Shops nennt auf seiner Preisseite (geprüft am 15.12.2026) das Paket START ab 119 Euro im Monat, PRO ab 199 Euro, eine Einrichtungsgebühr von 99 Euro und eine Mindestlaufzeit von 12 Monaten. Trustpilot bietet ein kostenloses Unternehmenskonto an. Was es genau umfasst, ließ sich auf der Seite nicht prüfen. Bewertungsportale machten in der KI-Empfehlungsstudie 2026 (Oktober 2026) nur 2 % der von ChatGPT und 1 % der von Google zitierten Quellen aus. Für Kunden, die Ihren Shop noch nicht kennen, bleiben Bewertungen trotzdem ein Grund zum Kauf.</p>
<h3>Was kann ein kleiner Shopify- oder WooCommerce-Shop in einer Woche erledigen?</h3>
<p>Die folgende Liste verteilt die wichtigsten Schritte auf sieben Arbeitstage. Sie passt für Shopify, WooCommerce und andere Shop-Systeme, nur der Weg zu einzelnen Einstellungen unterscheidet sich.</p>
<ol>
<li><strong>Tag 1, Zugang prüfen:</strong> Öffnen Sie Ihre robots.txt und stellen Sie sicher, dass OAI-SearchBot und Googlebot nicht gesperrt sind. Prüfen Sie auch Sicherheits-Plugins, die Bots blockieren.</li>
<li><strong>Tag 2, Merchant Center:</strong> Richten Sie das Google Merchant Center ein oder prüfen Sie ein bestehendes Konto. Aktivieren Sie die kostenlosen Produkteinträge und hinterlegen Sie Versand und Rückgabe, die in Deutschland und Österreich Pflicht sind.</li>
<li><strong>Tag 3, Produktseiten:</strong> Überarbeiten Sie die Seiten Ihrer zehn meistverkauften Produkte mit Name, Beschreibung, Maßen, Material, Preis, Verfügbarkeit und GTIN. Prüfen Sie jede Seite im Test für Rich-Suchergebnisse.</li>
<li><strong>Tag 4, Händlerseiten:</strong> Schreiben Sie eine Über-uns-Seite mit Standort, Gründungsjahr, Spezialisierung und dem Hinweis, ob Sie Hersteller oder Händler sind. Stellen Sie Versand- und Rückgabebedingungen als Text auf eine eigene Seite.</li>
<li><strong>Tag 5, Ratgeber:</strong> Beantworten Sie die häufigste Kauffrage Ihrer Kunden auf einer eigenen Seite, zum Beispiel eine Größenberatung oder einen Materialvergleich.</li>
<li><strong>Tag 6, ChatGPT:</strong> Prüfen Sie als Shopify-Händler, ob Ihre Produktdaten in Shopify vollständig sind, denn darüber läuft laut OpenAI der Shopify Catalog. Mit WooCommerce oder einem anderen System beantragen Sie den Zugang für einen Produkt-Feed über den Business Hub von OpenAI.</li>
<li><strong>Tag 7, Test:</strong> Stellen Sie fünf Produktfragen und fünf Händlerfragen in ChatGPT ohne Anmeldung und im KI-Modus von Google und notieren Sie, welche Produkte, Shops und Quellen genannt werden.</li>
</ol>

<h2>Wie prüfe ich selbst, ob mein Shop in KI-Antworten auftaucht?</h2>
<p>Diese Prüfung können Sie ohne Agentur und ohne Kosten an einem Nachmittag durchführen. Sie zeigt, wo Ihr Shop heute steht und welche der oben beschriebenen Grundlagen fehlen.</p>
<ol>
<li><strong>robots.txt öffnen:</strong> Rufen Sie Ihre-Domain.de/robots.txt auf und suchen Sie nach OAI-SearchBot und Googlebot. Steht bei einem davon „Disallow: /“, ist Ihr Shop für diese Suche gesperrt.</li>
<li><strong>Merchant Center prüfen:</strong> Melden Sie sich im Google Merchant Center an und sehen Sie nach, ob kostenlose Einträge aktiv sind und ob Produkte wegen fehlender Angaben wie Versand oder Rückgabe abgelehnt wurden.</li>
<li><strong>Eine Produktseite testen:</strong> Geben Sie die Adresse einer Produktseite in Googles Test für Rich-Suchergebnisse ein. Der Test zeigt, ob die Seite für Händlereinträge oder Produkt-Snippets geeignet ist und welche Angaben fehlen.</li>
<li><strong>Kauffragen formulieren:</strong> Schreiben Sie zehn Fragen auf, die Ihre Kunden stellen würden, zum Beispiel „Welche Laufschuhe eignen sich für breite Füße?“. Stellen Sie sie in ChatGPT ohne Anmeldung und im KI-Modus von Google.</li>
<li><strong>Ergebnisse notieren:</strong> Halten Sie in einer Tabelle fest, welche Produkte und Shops genannt werden, welche Quellen verlinkt sind und ob Ihr Shop vorkommt. Wiederholen Sie die Fragen nach einigen Wochen, denn die Antworten ändern sich.</li>
<li><strong>Quellen der Konkurrenz lesen:</strong> Öffnen Sie die verlinkten Quellen bei Shops, die genannt werden. Oft sind es Testberichte, Bestenlisten oder ausführliche Produktseiten, und daraus ergibt sich Ihr nächster Schritt.</li>
</ol>
<p>Eine ausführliche Anleitung für solche Tests, auch für Unternehmen ohne Shop, finden Sie im Beitrag <a href="/wissen/bei-chatgpt-gefunden-werden">Bei ChatGPT gefunden werden</a>.</p>

<h2>Kann man in ChatGPT oder bei Google direkt in meinem Shop kaufen?</h2>
<p>OpenAI hat am 29.09.2025 Instant Checkout vorgestellt, einen Kauf direkt im Chat, zunächst für Nutzer in den USA und Etsy-Verkäufer aus den USA. In der Ankündigung „Powering Product Discovery in ChatGPT“ vom 24.03.2026 schreibt OpenAI, dass der ersten Version die gewünschte Flexibilität fehlte, dass Händler nun ihre eigenen Kassen nutzen können und dass sich OpenAI auf das Entdecken von Produkten konzentriert. Für Ihren Shop bedeutet das: Kunden aus ChatGPT kaufen in der Regel auf Ihrer Website.</p>
<p>Google hat laut seinem Blog vom 13.11.2025 einen agentischen Checkout in der Suche und im KI-Modus eingeführt, bei dem Googles KI den Kauf für den Nutzer abschließt. Genannt werden zugelassene Händler in den USA. Eine Aussage zu Deutschland enthält der Beitrag nicht.</p>
<p>Wer heute in Deutschland verkauft, gewinnt mit einer schnellen, vertrauenswürdigen Kasse auf der eigenen Website mehr als mit dem Warten auf einen Kauf im Chat. Klare Versandkosten, sichtbare Rückgabebedingungen und bekannte Zahlarten helfen dem Kunden, der über eine KI-Antwort kommt, genauso wie jedem anderen Besucher.</p>

<h2>Häufige Fragen</h2>
<h3>Kann ich dafür bezahlen, dass ChatGPT meine Produkte empfiehlt?</h3>
<p>Nein. Laut OpenAI-Hilfe (geprüft am 15.12.2026) sind Produktergebnisse in ChatGPT keine Anzeigen, und Werbung beeinflusst die unabhängigen Antworten nicht. Sie können nur die Voraussetzungen schaffen, also offene Crawler-Regeln, gute Produktdaten und eine aussagekräftige Website.</p>
<h3>Brauche ich als Shopify-Händler einen eigenen Feed für ChatGPT?</h3>
<p>Laut OpenAI-Hilfe (geprüft am 15.12.2026) sind Shopify-Händler automatisch über den Shopify Catalog eingebunden. Ein zusätzlicher Feed ist danach nicht nötig. Prüfen Sie trotzdem, ob Ihre Produktdaten in Shopify vollständig und aktuell sind, denn ChatGPT nutzt Angaben wie Preis und Beschreibung.</p>
<h3>Muss ich für Einträge im Google Merchant Center bezahlen?</h3>
<p>Kostenlose Einträge kosten laut Merchant-Center-Hilfe (geprüft am 15.12.2026) nichts. Google garantiert allerdings nicht, dass die Produkte angezeigt werden. Bezahlte Anzeigen sind ein getrenntes Angebot und können neben den kostenlosen Einträgen laufen.</p>
<h3>Reichen strukturierte Daten ohne Merchant Center?</h3>
<p>Strukturierte Daten machen Ihre Produktseiten für Händlereinträge in der Google-Suche geeignet. Laut Google (geprüft am 15.12.2026) erhöht die Kombination aus Feed und strukturierten Daten die Eignung, und das Merchant Center wird ausdrücklich als Hilfe für die Sichtbarkeit in KI-Antworten genannt. Für einen Shop lohnen sich daher beide Wege.</p>
<h3>Warum nennt eine KI mein Produkt, aber nicht meinen Shop?</h3>
<p>Weil Produktfragen und Händlerfragen auf unterschiedlichen Grundlagen beruhen. Für Produktfragen nutzt ChatGPT laut OpenAI strukturierte Produktdaten, für die Frage nach einem Händler zählt, was über den Shop selbst zu lesen ist. Eine Über-uns-Seite, Ratgeberseiten und Erwähnungen in Artikeln helfen bei der zweiten Art.</p>
<h3>Wie schnell wirken Änderungen?</h3>
<p>Eine geänderte robots.txt berücksichtigt ChatGPT laut OpenAI (geprüft am 15.12.2026) nach rund 24 Stunden. Für Produktdaten und Inhalte nennen weder OpenAI noch Google eine feste Frist. Planen Sie deshalb wiederholte Tests ein, statt nach einem Tag ein Urteil zu fällen.</p>

<p>Wenn Sie wissen möchten, wie Ihr Shop heute in ChatGPT und bei Google dasteht und welche Produktdaten, Seiten und Quellen fehlen, prüfen wir das in der <a href="/sichtbarkeits-analyse">Sichtbarkeits-Analyse von Mango Studio</a>: ab 990 € netto, fertig in 5 Arbeitstagen, mit einer klaren Liste der Schritte in der Reihenfolge ihrer Wirkung und ohne Versprechen, die niemand halten kann.</p>

---SOURCES---
<ul>
<li>OpenAI Help Center: Shopping with ChatGPT Search, https://help.openai.com/en/articles/12911370-using-shopping-research-in-chatgpt, geprüft am 15.12.2026</li>
<li>OpenAI Help Center: Setting up your business on ChatGPT, https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt, geprüft am 15.12.2026</li>
<li>OpenAI Developers: Submit product feeds, https://developers.openai.com/commerce/guides/submit-product-feeds, geprüft am 15.12.2026</li>
<li>OpenAI Developers: Overview of OpenAI Crawlers, https://developers.openai.com/api/docs/bots, geprüft am 15.12.2026</li>
<li>OpenAI: Powering Product Discovery in ChatGPT (24.03.2026), https://openai.com/index/powering-product-discovery-in-chatgpt/, geprüft am 15.12.2026</li>
<li>OpenAI: Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol (29.09.2025), https://openai.com/index/buy-it-in-chatgpt/, geprüft am 15.12.2026</li>
<li>Google Search Central: KI-Funktionen und Ihre Website (zuletzt aktualisiert 02.12.2026), https://developers.google.com/search/docs/appearance/ai-features, geprüft am 15.12.2026</li>
<li>Google Search Central: Produkt-Markup (zuletzt aktualisiert 10.12.2025), https://developers.google.com/search/docs/appearance/structured-data/product, geprüft am 15.12.2026</li>
<li>Google Search Central: Strukturierte Daten für Händlereinträge, https://developers.google.com/search/docs/appearance/structured-data/merchant-listing, geprüft am 15.12.2026</li>
<li>Google Merchant Center Hilfe: Free listings for products, https://support.google.com/merchants/answer/13889434, geprüft am 15.12.2026</li>
<li>Google Merchant Center Hilfe: How to use conversational attributes, https://support.google.com/merchants/answer/17085370, geprüft am 15.12.2026</li>
<li>Google Search Console Hilfe: Rich Results Test, https://support.google.com/webmasters/answer/7445569, geprüft am 15.12.2026</li>
<li>Google Blog: Google Shopping launches agentic checkout and more AI shopping tools (13.11.2025), https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/, geprüft am 15.12.2026</li>
<li>Google Blog Deutschland: Der KI-Modus startet in Deutschland, Österreich und der Schweiz (08.10.2025), https://blog.google/intl/de-de/produkte/suchen-entdecken/ki-modus-startet-in-dach/, geprüft am 15.12.2026</li>
<li>Google Merchant Center Hilfe: Produkteinträge, https://support.google.com/merchants/answer/9199328?hl=de, geprüft am 15.12.2026</li>
<li>Trusted Shops: Preise, https://business.trustedshops.de/preise, geprüft am 15.12.2026</li>
<li>Trustpilot Business, https://business.trustpilot.com/, geprüft am 15.12.2026</li>
<li>KI-Empfehlungsstudie 2026, Mango Studio, /studien/ki-empfehlungsstudie-2026</li>
</ul>

---FAQ---
Q: Kann ich dafür bezahlen, dass ChatGPT meine Produkte empfiehlt?
A: Nein. Laut OpenAI-Hilfe (geprüft am 15.12.2026) sind Produktergebnisse in ChatGPT keine Anzeigen, und Werbung beeinflusst die unabhängigen Antworten nicht. Sie können nur die Voraussetzungen schaffen, also offene Crawler-Regeln, gute Produktdaten und eine aussagekräftige Website.

Q: Brauche ich als Shopify-Händler einen eigenen Feed für ChatGPT?
A: Laut OpenAI-Hilfe (geprüft am 15.12.2026) sind Shopify-Händler automatisch über den Shopify Catalog eingebunden. Ein zusätzlicher Feed ist danach nicht nötig. Prüfen Sie trotzdem, ob Ihre Produktdaten in Shopify vollständig und aktuell sind, denn ChatGPT nutzt Angaben wie Preis und Beschreibung.

Q: Muss ich für Einträge im Google Merchant Center bezahlen?
A: Kostenlose Einträge kosten laut Merchant-Center-Hilfe (geprüft am 15.12.2026) nichts. Google garantiert allerdings nicht, dass die Produkte angezeigt werden. Bezahlte Anzeigen sind ein getrenntes Angebot und können neben den kostenlosen Einträgen laufen.

Q: Reichen strukturierte Daten ohne Merchant Center?
A: Strukturierte Daten machen Ihre Produktseiten für Händlereinträge in der Google-Suche geeignet. Laut Google (geprüft am 15.12.2026) erhöht die Kombination aus Feed und strukturierten Daten die Eignung, und das Merchant Center wird ausdrücklich als Hilfe für die Sichtbarkeit in KI-Antworten genannt. Für einen Shop lohnen sich daher beide Wege.

Q: Warum nennt eine KI mein Produkt, aber nicht meinen Shop?
A: Weil Produktfragen und Händlerfragen auf unterschiedlichen Grundlagen beruhen. Für Produktfragen nutzt ChatGPT laut OpenAI strukturierte Produktdaten, für die Frage nach einem Händler zählt, was über den Shop selbst zu lesen ist. Eine Über-uns-Seite, Ratgeberseiten und Erwähnungen in Artikeln helfen bei der zweiten Art.

Q: Wie schnell wirken Änderungen?
A: Eine geänderte robots.txt berücksichtigt ChatGPT laut OpenAI (geprüft am 15.12.2026) nach rund 24 Stunden. Für Produktdaten und Inhalte nennen weder OpenAI noch Google eine feste Frist. Planen Sie deshalb wiederholte Tests ein, statt nach einem Tag ein Urteil zu fällen.
