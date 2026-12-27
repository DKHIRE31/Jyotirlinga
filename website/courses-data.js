(function () {
  window.COURSES_DATA = {
    eyebrow: "अध्यात्म Learning Studio",
    title: "Sacred Courses & Guided Programs",
    intro:
      "Structured, approachable programs designed to help devotees chant stotras accurately, read Devanagari Sanskrit, deepen Bhakti and Adhyatma, explore temple heritage, plan stress-free pilgrimages, and build a calm daily sadhana.",
    filters: [
      { id: "all", label: "All Courses (6)" },
      { id: "chanting", label: "Chanting & Sanskrit" },
      { id: "scripture", label: "Scripture & History" },
      { id: "sadhana", label: "Sadhana & Yatra" }
    ],
    courses: [
      {
        id: "stotra-pathan",
        category: "chanting",
        accent: "accent-saffron",
        badge: "Flagship Course",
        sanskrit: "स्तोत्र पठनम्",
        title: "Stotra Pathan: Learn to Chant Correctly",
        subtitle: "Shiva Tandava, Ganapati Atharvashirsha, Vishnu Sahasranama & Devi Stuti",
        format: "Audio plus video, Devanagari and transliteration, pronunciation drills",
        highlight: "Signature program — our strongest fit for devotees",
        description:
          "Master clear Sanskrit pronunciation, metre, breath pauses, and devotional rhythm across four beloved hymns, guided line by line with tanpura accompaniment.",
        modules: [
          "Ganapati Atharvashirsha — opening Shanti Path, verses 1–10 & Phalashruti",
          "Shiva Tandava Stotram — rhythm, compound words & energetic clarity",
          "Vishnu Sahasranama — pacing, breath control & steady group chanting",
          "Devi Stuti (Ya Devi Sarvabhuteshu & Mahishasura Mardini) — tone & devotion"
        ],
        previewLabel: "Preview Stotras Library →",
        previewNav: "ganapati-stotras"
      },
      {
        id: "sanskrit-for-devotees",
        category: "chanting",
        accent: "accent-indigo",
        badge: "Beginner-Friendly",
        sanskrit: "देववाणी संस्कृतम्",
        title: "Sanskrit for Devotees",
        subtitle: "Reading Devanagari & basic shloka meaning",
        format: "Short lessons with quizzes",
        highlight: "Beginner-friendly for a wide audience — no prior background needed",
        description:
          "Move gently from recognizing vowels and conjunct letters in Devanagari to understanding common prayers, mantras, and everyday Bhagavad Gita shlokas without rote intimidation.",
        modules: [
          "Devanagari vowels, consonants & matras read aloud with audio cues",
          "Conjunct letters (samyuktakshara) commonly seen in temple chants",
          "Core spiritual vocabulary: Dharma, Bhakti, Shanti, Atman, Nama & Seva",
          "Quick practice quizzes to read and understand short shlokas independently"
        ],
        previewLabel: "Read Devanagari Stotras →",
        previewNav: "mahadev-stotras"
      },
      {
        id: "nava-vidha-bhakti",
        category: "scripture",
        accent: "accent-rose",
        badge: "9-Module Series",
        sanskrit: "नवविधा भक्ति एवं अध्यात्म",
        title: "Nava Vidha Bhakti & Adhyatma Foundations",
        subtitle: "Nine classical paths of devotion rooted in Srimad Bhagavatam & Gita",
        format: "9-module text and audio course",
        highlight: "Builds directly on our Adhyatma & Bhakti guides",
        description:
          "A calm, nine-part journey exploring inner awareness and each of the nine classical forms of devotion — from Shravanam and Kirtanam to Sakhyam and Atmanivedanam.",
        modules: [
          "Foundations of Adhyatma — What, Why, When, How, Where & Who",
          "Listening & chanting modules: Shravanam, Kirtanam & Smaranam",
          "Service & worship modules: Padasevanam, Archanam & Vandanam",
          "Deep surrender: Dasyam, Sakhyam & Atmanivedanam in daily life"
        ],
        previewLabel: "Read Adhyatma & Bhakti Guide →",
        previewNav: "adhyatma-bhakti"
      },
      {
        id: "jyotirlinga-shaktipeeth-history",
        category: "scripture",
        accent: "accent-amber",
        badge: "Narrated Series",
        sanskrit: "तीर्थ इतिहास एवं महिमा",
        title: "Jyotirlinga & Shaktipeeth History Course",
        subtitle: "Stories, Puranic legends & spiritual significance",
        format: "Narrated lessons",
        highlight: "Extends our temple audio guides with deeper historical context",
        description:
          "Go beyond quick facts to hear the timeless legends, dynastic restorations, sacred geography, and symbolic meanings connecting the 12 Jyotirlingas and revered Shaktipeeths.",
        modules: [
          "Origins of the 12 Jyotirlingas across Shiva Purana & regional lore",
          "Sacred geography of the Shaktipeeths and Devi Upasana traditions",
          "Temple architecture, sanctum traditions & seasonal festival stories",
          "Spiritual symbolism behind each pilgrimage region across India"
        ],
        previewLabel: "Explore 12 Jyotirlingas →",
        previewNav: "explore"
      },
      {
        id: "pilgrimage-planning-masterclass",
        category: "sadhana",
        accent: "accent-teal",
        badge: "Practical Masterclass",
        sanskrit: "तीर्थयात्रा मार्गदर्शिका",
        title: "Pilgrimage Planning Masterclass",
        subtitle: "Budgeting, senior-friendly yatras & seasonal timing",
        format: "Video and checklist",
        highlight: "Actionable checklists paired with verified official portals & travel resources",
        description:
          "Plan peaceful, well-paced family pilgrimages without guesswork — covering realistic budgets, darshan booking safety, accessibility for elders, and ideal travel months.",
        modules: [
          "Official trust portals vs. third-party agents & safe booking steps",
          "Budgeting stay, prasad, ritual fees & multi-city rail/flight routes",
          "Senior-friendly pacing, wheelchair/VIP assistance & medical readiness",
          "Printable seasonal timing matrix & yatra packing checklists"
        ],
        previewLabel: "See Ashtavinayak Route →",
        previewNav: "ganapati-ashtavinayak"
      },
      {
        id: "daily-sadhana-routine",
        category: "sadhana",
        accent: "accent-plum",
        badge: "15 / 21 / 40 Days",
        sanskrit: "दैनिक साधना क्रमः",
        title: "Daily Sadhana Routine",
        subtitle: "A guided 15 / 21 / 40-day program",
        format: "Daily short audio",
        highlight: "Designed for steady daily continuity, focus & lasting habit building",
        description:
          "Start each morning grounded with bite-sized, tanpura-backed audio reflections, a short sankalpa, mantra repetition, and peaceful closing silence tailored to your schedule.",
        modules: [
          "15-day foundation track — 7-minute morning calm & gratitude sankalpa",
          "21-day habit track — pranayama, short stotra chant & mindful reflection",
          "40-day mandala track — deepening japa, scriptural verse & evening wind-down",
          "Gentle continuity reminders for travel days and busy workweeks"
        ],
        previewLabel: "Open Adhyatma Guide →",
        previewNav: "adhyatma-overview"
      }
    ],
    tableTitle: "At-a-Glance Course Overview",
    tableSubtitle: "Quick summary of all six upcoming programs, formats, and focus areas.",
    tableHeaders: ["Course", "Format", "Highlights"],
    tableRows: [
      {
        course: "Stotra Pathan: learn to chant correctly (Shiva Tandava, Ganapati Atharvashirsha, Vishnu Sahasranama, Devi Stuti)",
        format: "Audio plus video, Devanagari and transliteration, pronunciation drills",
        notes: "Signature program — strongest fit"
      },
      {
        course: "Sanskrit for devotees (reading Devanagari, basic shloka meaning)",
        format: "Short lessons with quizzes",
        notes: "Beginner-friendly, wide audience"
      },
      {
        course: "Nava Vidha Bhakti and Adhyatma foundations",
        format: "9-module text and audio course",
        notes: "Builds on our existing Adhyatma & Bhakti guides"
      },
      {
        course: "Jyotirlinga and Shaktipeeth history course (stories and significance)",
        format: "Narrated lessons",
        notes: "Extends our temple audio guides"
      },
      {
        course: "Pilgrimage planning masterclass (budgeting, senior-friendly yatras, seasonal timing)",
        format: "Video and checklist",
        notes: "Practical checklists & travel partner resources"
      },
      {
        course: "Daily sadhana routine (a guided 15/21/40-day program)",
        format: "Daily short audio",
        notes: "Built for steady daily continuity & ongoing guidance"
      }
    ]
  };
})();
