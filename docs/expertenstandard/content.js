window.khEContent = {
  stations: [
    {
      id: "grundlagen",
      nav: "Beobachten",
      title: "Station 1: Von der Beobachtung zum Figurenmerkmal",
      focus: "Du trennst Beobachtung und Deutung und beschreibst Figurenmerkmale vorsichtig.",
      image: "../assets/img/motiv-aussen-innen.webp",
      goals: [
        "direkte und indirekte Figureninformationen unterscheiden",
        "Beobachtung und Wertung trennen",
        "Merkmale vorsichtig formulieren"
      ],
      tasks: [
        {
          type: "assign",
          title: "Informationswege",
          prompt: "Ordne die Textsignale der passenden Form der Charakterisierung zu.",
          items: [
            { left: "Der Erzähler nennt eine Eigenschaft ausdrücklich.", answer: "direkte Charakterisierung" },
            { left: "Eine Figur weicht einer Frage aus.", answer: "indirekte Charakterisierung" },
            { left: "Andere Figuren äußern ein Urteil.", answer: "direkte Fremdeinschätzung" },
            { left: "Wortwahl und Satzbau lassen Unsicherheit erkennen.", answer: "indirekte Charakterisierung" }
          ],
          options: [
            "direkte Charakterisierung",
            "indirekte Charakterisierung",
            "direkte Fremdeinschätzung"
          ]
        },
        {
          type: "single",
          title: "Vorsichtig deuten",
          prompt: "Welche Formulierung bleibt nah an einer einzelnen Beobachtung?",
          options: [
            "Daniel ist immer rücksichtslos.",
            "In dieser Konfliktsituation reagiert Daniel impulsiv und nimmt die Folgen zunächst kaum wahr.",
            "Daniel besitzt nur schlechte Eigenschaften."
          ],
          answer: 1,
          help: "Die Formulierung begrenzt das Urteil auf eine Situation und vermeidet ein absolutes Etikett."
        },
        {
          type: "text",
          title: "Ein Merkmal herleiten",
          prompt: "Erkläre in vier Sätzen, wie aus einer beobachteten Handlung eine begründete Aussage über eine Figur entsteht.",
          min: 190,
          keywords: ["beobachtung", "situation", "merkmal", "deutung", "wirkung", "beleg"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Eine gute Herleitung nennt die Beobachtung, erklärt sie im Zusammenhang und leitet daraus das Merkmal ab, ohne zu verallgemeinern."
        }
      ]
    },
    {
      id: "belege",
      nav: "Belegketten",
      title: "Station 2: Belege als Argumente nutzen",
      focus: "Du baust aus These, Handlungsspur und Deutung eine nachvollziehbare Belegkette.",
      image: "../assets/img/motiv-skizzenbuch.webp",
      goals: [
        "Thesen überprüfbar formulieren",
        "Beobachtungen gezielt auswählen",
        "Beleg und Deutung sprachlich verbinden"
      ],
      tasks: [
        {
          type: "order",
          title: "Die Argumentationskette",
          prompt: "Ordne die Bausteine so, dass eine überzeugende Figurenanalyse entsteht.",
          items: [
            { text: "differenzierte These zur Figur", answer: "1" },
            { text: "konkrete Handlungsspur oder Textbeobachtung", answer: "2" },
            { text: "Erklärung der Bedeutung", answer: "3" },
            { text: "Rückbindung an die These", answer: "4" }
          ]
        },
        {
          type: "multiple",
          title: "Ein Beleg trägt nur dann",
          prompt: "Welche Bedingungen sollte ein Beleg erfüllen?",
          options: [
            "Er passt genau zur These.",
            "Er wird in den Handlungskontext eingeordnet.",
            "Seine Bedeutung wird erklärt.",
            "Er ersetzt jede eigene Deutung."
          ],
          answers: [0, 1, 2],
          help: "Ein Beleg macht die Deutung überprüfbar, nimmt sie dir aber nicht ab."
        },
        {
          type: "text",
          title: "Beobachtung auswerten",
          prompt: "Daniel verschweigt Edgar wichtige Informationen. Entwickle daraus in mindestens vier Sätzen eine Belegkette zur Frage, wie Daniel mit Nähe und Vertrauen umgeht.",
          min: 220,
          keywords: ["daniel", "edgar", "verschweig", "vertrauen", "nähe", "deutung", "zeigt"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Formuliere ein Merkmal, nenne das Verschweigen als Beobachtung und erkläre, welches Schutzbedürfnis oder welche Unsicherheit darin sichtbar werden könnte."
        }
      ]
    },
    {
      id: "daniel",
      nav: "Daniel",
      title: "Station 3: Widersprüche einer Hauptfigur untersuchen",
      focus: "Du zeigst Daniel mit seinen Widersprüchen: seiner Wut, seiner Verletzlichkeit, seinen Bindungen und seiner Verantwortung.",
      image: "../assets/img/motiv-daniel-ruecken.webp",
      goals: [
        "widersprüchliche Merkmale zusammenführen",
        "innere und äußere Konflikte unterscheiden",
        "Entwicklung als Prozess beschreiben"
      ],
      tasks: [
        {
          type: "multiple",
          title: "Spannungsfelder",
          prompt: "Welche Gegensätze helfen, Daniel differenziert zu erfassen?",
          options: [
            "Nähe suchen und Informationen zurückhalten",
            "verletzlich sein und hart reagieren",
            "Wahrheit suchen und vorschnell urteilen",
            "durchgehend ohne jeden inneren Konflikt handeln"
          ],
          answers: [0, 1, 2]
        },
        {
          type: "assign",
          title: "Konfliktebenen",
          prompt: "Ordne jeder Beobachtung die vorherrschende Konfliktebene zu.",
          items: [
            { left: "Daniel ringt mit Trauer und Wut.", answer: "innerer Konflikt" },
            { left: "Sein Schweigen belastet Edgar.", answer: "Beziehungskonflikt" },
            { left: "Er verdächtigt Thomas König.", answer: "äußerer Konflikt" },
            { left: "Er erkennt Folgen des eigenen Handelns.", answer: "Entwicklungskonflikt" }
          ],
          options: ["innerer Konflikt", "Beziehungskonflikt", "äußerer Konflikt", "Entwicklungskonflikt"]
        },
        {
          type: "text",
          title: "Eine widersprüchliche These",
          prompt: "Formuliere und erläutere in mindestens fünf Sätzen eine These, die Daniels Härte und seine Verletzlichkeit miteinander verbindet.",
          min: 280,
          keywords: ["daniel", "wut", "verletz", "verlust", "ozzy", "angst", "zugleich", "zeigt"],
          keywordMin: 5,
          sentenceMin: 5,
          solution: "Zeige, wie Verlust oder Angst eine harte Reaktion auslösen können, ohne sie zu entschuldigen. Eine Liste unverbundener Eigenschaften reicht dafür nicht."
        }
      ]
    },
    {
      id: "beziehungen",
      nav: "Beziehungen",
      title: "Station 4: Figuren im Beziehungsnetz deuten",
      focus: "Du untersuchst, welche Rolle die anderen Figuren für Daniels Entwicklung spielen.",
      image: "../assets/img/motiv-freundschaft.webp",
      goals: [
        "Beziehungen als dynamisch beschreiben",
        "Wechselwirkungen erklären",
        "Figuren anhand gemeinsamer Aspekte vergleichen"
      ],
      tasks: [
        {
          type: "assign",
          title: "Funktion im Beziehungsnetz",
          prompt: "Welche Wirkung hat die Beziehung auf Daniels Entwicklung?",
          items: [
            { left: "Edgar", answer: "macht die Folgen von Vertrauensbruch sichtbar" },
            { left: "Alina", answer: "zwingt Daniel, ein vorschnelles Bild zu verändern" },
            { left: "Daniels Mutter", answer: "konfrontiert ihn mit familiärer Veränderung" },
            { left: "Thomas König", answer: "bündelt Daniels Misstrauen und seine Suche nach Schuld" }
          ],
          options: [
            "macht die Folgen von Vertrauensbruch sichtbar",
            "zwingt Daniel, ein vorschnelles Bild zu verändern",
            "konfrontiert ihn mit familiärer Veränderung",
            "bündelt Daniels Misstrauen und seine Suche nach Schuld"
          ]
        },
        {
          type: "single",
          title: "Vergleich mit Erkenntniswert",
          prompt: "Welche Leitfrage eignet sich für einen strukturierten Vergleich von Daniel und Alina?",
          options: [
            "Welche Figur wird häufiger genannt?",
            "Wie gehen beide mit Verlust um, und welche Folgen hat das für ihre Beziehungen?",
            "Welche Kleidung tragen beide in jedem Kapitel?"
          ],
          answer: 1,
          help: "Die Frage nutzt einen gemeinsamen Aspekt und öffnet Raum für Gemeinsamkeiten, Unterschiede und Folgen."
        },
        {
          type: "text",
          title: "Beziehung als Spiegel",
          prompt: "Erkläre in mindestens fünf Sätzen, inwiefern Edgars Reaktion Daniel etwas über sein eigenes Verhalten zeigen kann.",
          min: 270,
          keywords: ["edgar", "daniel", "reaktion", "vertrauen", "verschweig", "folge", "spiegel"],
          keywordMin: 5,
          sentenceMin: 5,
          solution: "Zeige, wie Edgars Verletzung die Folgen von Daniels Verhalten sichtbar macht und wie das Daniels Bild von sich selbst verändern kann. Edgar allein zu beschreiben reicht nicht."
        }
      ]
    },
    {
      id: "aufbau",
      nav: "Struktur",
      title: "Station 5: Eine Charakterisierung komponieren",
      focus: "Du ordnest Aspekte nach einer Leitidee und gestaltest Übergänge, statt Beobachtungen nur aneinanderzureihen.",
      image: "../assets/img/motiv-wendepunkt.webp",
      goals: [
        "Einleitung, Analyse und Schluss funktional gestalten",
        "Absätze nach Teilthesen ordnen",
        "ein begründetes Gesamturteil entwickeln"
      ],
      tasks: [
        {
          type: "order",
          title: "Vom Einstieg zum Urteil",
          prompt: "Bringe die Großabschnitte einer Charakterisierung in eine sinnvolle Reihenfolge.",
          items: [
            { text: "Figur, Werk und zentrale Leitidee einführen", answer: "1" },
            { text: "Ausgangslage und prägende Konflikte analysieren", answer: "2" },
            { text: "Beziehungen und Entwicklung untersuchen", answer: "3" },
            { text: "Ergebnisse bündeln und Gesamturteil formulieren", answer: "4" }
          ]
        },
        {
          type: "multiple",
          title: "Ein analytischer Absatz",
          prompt: "Welche Bausteine gehören in einen gut geführten Hauptteilabsatz?",
          options: [
            "Teilthese",
            "passende Beobachtung",
            "erklärende Deutung",
            "Rückbezug zur Leitidee",
            "unverbundene Inhaltsangabe"
          ],
          answers: [0, 1, 2, 3]
        },
        {
          type: "text",
          title: "Übergänge schaffen",
          prompt: "Formuliere einen Übergang von Daniels Trauer zu seinem Misstrauen gegenüber Thomas König und erkläre danach in drei weiteren Sätzen, warum diese Verbindung für die Charakterisierung wichtig ist.",
          min: 220,
          keywords: ["trauer", "misstrau", "thomas", "daniel", "verlust", "verbindung", "deutung"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Der Übergang zeigt, wie der nächste Aspekt aus dem vorigen folgt. Er darf Daniels Misstrauen erklären, aber sein Verhalten nicht pauschal entschuldigen."
        }
      ]
    },
    {
      id: "schreibwerkstatt",
      nav: "Analyseatelier",
      title: "Station 6: Eine eigene Deutung ausarbeiten",
      focus: "Du planst einen Figurentext, der zu Anlass und Empfänger passt, und prüfst Perspektive, Belege und Wirkung.",
      image: "../assets/img/motiv-skizzenbuch.webp",
      goals: [
        "eine tragfähige Leitidee entwickeln",
        "Beobachtungen gezielt auswählen",
        "die eigene Fassung kritisch prüfen"
      ],
      workshop: true
    },
    {
      id: "test",
      nav: "Abschlusscheck",
      title: "Station 7: Figurenanalyse auf Belastbarkeit prüfen",
      focus: "Du bewertest Thesen, Belegketten, Vergleiche und Entwicklungsurteile.",
      image: "../assets/img/motiv-ermittlung.webp",
      goals: [
        "Fachbegriffe sicher anwenden",
        "Schwächen in Analysen erkennen",
        "differenzierte Urteile formulieren"
      ],
      quiz: true,
      tasks: [
        {
          type: "single",
          title: "Indirekte Information",
          prompt: "Welche Beobachtung charakterisiert eine Figur indirekt?",
          options: [
            "Der Erzähler nennt sie ausdrücklich geduldig.",
            "Sie hört lange zu und unterbricht auch im Streit nicht.",
            "Die Figurenliste bezeichnet sie als geduldig."
          ],
          answer: 1
        },
        {
          type: "single",
          title: "Belegkette",
          prompt: "Welche Abfolge macht eine Deutung überprüfbar?",
          options: [
            "These – Beobachtung – Erklärung – Rückbezug",
            "Urteil – Inhaltsangabe – neues Urteil",
            "Schluss – Überschrift – Behauptung"
          ],
          answer: 0
        },
        {
          type: "multiple",
          title: "Differenziert formulieren",
          prompt: "Welche sprachlichen Mittel vermeiden pauschale Figurenurteile?",
          options: [
            "in dieser Situation",
            "zunächst",
            "zugleich",
            "immer und ausnahmslos"
          ],
          answers: [0, 1, 2]
        },
        {
          type: "multiple",
          title: "Figurenvergleich",
          prompt: "Was braucht ein analytischer Vergleich?",
          options: [
            "gemeinsamen Vergleichsaspekt",
            "Beobachtungen zu beiden Figuren",
            "Erklärung von Gemeinsamkeit und Unterschied",
            "zwei getrennte Nacherzählungen ohne Ergebnis"
          ],
          answers: [0, 1, 2]
        },
        {
          type: "single",
          title: "Entwicklung",
          prompt: "Welche Aussage beschreibt Figurenentwicklung?",
          options: [
            "Ein Merkmal wird nur einmal aufgezählt.",
            "Ausgangspunkt und späterer Stand werden durch Ursachen und Wendepunkte verbunden.",
            "Das Aussehen der Figur wird besonders ausführlich beschrieben."
          ],
          answer: 1
        },
        {
          type: "single",
          title: "Gesamturteil",
          prompt: "Was leistet der Schluss einer Charakterisierung?",
          options: [
            "Er bündelt die Analyse zu einem begründeten Urteil.",
            "Er führt überraschend eine neue Hauptfigur ein.",
            "Er wiederholt jedes Ereignis des Romans."
          ],
          answer: 0
        },
        {
          type: "text",
          level: "Anforderungsbereich III",
          title: "Ein Pauschalurteil aufbrechen",
          prompt: "Überarbeite die Aussage „Daniel ist aggressiv“. Entwickle in mindestens fünf Sätzen eine differenzierte These, die Situation, Ursache, Gegenmerkmal und Folge berücksichtigt.",
          min: 300,
          keywords: ["daniel", "wut", "situation", "verlust", "verletz", "zugleich", "folge", "verantwort"],
          keywordMin: 5,
          sentenceMin: 5,
          solution: "Begrenze das Urteil auf beobachtbare Situationen, erläutere mögliche Auslöser, stelle eine widersprechende Seite Daniels daneben und bewerte die Folgen seines Handelns."
        },
        {
          type: "text",
          level: "Anforderungsbereich III",
          title: "Zwei Deutungen gegeneinander prüfen",
          prompt: "Prüfe in mindestens sechs Sätzen die Thesen „Daniels Misstrauen schützt ihn“ und „Daniels Misstrauen isoliert ihn“. Nutze für jede These eine passende Handlungsspur und formuliere ein abgewogenes Ergebnis.",
          min: 360,
          keywords: ["misstrau", "schutz", "isol", "daniel", "hinweis", "beziehung", "einerseits", "andererseits"],
          keywordMin: 6,
          sentenceMin: 6,
          solution: "Nimm beide Thesen ernst. Erkläre, was für jede spricht, und entscheide dann, wie bei Daniel Schutz und Einsamkeit zusammenhängen."
        },
        {
          type: "text",
          level: "Anforderungsbereich III",
          title: "Beziehung und Entwicklung verbinden",
          prompt: "Beurteile in mindestens sechs Sätzen, welche Beziehung Daniel am stärksten zu einer Veränderung zwingt. Vergleiche mindestens zwei Beziehungen und begründe deine Gewichtung.",
          min: 370,
          keywords: ["daniel", "beziehung", "edgar", "alina", "mutter", "thomas", "veränder", "vergleich"],
          keywordMin: 6,
          sentenceMin: 6,
          solution: "Nenne zuerst, woran du die Beziehungen vergleichst, prüfe zwei Beziehungen daran und begründe, welche Daniels Bild von sich selbst oder sein Handeln am meisten verändert."
        }
      ]
    }
  ],
  workshopPrompts: {
    tagebuch: {
      label: "Analytischer Tagebucheintrag",
      situation: "Daniel hält nach einem Wendepunkt fest, wie sich sein Urteil über eine andere Figur verändert hat und welche widersprüchlichen Gefühle dabei sichtbar werden.",
      features: [
        "Zeitangabe und Ich-Perspektive",
        "konkreter Auslöser",
        "differenzierte Gedanken und Gefühle",
        "sichtbarer innerer Widerspruch",
        "stimmiges Wissen der Figur",
        "Entwicklung oder offene Frage"
      ]
    },
    brief: {
      label: "Reflektierender Brief",
      situation: "Daniel schreibt Edgar, um sich für den Vertrauensbruch zu entschuldigen und ehrlich zu benennen, wie es dazu kam und was er damit angerichtet hat.",
      features: [
        "Ort, Datum und persönliche Anrede",
        "klarer Anlass",
        "Ursache, Wirkung und Selbstkritik",
        "direkter Bezug zu Edgar",
        "konkreter Ausblick",
        "Grußformel und Name"
      ]
    },
    email: {
      label: "Reflektierende E-Mail",
      situation: "Daniel schreibt Alina, nachdem eine neue Beobachtung sein bisheriges Bild von ihr infrage gestellt hat, und bittet um ein Gespräch.",
      features: [
        "Empfänger, Absender und präziser Betreff",
        "passende Anrede",
        "neue Beobachtung und veränderte Deutung",
        "respektvoller Adressatenbezug",
        "konkrete Gesprächsabsicht",
        "Grußformel und Name"
      ]
    }
  }
};
