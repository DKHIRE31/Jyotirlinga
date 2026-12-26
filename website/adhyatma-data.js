// Structured guide for the Adhyatma & Bhakti section of अध्यात्म - journey seeking Lord
// Grounded in Upanishads, Bhagavad Gita, Narada Bhakti Sutra, and Srimad Bhagavatam (7.5.23-24).
// Pure DOM consumption via app.js — no HTML strings stored in data.

window.ADHYATMA_DATA = {
  overview: {
    eyebrow: "अध्यात्म • The Inner Journey",
    title: "What is Adhyatma?",
    sanskritQuote: {
      devanagari: "अक्षरं ब्रह्म परमं स्वभावोऽध्यात्ममुच्यते ।",
      english: "akṣaraṃ brahma paramaṃ svabhāvo'dhyātmamucyate |",
      meaning: "The imperishable Supreme Reality is Brahman, and one's own innermost divine nature dwelling within is called Adhyatma. — Bhagavad Gita (8.3)"
    },
    intro: "The word Adhyatma (अध्यात्म) combines 'Adhi' (pertaining to / upon) and 'Atman' (the true inner Self). It is not an escape from everyday life or a rigid set of beliefs — it is the gentle, lifelong practice of turning inward to discover lasting peace, clarity, compassion, and connection with the Divine while living fully in the world.",
    questions: [
      {
        tag: "What?",
        sanskrit: "किम्",
        heading: "What is Adhyatma?",
        summary: "Self-discovery and inner awakening — living from the calm wisdom of the soul rather than fear, hurry, or constant comparison.",
        points: [
          "Rooted in knowing 'Who am I?' beyond roles, titles, possessions, and passing moods.",
          "Balances inner stillness (meditation, reflection, gratitude) with outer goodness (honesty, kindness, responsibility).",
          "In Sanatan tradition, it bridges philosophy (Jnana), selfless action (Karma), contemplation (Dhyana), and love (Bhakti)."
        ]
      },
      {
        tag: "Why?",
        sanskrit: "किमर्थम्",
        heading: "Why practice Adhyatma?",
        summary: "Outer achievements bring comfort, yet true contentment and steadiness during life's ups and downs arise from within.",
        points: [
          "Cultivates unshakeable mental peace, emotional resilience, and clear judgment.",
          "Softens ego, anger, anxiety, and attachment so relationships become warmer and wiser.",
          "Gives everyday life deeper meaning — transforming ordinary work and family duties into purposeful living."
        ]
      },
      {
        tag: "When?",
        sanskrit: "कदा",
        heading: "When should one begin & practice?",
        summary: "There is no need to wait for retirement or a crisis — the right moment is now, in the rhythm of your daily life.",
        points: [
          "Dawn (Brahma Muhurta or early morning): ideal for quiet reflection, mantra, pranayama, or reading a verse.",
          "Midday pause: brief awareness and gratitude before meals or during stressful moments.",
          "Evening (Sandhya / bedtime): a few calm minutes of prayer, letting go of worries, and reflecting kindly on the day."
        ]
      },
      {
        tag: "How?",
        sanskrit: "कथम्",
        heading: "How do you practice Adhyatma?",
        summary: "Start small, steady, and sincere. Consistency for ten peaceful minutes each day matters far more than perfection.",
        points: [
          "Still the mind: practice simple breath awareness (Pranayama) or silent sitting for 5–10 minutes.",
          "Nourish wisdom (Swadhyaya): read and reflect on a few verses of the Bhagavad Gita, Upanishads, or saint poetry.",
          "Purify action: speak truthfully, practice patience, help someone quietly, and offer the results of your work with humility.",
          "Keep good company (Satsang): spend time around uplifting books, sacred music, nature, and kind-hearted seekers."
        ]
      },
      {
        tag: "Where?",
        sanskrit: "कुत्र",
        heading: "Where can Adhyatma be practiced?",
        summary: "Temples, rivers, and pilgrimage hills inspire the heart — yet the true sanctuary of Adhyatma travels everywhere with you.",
        points: [
          "At home: a clean, quiet corner with a lamp (diya) is more than enough for daily practice.",
          "Sacred tirthas & temples: visiting places of Mahadev, Mahavishnu, Shakti, and Ganapati deepens stillness and community devotion.",
          "In nature & daily life: at your desk, in traffic, beside family, or under the open sky — awareness turns every place into sacred ground."
        ]
      },
      {
        tag: "Who?",
        sanskrit: "कः",
        heading: "Who is Adhyatma for?",
        summary: "Every human being — regardless of age, background, profession, or life stage.",
        points: [
          "Students seeking focus, confidence, and clarity of purpose.",
          "Householders and working professionals balancing family duties, ambition, and inner peace.",
          "Elders embracing gratitude, wisdom, and deeper spiritual reflection."
        ]
      }
    ],
    pathsTitle: "Four Classic Paths of Inner Growth (Yogas)",
    pathsSubtitle: "Different temperaments naturally resonate with different approaches — most seekers gently blend all four.",
    paths: [
      {
        name: "Karma Yoga",
        sanskrit: "कर्मयोगः",
        desc: "The path of selfless, wholehearted action — doing your duties skillfully without selfish anxiety over outcomes."
      },
      {
        name: "Bhakti Yoga",
        sanskrit: "भक्तियोगः",
        desc: "The path of pure love, devotion, and heartfelt surrender — turning emotion into sacred connection. Explore the Bhakti tab next."
      },
      {
        name: "Jnana Yoga",
        sanskrit: "ज्ञानयोगः",
        desc: "The path of clear inquiry and discernment — reflecting deeply to tell the eternal Self apart from temporary change."
      },
      {
        name: "Dhyana Yoga",
        sanskrit: "ध्यानयोगः",
        desc: "The path of steady meditation and breath mastery — quieting restlessness so inner stillness shines naturally."
      }
    ],
    dailyTitle: "A Simple 15-Minute Daily Adhyatma Rhythm",
    dailySteps: [
      { step: "1", time: "5 mins • Morning", text: "Sit comfortably, take slow deep breaths, and offer quiet gratitude for the new day." },
      { step: "2", time: "5 mins • Contemplation", text: "Chant a short stotra or read one verse from the Gita or Upanishads and reflect on its meaning." },
      { step: "3", time: "All Day • Living", text: "Practice one act of kindness, calm speech, and mindful attention in your ordinary tasks." },
      { step: "4", time: "5 mins • Night", text: "Pause before sleep, release the day's burdens, and rest in peaceful remembrance." }
    ]
  },

  bhakti: {
    eyebrow: "भक्तिः • The Path of Divine Love",
    title: "What is Bhakti?",
    sanskritQuote: {
      devanagari: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
      english: "patraṃ puṣpaṃ phalaṃ toyaṃ yo me bhaktyā prayacchati |\ntadahaṃ bhaktyupahṛtamaśnāmi prayatātmanaḥ ||",
      meaning: "Whoever offers Me with sincere devotion even a leaf, a flower, a fruit, or a little water — that loving gift of a pure heart I gladly accept. — Bhagavad Gita (9.26)"
    },
    intro: "Bhakti (भक्ति) comes from the Sanskrit root 'Bhaj' — meaning to share, participate in, cherish, and serve with wholehearted love. In the Narada Bhakti Sutra, Bhakti is described as 'supreme, selfless love for the Divine.' Unlike complex philosophy or costly rituals, Bhakti transforms every human feeling — joy, longing, gratitude, friendship, and even sorrow — into a gentle bridge straight to God.",
    questions: [
      {
        tag: "What?",
        sanskrit: "किम्",
        heading: "What is Bhakti?",
        summary: "An intimate, loving relationship with the Divine — expressed through remembrance, prayer, music, humility, and selfless service.",
        points: [
          "Not blind belief, but deep emotional harmony — love that asks for nothing selfish in return.",
          "Honors God in any cherished form (Ishta Devata) — Mahadev, Mahavishnu, Shakti, Ganapati — or as the formless Presence.",
          "Sees the same divine spark living inside every person, animal, tree, and moment."
        ]
      },
      {
        tag: "Why?",
        sanskrit: "किमर्थम्",
        heading: "Why follow the path of Bhakti?",
        summary: "The human heart naturally longs to love and be held — Bhakti gives that love a timeless, unbreakable home.",
        points: [
          "Replaces loneliness and restlessness with warmth, gratitude, and quiet trust.",
          "Gentles the ego far more effortlessly than prideful debate or harsh discipline.",
          "Accessible to every heart — saintly poets like Mira, Tukaram, Surdas, Kabir, and Andal lived Bhakti through simple song."
        ]
      },
      {
        tag: "When?",
        sanskrit: "कदा",
        heading: "When can Bhakti be practiced?",
        summary: "In every season of life — both in celebration and in challenge, morning through night.",
        points: [
          "Morning & twilight aarti: lighting a lamp and whispering a heartfelt prayer or shloka.",
          "During daily work: repeating the divine name softly (Ajapa Japa) while cooking, walking, or travelling.",
          "Sacred festivals & quiet moments: Ekadashi, Pradosham, Navaratri, Chaturthi — or simply when the heart feels thankful or heavy."
        ]
      },
      {
        tag: "How?",
        sanskrit: "कथम्",
        heading: "How do you practice Bhakti?",
        summary: "With sincerity over show — simple love offered from the heart outweighs grand outward ceremony.",
        points: [
          "Start with the nine classical ways (Nava Vidha Bhakti) shown right below.",
          "Offer even small gestures — a glass of water, fresh flowers, a softly sung bhajan, or a kind word — with loving presence.",
          "Cultivate the mindset 'I am guided and held' — doing your sincere best and surrendering worry."
        ]
      },
      {
        tag: "Where?",
        sanskrit: "कुत्र",
        heading: "Where does Bhakti live?",
        summary: "First and foremost in the quiet shrine of your own heart — and wherever love, song, and service gather.",
        points: [
          "Your home altar, kitchen, or bedside during quiet prayer.",
          "Temples, pilgrimage towns, and kirtan halls filled with shared devotion and music.",
          "Wherever you serve someone in need with genuine respect and warmth."
        ]
      },
      {
        tag: "Who?",
        sanskrit: "कः",
        heading: "Who can walk the path of Bhakti?",
        summary: "Literally anyone — devotion looks only at the sincerity of the heart, never wealth, scholarliness, or status.",
        points: [
          "Scripture celebrates devotees from every walk of life — Prahlada (a child), Shabari (a humble forest dweller), Hanuman (a selfless servant), and Mirabai (a fearless queen).",
          "No prerequisite of Sanskrit mastery is required — a single whispered prayer in your mother tongue reaches the same Presence."
        ]
      }
    ],
    navaTitle: "Nava Vidha Bhakti — The Nine Forms of Devotion",
    navaSubtitle: "Taught by young devotee Prahlada in the Srimad Bhagavatam (7.5.23–24), these nine classic pathways show that love for the Divine can be lived through listening, song, memory, service, worship, humility, friendship, and complete trust.",
    navaVerse: {
      devanagari: "श्रवणं कीर्तनं विष्णोः स्मरणं पादसेवनम् ।\nअर्चनं वन्दनं दास्यं सख्यमात्मनिवेदनम् ॥\nइति पुंसार्पिता विष्णौ भक्तिश्चेन्नवलक्षणा ।\nक्रियेत भगवत्यद्धा तन्मन्येऽधीतमुत्तमम् ॥",
      english: "śravaṇaṃ kīrtanaṃ viṣṇoḥ smaraṇaṃ pādasevanam |\narcanaṃ vandanaṃ dāsyaṃ sakhyamātmanivedanam ||\niti puṃsārpitā viṣṇau bhaktiścennavalakṣaṇā |\nkriyeta bhagavatyaddhā tanmanye'dhītamuttamam ||",
      meaning: "Listening (Shravanam), singing glories (Kirtanam), remembering (Smaranam), serving the feet (Padasevanam), ritual worship (Archanam), bowing in reverence (Vandanam), loving servitude (Dasyam), sacred friendship (Sakhyam), and complete self-offering (Atmanivedanam) — practicing this ninefold devotion wholeheartedly is the highest learning. — Srimad Bhagavatam (7.5.23–24)"
    },
    navaForms: [
      {
        num: "1",
        name: "Shravanam",
        sanskrit: "श्रवणम्",
        meaning: "Attentive Listening",
        desc: "Listening deeply with an open heart to sacred stories (puranas), stotras, divine names, and the wisdom of saints.",
        exemplar: "Exemplar: King Parikshit",
        practice: "Listen calmly to a stotra, katha, or guided temple story without multitasking."
      },
      {
        num: "2",
        name: "Kirtanam",
        sanskrit: "कीर्तनम्",
        meaning: "Singing & Chanting",
        desc: "Praising and singing the glories of the Divine aloud through bhajans, abhangs, kirtan, or rhythmic mantra chanting.",
        exemplar: "Exemplar: Sage Shukadeva & Narada",
        practice: "Hum a simple bhajan or chant your chosen mantra aloud for a few joyful minutes."
      },
      {
        num: "3",
        name: "Smaranam",
        sanskrit: "स्मरणम्",
        meaning: "Constant Remembrance",
        desc: "Holding the warm memory of the Divine gently inside the mind throughout ordinary tasks, joys, and difficulties.",
        exemplar: "Exemplar: Bhakta Prahlada",
        practice: "Pause briefly between tasks to recall the divine name with gratitude."
      },
      {
        num: "4",
        name: "Padasevanam",
        sanskrit: "पादसेवनम्",
        meaning: "Serving the Sacred Feet",
        desc: "Serving the Divine humbly — expressed practically by caring for temples, elders, nature, and those in need.",
        exemplar: "Exemplar: Goddess Lakshmi & Bharata",
        practice: "Serve family, community, or a quiet sacred space with genuine care and no desire for praise."
      },
      {
        num: "5",
        name: "Archanam",
        sanskrit: "अर्चनम्",
        meaning: "Loving Worship & Offerings",
        desc: "Honoring the Divine tangibly through daily puja — lighting a diya, offering water, flowers, tulasi, bilva, or simple prasad.",
        exemplar: "Exemplar: King Prithu",
        practice: "Keep a calm daily 5-minute offering of light, fragrance, and heartfelt thanks."
      },
      {
        num: "6",
        name: "Vandanam",
        sanskrit: "वन्दनम्",
        meaning: "Reverent Bowing & Humility",
        desc: "Offering heartfelt salutations (pranam) that soften pride and honor the sacred spark in God, gurus, elders, and creation.",
        exemplar: "Exemplar: Akrura",
        practice: "Begin and end the day with a mindful namaskaram in quiet humility."
      },
      {
        num: "7",
        name: "Dasyam",
        sanskrit: "दास्यम्",
        meaning: "Selfless Devoted Service",
        desc: "Acting as a joyful, dependable instrument of good — dedicating one's talents, energy, and duties to the Divine.",
        exemplar: "Exemplar: Sri Hanuman",
        practice: "Approach your daily work as an offering of excellence, reliability, and kindness."
      },
      {
        num: "8",
        name: "Sakhyam",
        sanskrit: "सख्यम्",
        meaning: "Sacred Friendship",
        desc: "Relating to the Divine as your closest, truest friend — speaking honestly without fear, masks, or pretense.",
        exemplar: "Exemplar: Arjuna & Sudama",
        practice: "Share your real hopes, doubts, and gratitude with God like talking to a dear companion."
      },
      {
        num: "9",
        name: "Atmanivedanam",
        sanskrit: "आत्मनिवेदनम्",
        meaning: "Complete Self-Offering",
        desc: "The highest flowering of love — gently offering ego, outcomes, and one's whole life into the wise hands of the Divine.",
        exemplar: "Exemplar: King Bali",
        practice: "Release anxious over-control: do your sincere best and whisper, 'May Your grace guide the rest.'"
      }
    ]
  }
};
