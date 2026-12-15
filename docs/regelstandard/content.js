window.khRContent = {
  stations: [
    {
      id: "operatoren",
      nav: "Auftrag lesen",
      title: "Station 1: Den Schreibauftrag zerlegen",
      focus: "Du erkennst Handlung, Perspektive, Adressat und Umfang, bevor du mit dem Schreiben beginnst.",
      image: "../assets/img/motiv-ermittlung.webp",
      goals: [
        "Aufgabenwörter in Schreibhandlungen übersetzen",
        "Pflichtangaben markieren",
        "Romanbezug gezielt einplanen"
      ],
      tasks: [
        {
          type: "assign",
          title: "Vier Auftragsbausteine",
          prompt: "Ordne jedem markierten Teil die Frage zu, die er beantwortet.",
          items: [
            { left: "„Schreibe als Daniel“", answer: "Aus welcher Perspektive?" },
            { left: "„an Edgar“", answer: "Für wen ist der Text bestimmt?" },
            { left: "„erkläre dein Verhalten“", answer: "Was soll der Text leisten?" },
            { left: "„nach dem Streit“", answer: "Zu welchem Zeitpunkt wird geschrieben?" }
          ],
          options: [
            "Aus welcher Perspektive?",
            "Für wen ist der Text bestimmt?",
            "Was soll der Text leisten?",
            "Zu welchem Zeitpunkt wird geschrieben?"
          ]
        },
        {
          type: "multiple",
          title: "Textnähe vorbereiten",
          prompt: "Welche Notizen helfen, damit ein produktiver Text zur Romanhandlung passt?",
          options: [
            "Wissen der Figur zum gewählten Zeitpunkt",
            "konkreter Anlass des Schreibens",
            "Beziehung zum Adressaten",
            "Informationen, die erst viel später bekannt werden"
          ],
          answers: [0, 1, 2],
          help: "Plane nur Wissen ein, über das die Figur in der gewählten Situation bereits verfügen kann."
        },
        {
          type: "text",
          title: "Einen Auftrag in Schritte übersetzen",
          prompt: "Erkläre in drei Sätzen, wie du aus einem Schreibauftrag einen Arbeitsplan machst.",
          min: 130,
          keywords: ["perspektive", "adressat", "anlass", "form", "roman", "plan"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Ein sinnvoller Plan klärt zuerst Schreibform und Perspektive, dann Anlass und Adressat und sammelt zuletzt passendes Romanwissen."
        }
      ]
    },
    {
      id: "formen",
      nav: "Formen wählen",
      title: "Station 2: Schreibformen nach Wirkung auswählen",
      focus: "Du entscheidest, ob E-Mail, persönlicher Brief oder Tagebucheintrag zu einer Situation passt.",
      image: "../assets/img/motiv-skizzenbuch.webp",
      goals: [
        "äußere und innere Kommunikation unterscheiden",
        "Formmerkmale sicher zuordnen",
        "eine Schreibform begründet auswählen"
      ],
      intro: "table",
      tasks: [
        {
          type: "assign",
          title: "Formsignal erkennen",
          prompt: "Welche Schreibform wird durch das Merkmal besonders deutlich?",
          items: [
            { left: "Empfängeradresse und Betreff", answer: "E-Mail" },
            { left: "Ort, Datum und handschriftlich wirkender Abschluss", answer: "persönlicher Brief" },
            { left: "Gedanken ohne äußeren Empfänger", answer: "Tagebucheintrag" },
            { left: "Anrede und Gruß an eine andere Figur", answer: "Brief oder E-Mail" }
          ],
          options: ["E-Mail", "persönlicher Brief", "Tagebucheintrag", "Brief oder E-Mail"]
        },
        {
          type: "single",
          title: "Passende Wirkung",
          prompt: "Daniel möchte ungefiltert festhalten, warum ihn sein eigener Wutausbruch erschreckt. Welche Form unterstützt dieses Ziel am besten?",
          options: ["Tagebucheintrag", "formelle E-Mail", "Sachbericht"],
          answer: 0,
          help: "Hier steht die unmittelbare Innenperspektive ohne äußeren Adressaten im Mittelpunkt."
        },
        {
          type: "text",
          title: "Zwei Formen vergleichen",
          prompt: "Vergleiche Brief und Tagebucheintrag in mindestens vier Sätzen. Gehe auf Adressat, Aufbau und Offenheit ein.",
          min: 180,
          keywords: ["brief", "tagebuch", "adressat", "aufbau", "gedanken", "anrede", "gruß"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Der Vergleich sollte für beide Formen denselben Aspekt betrachten und erklären, wie der vorhandene oder fehlende Adressat den Text verändert."
        }
      ]
    },
    {
      id: "email",
      nav: "E-Mail",
      title: "Station 3: Eine persönliche E-Mail gestalten",
      focus: "Du schreibst in kurzen Absätzen, sprichst Alina direkt an und machst klar, was Daniel von ihr will.",
      image: "../assets/img/motiv-zwei-perspektiven.webp",
      goals: [
        "Adressfelder und Betreff funktional nutzen",
        "eine persönliche, klare Nachricht entwickeln",
        "Anlass und Bitte miteinander verbinden"
      ],
      tasks: [
        {
          type: "order",
          title: "Die Nachricht gliedern",
          prompt: "Bringe die Elemente einer persönlichen E-Mail in eine sinnvolle Reihenfolge.",
          items: [
            { text: "Empfänger, Absender und Betreff", answer: "1" },
            { text: "Anrede", answer: "2" },
            { text: "Anlass und persönliche Erklärung", answer: "3" },
            { text: "Bitte oder Ausblick", answer: "4" },
            { text: "Gruß und Name", answer: "5" }
          ]
        },
        {
          type: "single",
          title: "Ein hilfreicher Betreff",
          prompt: "Daniel möchte nach dem Vorfall mit Felix mit Alina sprechen. Welcher Betreff informiert am klarsten?",
          options: ["Kurze Bitte um ein Gespräch", "Hi", "Ganz egal"],
          answer: 0,
          help: "Ein guter Betreff nennt knapp, weshalb die Nachricht wichtig ist."
        },
        {
          type: "writing",
          form: "email",
          title: "Missverständnisse ansprechen",
          prompt: "Verfasse als Daniel eine E-Mail an Alina nach dem Vorfall mit Felix. Erkläre, was dich beunruhigt, und bitte um ein ruhiges Gespräch. Ziel: ungefähr 250 Wörter.",
          situation: "Daniel schreibt, nachdem sein Verhalten außer Kontrolle geraten ist. Er will Alina nichts vorschreiben, sondern seine Lage erklären und ein Gespräch anbahnen.",
          placeholder: "An: ...\nVon: ...\nBetreff: ...\n\nLiebe Alina,\n\n...",
          minWords: 220,
          maxWords: 280,
          partialWords: 160,
          keywordMin: 3,
          keywords: ["alina", "felix", "schule", "angst", "wut", "gespräch", "daniel"],
          criteria: [
            "Empfänger, Absender und aussagekräftiger Betreff",
            "passende Anrede",
            "übersichtliche Absätze",
            "persönliche Erklärung und klare Bitte",
            "Grußformel und Name",
            "stimmiges Wissen der Figur"
          ]
        }
      ]
    },
    {
      id: "brief",
      nav: "Brief",
      title: "Station 4: Einen persönlichen Brief entwickeln",
      focus: "Du nutzt den größeren Raum eines Briefes, um einen Konflikt zu erklären und eine Beziehung anzusprechen.",
      image: "../assets/img/motiv-freundschaft.webp",
      goals: [
        "Briefrahmen vollständig gestalten",
        "Anlass, Erklärung und Wunsch gliedern",
        "Edgar als Adressaten ernst nehmen"
      ],
      tasks: [
        {
          type: "multiple",
          title: "Der Briefrahmen",
          prompt: "Welche Elemente gehören zu einem persönlichen Brief?",
          options: [
            "Ort und Datum",
            "persönliche Anrede",
            "automatisch erzeugte Betreffzeile",
            "Grußformel und Name"
          ],
          answers: [0, 1, 3],
          help: "Ein persönlicher Brief kann ein Thema nennen, benötigt aber keine technische Betreffzeile wie eine E-Mail."
        },
        {
          type: "single",
          title: "Beziehung statt Bericht",
          prompt: "Welcher Satz zeigt, dass Daniel Edgar als Freund anspricht?",
          options: [
            "Die Handlung ereignete sich an einem Werktag.",
            "Ich verstehe, dass mein Schweigen dich verletzt hat, gerade weil du mir vertraut hast.",
            "Im Folgenden werden drei Ereignisse aufgelistet."
          ],
          answer: 1,
          help: "Der Satz verbindet Daniels Verhalten mit Edgars möglicher Reaktion und ihrer Beziehung."
        },
        {
          type: "writing",
          form: "brief",
          title: "Vertrauen wieder aufbauen",
          prompt: "Schreibe als Daniel einen Brief an Edgar. Erkläre, warum du wichtige Dinge für dich behalten hast, und formuliere einen konkreten Wunsch für eure Freundschaft. Ziel: ungefähr 250 Wörter.",
          situation: "Daniel merkt, dass sein Schweigen Edgar getroffen hat. Der Brief soll Verantwortung zeigen, ohne die eigene Lage zu verschweigen.",
          placeholder: "Düsseldorf, den ...\n\nLieber Edgar,\n\n...",
          minWords: 220,
          maxWords: 280,
          partialWords: 160,
          keywordMin: 3,
          keywords: ["edgar", "freund", "vertrauen", "verschweig", "entschuld", "wunsch", "daniel"],
          criteria: [
            "Ort und Datum",
            "persönliche Anrede",
            "klarer Aufbau aus Anlass, Erklärung und Ausblick",
            "direkter Bezug zu Edgar",
            "Grußformel und Name",
            "stimmiges Wissen der Figur"
          ]
        }
      ]
    },
    {
      id: "tagebuch",
      nav: "Tagebuch",
      title: "Station 5: Einen inneren Konflikt hörbar machen",
      focus: "Du hältst Daniels Gedanken direkt fest und lässt Widersprüche stehen. Einen Empfänger gibt es nicht.",
      image: "../assets/img/motiv-wut-ruhe.webp",
      goals: [
        "Ich-Perspektive konsequent nutzen",
        "Gefühle mit Auslösern verbinden",
        "Fragen und Zweifel glaubwürdig gestalten"
      ],
      tasks: [
        {
          type: "multiple",
          title: "Typische Merkmale",
          prompt: "Welche Merkmale unterstützen einen Tagebucheintrag aus Daniels Sicht?",
          options: [
            "Datums- oder Zeitangabe",
            "Ich-Form",
            "spontane Fragen und Wertungen",
            "verpflichtende Empfängeradresse",
            "Gedanken, die Daniel zu diesem Zeitpunkt haben kann"
          ],
          answers: [0, 1, 2, 4],
          help: "Ein Tagebuch richtet sich nicht an einen äußeren Empfänger."
        },
        {
          type: "single",
          title: "Innere Spannung",
          prompt: "Welcher Beginn öffnet Daniels Innenperspektive?",
          options: [
            "Heute geschah ein Ereignis mit mehreren Beteiligten.",
            "Warum habe ich meine Wut wieder an jemandem ausgelassen, der gar nichts mit meinem Verlust zu tun hat?",
            "Sehr geehrte Damen und Herren, hiermit berichte ich."
          ],
          answer: 1,
          help: "Die Frage verbindet Ich-Perspektive, Selbstzweifel und einen inneren Konflikt."
        },
        {
          type: "writing",
          form: "tagebuch",
          title: "Nach dem Kontrollverlust",
          prompt: "Schreibe als Daniel am Abend nach der Attacke auf Felix einen Tagebucheintrag. Erkunde, was den Ausbruch ausgelöst haben könnte, wovor du Angst hast und was du nun tun willst. Ziel: ungefähr 250 Wörter.",
          situation: "Daniel ist allein mit seinen Gedanken. Er muss nichts beschönigen und darf zwischen Rechtfertigung, Schuldgefühl und Unsicherheit schwanken.",
          placeholder: "Spät am Abend\n\nIch bekomme die Bilder von heute nicht aus dem Kopf ...",
          minWords: 220,
          maxWords: 280,
          partialWords: 160,
          keywordMin: 3,
          keywords: ["felix", "wut", "angst", "schuld", "kontroll", "ozzy", "daniel"],
          criteria: [
            "Datums- oder Zeitangabe",
            "konsequente Ich-Perspektive",
            "Gedanken und Gefühle mit Auslösern",
            "sichtbarer innerer Widerspruch",
            "keine Brief- oder E-Mail-Struktur",
            "stimmiges Wissen der Figur"
          ]
        }
      ]
    },
    {
      id: "werkstatt",
      nav: "Schreibatelier",
      title: "Station 6: Vom Plan zur überarbeiteten Fassung",
      focus: "Du entwickelst aus einer Romansituation einen eigenständigen Figurentext und prüfst seine Stimmigkeit.",
      image: "../assets/img/motiv-daniel-ruecken.webp",
      goals: [
        "eine Schreibentscheidung begründen",
        "Handlung, Gefühl und Absicht planen",
        "den eigenen Text systematisch überarbeiten"
      ],
      workshop: true
    },
    {
      id: "test",
      nav: "Abschlusscheck",
      title: "Station 7: Schreibentscheidungen prüfen",
      focus: "Du zeigst an neuen Beispielen, was du über Textformen, Perspektive und Planung weißt.",
      image: "../assets/img/motiv-wendepunkt.webp",
      goals: [
        "Schreibformen sicher unterscheiden",
        "Aufträge in sinnvolle Schritte zerlegen",
        "Schwächen in Figurentexten erklären"
      ],
      quiz: true,
      tasks: [
        {
          type: "single",
          title: "Schreibziel",
          prompt: "Welcher Schritt gehört an den Anfang eines produktiven Schreibauftrags?",
          options: [
            "Perspektive, Adressat und Zeitpunkt klären",
            "sofort den letzten Satz formulieren",
            "möglichst viele Ereignisse ungeordnet sammeln"
          ],
          answer: 0
        },
        {
          type: "multiple",
          title: "E-Mail erkennen",
          prompt: "Welche Elemente machen eine persönliche E-Mail eindeutig?",
          options: ["Empfänger und Absender", "Betreff", "Anrede", "Gruß und Name", "Seitenzahl"],
          answers: [0, 1, 2, 3]
        },
        {
          type: "multiple",
          title: "Brief erkennen",
          prompt: "Welche Merkmale passen zu einem persönlichen Brief?",
          options: ["Ort und Datum", "Anrede", "Grußformel", "Pflichtfeld für eine Mailadresse"],
          answers: [0, 1, 2]
        },
        {
          type: "multiple",
          title: "Tagebuch erkennen",
          prompt: "Welche Auswahl öffnet die Innenperspektive?",
          options: ["Ich-Form", "Selbstfragen", "persönliche Wertung", "technische Empfängerzeile"],
          answers: [0, 1, 2]
        },
        {
          type: "single",
          title: "Zeitpunktwissen",
          prompt: "Welche Regel hält einen Figurentext zeitlich stimmig?",
          options: [
            "Die Figur nutzt nur Wissen, das sie in der gewählten Situation haben kann.",
            "Die Figur kennt schon jede spätere Wendung.",
            "Der Text verrät grundsätzlich das Ende."
          ],
          answer: 0
        },
        {
          type: "single",
          title: "Adressatenbezug",
          prompt: "Welcher Satz richtet sich wirklich an Edgar?",
          options: [
            "Man könnte verschiedene Aspekte nennen.",
            "Du hast mir vertraut, und ich habe dir trotzdem nichts erklärt.",
            "Der Roman besitzt mehrere Kapitel."
          ],
          answer: 1
        },
        {
          type: "single",
          title: "Überarbeiten",
          prompt: "Welche Reihenfolge führt am ehesten zu einer tragfähigen Fassung?",
          options: [
            "Auftrag klären – planen – schreiben – auf Stimmigkeit prüfen",
            "schreiben – Thema erraten – Aufgabe lesen",
            "Lösung übernehmen – Namen austauschen"
          ],
          answer: 0
        },
        {
          type: "text",
          level: "Anforderungsbereich II",
          title: "Einen unklaren Betreff verbessern",
          prompt: "Erkläre in drei Sätzen, warum der Betreff „Hallo“ für Daniels Nachricht an Alina wenig hilfreich ist. Formuliere anschließend einen besseren Betreff.",
          min: 170,
          keywords: ["betreff", "alina", "anlass", "gespräch", "klar", "nachricht"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Zeige, dass ein Betreff den Anlass knapp sichtbar machen soll, und formuliere eine sachlich-persönliche Alternative, die zum gewünschten Gespräch passt."
        },
        {
          type: "text",
          level: "Anforderungsbereich II",
          title: "Brief und Tagebuch abwägen",
          prompt: "Daniel möchte sein Schweigen gegenüber Edgar verarbeiten. Vergleiche in vier Sätzen, welche Wirkung ein Brief und ein Tagebucheintrag jeweils hätten.",
          min: 220,
          keywords: ["brief", "tagebuch", "edgar", "adressat", "gedanken", "wirkung", "vertrauen"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Der Brief kann Edgar direkt erreichen und eine Reaktion anstoßen; das Tagebuch gibt Daniel mehr Raum für ungefilterte Selbstklärung. Begründe, welche Absicht du für wichtiger hältst."
        },
        {
          type: "text",
          level: "Anforderungsbereich II",
          title: "Perspektivfehler finden",
          prompt: "Ein Tagebuchtext lässt Daniel eine spätere Enthüllung bereits sicher wissen. Erkläre in mindestens vier Sätzen, weshalb das die Figurensicht beschädigt und wie die Stelle als Vermutung formuliert werden kann.",
          min: 230,
          keywords: ["zeitpunkt", "wissen", "vermutung", "unsicher", "daniel", "perspektive"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Trenne späteres Leserwissen vom Wissen der Figur. Eine stimmige Überarbeitung nutzt Zweifel, Befürchtung oder Hoffnung statt einer sicheren Behauptung."
        }
      ]
    }
  ],
  workshopPrompts: {
    tagebuch: {
      label: "Tagebucheintrag",
      situation: "Nach einem heftigen Ausbruch versucht Daniel allein zu verstehen, welche Gefühle sich hinter seiner Wut verbergen und welche Entscheidung er treffen muss.",
      features: [
        "Zeitangabe",
        "Ich-Perspektive",
        "Auslöser, Gedanken und Gefühle",
        "ehrlicher innerer Widerspruch",
        "keine äußere Empfängerzeile",
        "Wissen der Figur zum gewählten Zeitpunkt"
      ]
    },
    brief: {
      label: "Persönlicher Brief",
      situation: "Daniel schreibt Edgar, weil er die Folgen seines Schweigens für ihre Freundschaft erkennt und einen ersten Schritt auf ihn zugehen möchte.",
      features: [
        "Ort und Datum",
        "persönliche Anrede",
        "Anlass, Erklärung und Ausblick",
        "direkter Bezug zu Edgar",
        "Grußformel und Name",
        "Wissen der Figur zum gewählten Zeitpunkt"
      ]
    },
    email: {
      label: "Persönliche E-Mail",
      situation: "Daniel bittet Alina nach dem Vorfall mit Felix um ein ruhiges Gespräch und erklärt, weshalb er sich gerade zurückzieht.",
      features: [
        "Empfänger, Absender und Betreff",
        "passende Anrede",
        "übersichtliche Absätze",
        "persönliche Erklärung und klare Bitte",
        "Grußformel und Name",
        "Wissen der Figur zum gewählten Zeitpunkt"
      ]
    }
  }
};
