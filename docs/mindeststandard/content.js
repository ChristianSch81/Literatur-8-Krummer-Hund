window.khMContent = {
  stations: [
    {
      id: "operatoren",
      nav: "Arbeitsaufträge",
      title: "Station 1: Arbeitsaufträge entschlüsseln",
      focus: "Du liest genau, was eine Aufgabe von dir verlangt. Danach planst du deine Antwort.",
      image: "../assets/img/motiv-ermittlung.webp",
      goals: [
        "Aufgabenwörter sicher unterscheiden",
        "Antwortlänge und Begründungstiefe einschätzen",
        "Aussage, Beispiel und Erklärung verbinden"
      ],
      tasks: [
        {
          type: "assign",
          title: "Vier verschiedene Denkwege",
          prompt: "Verbinde jedes Aufgabenwort mit der Handlung, die dazu gehört.",
          items: [
            { left: "nennen", answer: "wichtige Punkte knapp aufzählen" },
            { left: "beschreiben", answer: "Merkmale geordnet wiedergeben" },
            { left: "erklären", answer: "Ursachen und Folgen verständlich verbinden" },
            { left: "begründen", answer: "eine Aussage mit Gründen stützen" }
          ],
          options: [
            "wichtige Punkte knapp aufzählen",
            "Merkmale geordnet wiedergeben",
            "Ursachen und Folgen verständlich verbinden",
            "eine Aussage mit Gründen stützen"
          ]
        },
        {
          type: "single",
          title: "Die passende Antwort planen",
          prompt: "Die Aufgabe verlangt: „Erkläre, weshalb Daniel auf einen Hinweis so heftig reagiert.“ Welche Planung passt am besten?",
          options: [
            "Nur das Ergebnis in einem Wort notieren",
            "Reaktion, Auslöser und Bedeutung in ganzen Sätzen verknüpfen",
            "Die Handlung des gesamten Romans nacherzählen"
          ],
          answer: 1
        },
        {
          type: "text",
          title: "Vom Beispiel zur Erklärung",
          prompt: "Formuliere in drei Sätzen, warum ein einzelnes Verhalten noch kein fertiges Urteil über eine Figur ist.",
          operatorHelp: "Beginne mit einer Aussage, nenne dann eine mögliche Beobachtung und erkläre zuletzt den Zusammenhang.",
          min: 120,
          keywords: ["beobachtung", "situation", "grund", "verhalten", "figur"],
          keywordMin: 2,
          sentenceMin: 3,
          solution: "Eine schlüssige Antwort trennt Beobachtung und Urteil. Sie berücksichtigt außerdem die Situation und erklärt, wie beides zusammenhängt."
        }
      ]
    },
    {
      id: "figuren",
      nav: "Figurenblick",
      title: "Station 2: Figuren über Beziehungen verstehen",
      focus: "Du schaust, was Figuren füreinander bedeuten und was sich zwischen ihnen verändert.",
      image: "../assets/img/motiv-freundschaft.webp",
      goals: [
        "Figurenrollen aus der Handlung ableiten",
        "Nähe und Distanz unterscheiden",
        "Veränderungen mit Ereignissen verbinden"
      ],
      tasks: [
        {
          type: "assign",
          title: "Beziehungsrollen",
          prompt: "Ordne jeder Figur die Rolle zu, die für Daniels Geschichte besonders wichtig ist.",
          items: [
            { left: "Edgar", answer: "Freund und vertrauter Beobachter" },
            { left: "Alina", answer: "zunächst Gegnerin, später Verbündete" },
            { left: "Daniels Mutter", answer: "nahestehende, aber oft schwer erreichbare Bezugsperson" },
            { left: "Thomas König", answer: "neue Bezugsperson und Ziel von Daniels Misstrauen" }
          ],
          options: [
            "Freund und vertrauter Beobachter",
            "zunächst Gegnerin, später Verbündete",
            "nahestehende, aber oft schwer erreichbare Bezugsperson",
            "neue Bezugsperson und Ziel von Daniels Misstrauen"
          ]
        },
        {
          type: "multiple",
          title: "Eine Beziehung verändert sich",
          prompt: "Woran lässt sich eine Veränderung zwischen zwei Figuren erkennen?",
          options: [
            "Sie sprechen anders miteinander.",
            "Sie teilen oder verschweigen neue Informationen.",
            "Ihre Entscheidungen beeinflussen einander.",
            "Nur ihre Kleidung verändert sich."
          ],
          answers: [0, 1, 2]
        },
        {
          type: "text",
          title: "Nähe und Konflikt zugleich",
          prompt: "Erkläre in drei Sätzen, wie Freundschaft bestehen kann, obwohl Vertrauen zeitweise beschädigt ist. Beziehe Daniel und Edgar ein.",
          min: 140,
          keywords: ["daniel", "edgar", "freund", "vertrauen", "verschweig", "konflikt"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Deine Erklärung verbindet die Freundschaft, eine konkrete Belastung und ihre Folgen für das Vertrauen."
        }
      ]
    },
    {
      id: "etappe1",
      nav: "Anfangsspuren",
      title: "Station 3: Verlust setzt die Handlung in Bewegung",
      focus: "Du ordnest die Ausgangslage und erkennst, warum Daniel besonders empfindlich auf Veränderungen reagiert.",
      image: "../assets/img/motiv-erinnerung-hund.webp",
      goals: [
        "Ausgangslage knapp sichern",
        "Verlust und Reaktion verbinden",
        "erste Konfliktlinien erkennen"
      ],
      tasks: [
        {
          type: "order",
          title: "Die ersten Wendepunkte",
          prompt: "Bringe die Handlungsschritte in eine sinnvolle zeitliche Reihenfolge.",
          items: [
            { text: "Ozzy stirbt während des Besuchs in der Tierarztpraxis.", answer: 1 },
            { text: "Daniel muss sich von seinem Hund verabschieden.", answer: 2 },
            { text: "Der neue Partner seiner Mutter wird für Daniel zum Störfaktor.", answer: 3 },
            { text: "Daniel richtet seine Unruhe zunehmend gegen andere.", answer: 4 }
          ]
        },
        {
          type: "single",
          title: "Mehr als der Verlust eines Haustiers",
          prompt: "Warum trifft Ozzys Tod Daniel besonders tief?",
          options: [
            "Ozzy erinnert ihn an seinen Vater und gab ihm verlässlichen Halt.",
            "Daniel wollte mit Ozzy einen Wettbewerb gewinnen.",
            "Ozzy gehörte eigentlich Alina.",
            "Daniel hatte den Hund erst am selben Tag kennengelernt."
          ],
          answer: 0
        },
        {
          type: "text",
          title: "Reaktionskette",
          prompt: "Beschreibe in mindestens drei Sätzen die Kette Verlust – Gefühl – Verhalten bei Daniel.",
          min: 130,
          keywords: ["ozzy", "verlust", "trauer", "wut", "daniel", "halt"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Nenne zuerst den Verlust, dann Daniels innere Reaktion und zuletzt eine sichtbare Folge seines Verhaltens."
        }
      ]
    },
    {
      id: "etappe2",
      nav: "Lücken und Folgen",
      title: "Station 4: Wenn Erinnerungen fehlen",
      focus: "Du unterscheidest sichere Ereignisse von Vermutungen rund um Party, Erinnerungslücke und Unfall.",
      image: "../assets/img/motiv-spur.webp",
      goals: [
        "sichere Informationen von Verdacht trennen",
        "Folgen einer Erinnerungslücke erfassen",
        "Hinweise vorsichtig bewerten"
      ],
      tasks: [
        {
          type: "multiple",
          title: "Gesichert oder nicht?",
          prompt: "Welche Informationen sind nach der Party zunächst sicher?",
          options: [
            "Daniel war auf der Feier.",
            "Daniel erinnert sich nicht an den ganzen Abend.",
            "Pascal wird von einem Fahrzeug erfasst.",
            "Daniel kennt sofort zweifelsfrei die verantwortliche Person."
          ],
          answers: [0, 1, 2]
        },
        {
          type: "assign",
          title: "Aussagearten unterscheiden",
          prompt: "Ordne die Formulierungen der passenden Aussageart zu.",
          items: [
            { left: "„Daniel erinnert sich an diesen Abschnitt nicht.“", answer: "Feststellung" },
            { left: "„Vielleicht hat er etwas Wichtiges gesehen.“", answer: "Vermutung" },
            { left: "„Die Erinnerungslücke macht ihn unsicher.“", answer: "Deutung" }
          ],
          options: ["Feststellung", "Vermutung", "Deutung"]
        },
        {
          type: "text",
          title: "Unsicherheit als Spannung",
          prompt: "Erkläre in drei Sätzen, weshalb Daniels Erinnerungslücke die Suche nach der Wahrheit erschwert.",
          min: 130,
          keywords: ["erinner", "lücke", "unsicher", "verdacht", "wahrheit", "hinweis"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Zeige, welche Information fehlt, wie dadurch Vermutungen entstehen und weshalb Hinweise nicht sofort eindeutig sind."
        }
      ]
    },
    {
      id: "etappe3",
      nav: "Neue Perspektiven",
      title: "Station 5: Ein vorschnelles Bild gerät ins Wanken",
      focus: "Du beobachtest, wie sich Daniels Blick auf Alina ändert und was die beiden gemeinsam haben.",
      image: "../assets/img/motiv-zwei-perspektiven.webp",
      goals: [
        "erste Urteile überprüfen",
        "äußere Wirkung und innere Lage unterscheiden",
        "Perspektivwechsel erklären"
      ],
      tasks: [
        {
          type: "single",
          title: "Ein Urteil wird unsicher",
          prompt: "Welche Entwicklung beschreibt Daniels Blick auf Alina am treffendsten?",
          options: [
            "Aus einem starren Feindbild wird nach und nach ein widersprüchlicheres Bild.",
            "Seine Meinung bleibt vom ersten bis zum letzten Kapitel unverändert.",
            "Er verwechselt Alina dauerhaft mit einer anderen Figur.",
            "Er interessiert sich ausschließlich für ihre Kleidung."
          ],
          answer: 0
        },
        {
          type: "multiple",
          title: "Was verändert eine Sichtweise?",
          prompt: "Welche Erfahrungen können Daniels bisheriges Urteil über Alina erschüttern?",
          options: [
            "Er erlebt ihre verletzliche Seite.",
            "Er erkennt eine gemeinsame Erfahrung von Verlust.",
            "Er erhält neue Informationen über ihre Familie.",
            "Er weigert sich, jede neue Beobachtung wahrzunehmen."
          ],
          answers: [0, 1, 2]
        },
        {
          type: "text",
          title: "Zwei Bilder einer Figur",
          prompt: "Stelle Daniels ersten Eindruck von Alina seiner späteren Wahrnehmung gegenüber. Schreibe mindestens vier Sätze.",
          min: 170,
          keywords: ["alina", "anfang", "später", "verlust", "verletz", "daniel"],
          keywordMin: 3,
          sentenceMin: 4,
          solution: "Deine Gegenüberstellung braucht ein frühes Urteil, eine neue Beobachtung und eine Erklärung dafür, warum Daniel umdenken muss."
        }
      ]
    },
    {
      id: "etappe4",
      nav: "Spuren prüfen",
      title: "Station 6: Verdacht ist noch kein Beweis",
      focus: "Du ordnest Hinweise und prüfst, wie persönliche Gefühle Daniels Schlussfolgerungen beeinflussen.",
      image: "../assets/img/motiv-ermittlung.webp",
      goals: [
        "Hinweise und Beweise unterscheiden",
        "persönliche Vorannahmen erkennen",
        "vorsichtige Schlussfolgerungen formulieren"
      ],
      tasks: [
        {
          type: "assign",
          title: "Vom Fund zur Bewertung",
          prompt: "Ordne jedem Denkschritt die passende Funktion zu.",
          items: [
            { left: "Eine Beschädigung fällt auf.", answer: "Beobachtung" },
            { left: "Daniel verbindet sie mit einem Unfall.", answer: "Vermutung" },
            { left: "Weitere Informationen passen oder widersprechen.", answer: "Prüfung" },
            { left: "Eine nachvollziehbare Erklärung bleibt übrig.", answer: "Schlussfolgerung" }
          ],
          options: ["Beobachtung", "Vermutung", "Prüfung", "Schlussfolgerung"]
        },
        {
          type: "single",
          title: "Ein voreiliger Schluss",
          prompt: "Wann wird aus einem Hinweis noch kein überzeugender Beweis?",
          options: [
            "Wenn mehrere unabhängige Informationen dasselbe bestätigen.",
            "Wenn nur eine mögliche Erklärung betrachtet und alles andere ausgeblendet wird.",
            "Wenn eine Quelle überprüft wird.",
            "Wenn Beobachtung und Vermutung getrennt notiert werden."
          ],
          answer: 1
        },
        {
          type: "text",
          title: "Gefühle lenken die Suche",
          prompt: "Erkläre in drei Sätzen, wie Daniels Misstrauen gegenüber Thomas König seine Bewertung von Spuren beeinflusst.",
          min: 140,
          keywords: ["daniel", "misstrau", "thomas", "verdacht", "hinweis", "beweis"],
          keywordMin: 3,
          sentenceMin: 3,
          solution: "Zeige, was Daniel schon vorher annimmt, wie das seine Sicht auf einen Hinweis beeinflusst und warum eine faire Prüfung auch andere Möglichkeiten zulassen muss."
        }
      ]
    },
    {
      id: "etappe5",
      nav: "Verantwortung",
      title: "Station 7: Fehler erkennen und Folgen tragen",
      focus: "Du betrachtest, was Daniel über sich lernt und wie Verantwortung Beziehungen verändern kann.",
      image: "../assets/img/motiv-wendepunkt.webp",
      goals: [
        "Entwicklungsschritte erkennen",
        "Schuld und Verantwortung unterscheiden",
        "Folgen für Beziehungen beurteilen"
      ],
      tasks: [
        {
          type: "order",
          title: "Eine innere Entwicklung",
          prompt: "Ordne die Schritte von Daniels Entwicklung logisch.",
          items: [
            { text: "Daniel erlebt Verlust und fühlt sich haltlos.", answer: 1 },
            { text: "Er sucht Schuld vor allem bei anderen.", answer: 2 },
            { text: "Seine Entscheidungen verletzen Menschen in seiner Nähe.", answer: 3 },
            { text: "Er erkennt den eigenen Anteil an den Folgen.", answer: 4 },
            { text: "Er beginnt, Verantwortung zu übernehmen.", answer: 5 }
          ]
        },
        {
          type: "multiple",
          title: "Verantwortung zeigen",
          prompt: "Welche Handlungen können Verantwortung sichtbar machen?",
          options: [
            "einen Fehler benennen",
            "Folgen für andere wahrnehmen",
            "jede Schuld automatisch auf andere schieben",
            "eine Wiedergutmachung versuchen"
          ],
          answers: [0, 1, 3]
        },
        {
          type: "text",
          title: "Kein einfacher Schlussstrich",
          prompt: "Erkläre in vier Sätzen, weshalb eine Einsicht nicht sofort alle Schäden beseitigt, aber trotzdem einen Wendepunkt bilden kann.",
          min: 170,
          keywords: ["einsicht", "folge", "verantwort", "beziehung", "veränder", "daniel"],
          keywordMin: 3,
          sentenceMin: 4,
          solution: "Achte auf den Unterschied: Einen Fehler zu erkennen geht schnell, Vertrauen wieder aufzubauen braucht Zeit."
        }
      ]
    },
    {
      id: "themen",
      nav: "Motivlabor",
      title: "Station 8: Motive und Ursachen vernetzen",
      focus: "Du entwickelst aus Handlungsspuren ein eigenes Motivnetz.",
      image: "../assets/img/motiv-skizzenbuch.webp",
      goals: [
        "wiederkehrende Motive erkennen",
        "Ursachen und Folgen als Netz darstellen",
        "verschiedene Figurenperspektiven vergleichen"
      ],
      tasks: [
        {
          type: "assign",
          title: "Motive als Bedeutungsträger",
          prompt: "Verbinde jedes Motiv mit einer möglichen Funktion in der Geschichte.",
          items: [
            { left: "leere Leine", answer: "Erinnerung an verlorenen Halt" },
            { left: "unterbrochene Spur", answer: "unsichere Suche nach Wahrheit" },
            { left: "zwei getrennte Fenster", answer: "verschiedene Sichtweisen auf dieselbe Person" },
            { left: "gegabelter Weg", answer: "Entscheidung mit Folgen" }
          ],
          options: [
            "Erinnerung an verlorenen Halt",
            "unsichere Suche nach Wahrheit",
            "verschiedene Sichtweisen auf dieselbe Person",
            "Entscheidung mit Folgen"
          ]
        },
        {
          type: "multiple",
          title: "Ein tragfähiges Motivnetz",
          prompt: "Welche Verbindungen gehören in ein gutes Motivnetz?",
          options: [
            "Motiv und passende Handlungssituation",
            "Gefühl oder Konflikt der Figur",
            "mögliche Veränderung im Verlauf",
            "eine zufällige Farbe ohne Erklärung"
          ],
          answers: [0, 1, 2]
        },
        {
          type: "text",
          title: "Verlust unterschiedlich bewältigen",
          prompt: "Vergleiche in mindestens vier Sätzen, wie Daniel und Alina auf Verlusterfahrungen reagieren. Nenne eine Gemeinsamkeit und einen Unterschied.",
          min: 190,
          keywords: ["daniel", "alina", "verlust", "gemeinsam", "unterschied", "trauer", "wut"],
          keywordMin: 4,
          sentenceMin: 4,
          solution: "Baue den Vergleich nach einem gemeinsamen Aspekt auf. Belege anschließend eine Gemeinsamkeit und einen Unterschied durch passende Handlungssituationen."
        }
      ]
    },
    {
      id: "test",
      nav: "Selbsttest",
      title: "Station 9: Wissen prüfen und übertragen",
      focus: "Du überprüfst, was du über Handlung, Figuren und Motive weißt, und erklärst Zusammenhänge.",
      image: "../assets/img/motiv-wendepunkt.webp",
      goals: [
        "Grundwissen sicher anwenden",
        "Vermutung und Beleg unterscheiden",
        "Entwicklungen in eigenen Worten erklären"
      ],
      isQuiz: true
    }
  ],
  quizQuestions: [
    {
      level: "M",
      type: "single",
      question: "Welche Funktion hat Ozzy für Daniels Ausgangslage?",
      options: [
        "Er verbindet Erinnerung, Sicherheit und die Beziehung zum Vater.",
        "Er liefert den entscheidenden Unfallbeweis.",
        "Er gehört Alinas Familie.",
        "Er führt Daniel zur Party."
      ],
      answer: 0
    },
    {
      level: "M",
      type: "assign",
      question: "Ordne die Figuren ihrer Bedeutung für Daniel zu.",
      items: [
        { left: "Edgar", answer: "enge Freundschaft" },
        { left: "Alina", answer: "veränderte Wahrnehmung" },
        { left: "Thomas König", answer: "Misstrauen und neue Familienlage" },
        { left: "Daniels Mutter", answer: "Nähe und Verständigungsprobleme" }
      ],
      options: [
        "enge Freundschaft",
        "veränderte Wahrnehmung",
        "Misstrauen und neue Familienlage",
        "Nähe und Verständigungsprobleme"
      ]
    },
    {
      level: "M",
      type: "order",
      question: "Sortiere vier frühe Handlungsschritte.",
      items: [
        { text: "Ozzy stirbt.", answer: 1 },
        { text: "Daniel erlebt den Abschied als tiefen Verlust.", answer: 2 },
        { text: "Thomas König wird Teil von Daniels Familienalltag.", answer: 3 },
        { text: "Daniels Misstrauen wächst.", answer: 4 }
      ]
    },
    {
      level: "M",
      type: "multiple",
      question: "Welche Folgen kann Daniels Erinnerungslücke haben?",
      options: [
        "Er kann Beobachtungen nicht vollständig einordnen.",
        "Vermutungen erhalten mehr Raum.",
        "Er kennt automatisch alle Einzelheiten.",
        "Seine Unsicherheit nimmt zu."
      ],
      answers: [0, 1, 3]
    },
    {
      level: "M",
      type: "single",
      question: "Welche Formulierung kennzeichnet eine Vermutung?",
      options: [
        "Möglicherweise gehört die Spur zu diesem Fahrzeug.",
        "Die Spur ist auf dem Boden sichtbar.",
        "Das Foto wurde am Morgen aufgenommen.",
        "Daniel besucht Edgar."
      ],
      answer: 0
    },
    {
      level: "M",
      type: "multiple",
      question: "Was trägt zu Daniels verändertem Blick auf Alina bei?",
      options: [
        "neue Einblicke in ihre Lage",
        "eine gemeinsame Erfahrung von Verlust",
        "das Erkennen ihrer verletzlichen Seite",
        "die Weigerung, neue Informationen zu beachten"
      ],
      answers: [0, 1, 2]
    },
    {
      level: "M",
      type: "assign",
      question: "Ordne die Begriffe den Beispielen zu.",
      items: [
        { left: "sichtbare Reifenspur", answer: "Beobachtung" },
        { left: "die Spur könnte zum Unfall gehören", answer: "Vermutung" },
        { left: "weitere Informationen werden verglichen", answer: "Prüfung" }
      ],
      options: ["Beobachtung", "Vermutung", "Prüfung"]
    },
    {
      level: "M",
      type: "single",
      question: "Was beschädigt Daniels Freundschaft mit Edgar besonders?",
      options: [
        "Daniel hält wichtige Dinge zurück.",
        "Edgar zieht in eine andere Stadt.",
        "Beide kennen sich noch nicht.",
        "Daniel schenkt ihm ein Skizzenbuch."
      ],
      answer: 0
    },
    {
      level: "M",
      type: "multiple",
      question: "Welche Schritte zeigen Verantwortung?",
      options: [
        "eigene Fehler erkennen",
        "Auswirkungen auf andere ernst nehmen",
        "alles abstreiten",
        "nach Möglichkeiten der Wiedergutmachung suchen"
      ],
      answers: [0, 1, 3]
    },
    {
      level: "M",
      type: "order",
      question: "Ordne die Entwicklung von einer vorschnellen Bewertung zu einem begründeten Urteil.",
      items: [
        { text: "Erster Eindruck", answer: 1 },
        { text: "Neue Beobachtung", answer: 2 },
        { text: "Widerspruch zum bisherigen Bild", answer: 3 },
        { text: "überarbeitete Einschätzung", answer: 4 }
      ]
    },
    {
      level: "M",
      type: "assign",
      question: "Ordne Motiv und mögliche Bedeutung zu.",
      items: [
        { left: "leere Leine", answer: "verlorener Halt" },
        { left: "zerrissene Spur", answer: "ungeklärte Wahrheit" },
        { left: "gegabelter Weg", answer: "Entscheidung" },
        { left: "zwei Fenster", answer: "verschiedene Perspektiven" }
      ],
      options: ["verlorener Halt", "ungeklärte Wahrheit", "Entscheidung", "verschiedene Perspektiven"]
    },
    {
      level: "M",
      type: "single",
      question: "Welche Aussage über Daniels Entwicklung ist angemessen?",
      options: [
        "Er beginnt, den eigenen Anteil an Konflikten wahrzunehmen.",
        "Er löst jeden Konflikt sofort und vollständig.",
        "Er verändert sich an keiner Stelle.",
        "Er übernimmt nie Verantwortung."
      ],
      answer: 0
    },
    {
      level: "M",
      type: "multiple",
      question: "Was braucht eine verständliche Erklärung?",
      options: [
        "eine klare Aussage",
        "ein passendes Beispiel",
        "eine Verbindung zwischen Beispiel und Aussage",
        "möglichst viele unverbundene Einzelheiten"
      ],
      answers: [0, 1, 2]
    },
    {
      level: "M",
      type: "single",
      question: "Was macht ein Urteil über eine Figur fairer?",
      options: [
        "mehrere Situationen und mögliche Ursachen berücksichtigen",
        "nur den ersten Eindruck gelten lassen",
        "jede widersprechende Beobachtung ausblenden",
        "eine Figur mit einem einzigen Wort festlegen"
      ],
      answer: 0
    },
    {
      level: "M",
      type: "fill",
      question: "Wie heißt Daniels enger Freund?",
      answers: ["Edgar"]
    },
    {
      level: "R",
      type: "text",
      question: "Erkläre, weshalb Daniels Trauer sein Verhalten gegenüber anderen beeinflusst.",
      min: 100,
      keywords: ["daniel", "trauer", "ozzy", "verlust", "wut", "halt"],
      solution: "Verbinde den Verlust von Ozzy mit Daniels innerer Unsicherheit und einer sichtbaren Reaktion. So wird aus einer bloßen Behauptung ein erklärter Zusammenhang."
    },
    {
      level: "R",
      type: "text",
      question: "Beschreibe, wodurch Daniel sein frühes Urteil über Alina verändern muss.",
      min: 100,
      keywords: ["daniel", "alina", "eindruck", "verlust", "verletz", "neu"],
      solution: "Stelle zuerst das frühe Bild dar und nenne dann eine Erfahrung, die nicht dazu passt. Erkläre abschließend, wie sich Daniels Einschätzung dadurch verschiebt."
    },
    {
      level: "R",
      type: "text",
      question: "Erkläre den Unterschied zwischen einem Hinweis und einem Beweis an einem Beispiel aus der Handlung.",
      min: 110,
      keywords: ["hinweis", "beweis", "spur", "verdacht", "prüf", "unfall"],
      solution: "Ein Hinweis eröffnet eine mögliche Erklärung. Ein Beweis muss die Behauptung zuverlässig stützen und gegen andere Möglichkeiten geprüft sein."
    },
    {
      level: "R",
      type: "text",
      question: "Begründe, weshalb das Verschweigen von Informationen eine Freundschaft belasten kann. Beziehe Daniel und Edgar ein.",
      min: 110,
      keywords: ["daniel", "edgar", "verschweig", "vertrauen", "freund", "belast"],
      solution: "Zeige, welche Erwartung an Freundschaft verletzt wird und welche Folgen das Zurückhalten wichtiger Informationen für Edgar und Daniel hat."
    },
    {
      level: "R",
      type: "text",
      question: "Deute das Motiv des gegabelten Weges für Daniels Entwicklung.",
      min: 110,
      keywords: ["weg", "entscheidung", "daniel", "folge", "verantwort", "veränder"],
      solution: "Der Weg kann für Entscheidungen stehen, deren Folgen Daniel nicht rückgängig machen kann. Eine gute Deutung verbindet das Bild mit einem Entwicklungsschritt der Figur."
    }
  ]
};
