// Adhyatma -> षोडश संस्कार (Shodasha Sanskaras) sub-tab
// Comprehensive, scripture-grounded guide to the 16 Sacred Rites of Passage in Sanatan Dharma.
// Primary sources: Rigveda, Atharvaveda, Yajurveda, Upanishads, Manusmriti, Yajnavalkya Smriti,
// Gautama Dharma Sutra, and the classical Grihya Sutras (Ashvalayana, Apastamba, Paraskara, Gobhila, Baudhayana).
// Zero .innerHTML — pure safe DOM construction matching the rest of अध्यात्म.

(function () {
  "use strict";

  const DATA = {
    eyebrow: "सनातन धर्म • Sacred Rites of Passage",
    title: "षोडश संस्कार",
    subtitle: "The Sixteen Sacred Sanskaras of Sanatan Dharma",
    sanskritQuote: {
      devanagari: "वैदिकैः कर्मभिः पुण्यैर्निषेकादिर्द्विजन्मनाम् ।\nकार्यः शरीरसंस्कारः पावनः प्रेत्य चेह च ॥",
      english: "vaidikaiḥ karmabhiḥ puṇyairniṣekādir dvijanmanām |\nkāryaḥ śarīrasaṃskāraḥ pāvanaḥ pretya ceha ca ||",
      meaning: "Through sacred Vedic rites beginning with Garbhadhana (conception), the body and mind are refined and sanctified — bringing grace and purity both in this world and beyond. — Manusmriti (2.27)",
    },
    intro:
      "The Sanskrit word Saṃskāra (संस्कार) comes from 'sam' (thoroughly, harmoniously) and 'kri' (to make or refine). Just as a goldsmith purifies raw gold and shapes it into a radiant ornament, or a potter molds clay before firing it in the kiln, the 16 Sanskaras gently consecrate every milestone of human life — from before birth, through childhood, learning, family life, and finally the soul's peaceful return to the Divine.",
    pillars: [
      {
        tag: "Meaning",
        sanskrit: "सम्यक् + कृ",
        heading: "What is a Sanskara?",
        summary: "A sacred act of inner refinement that imprints auspicious awareness on mind, heart, and body.",
        points: [
          "Marks life transitions with gratitude, community blessing, and spiritual intention rather than mere habit.",
          "In Vedanta & Yoga, sanskaras also denote deep mental impressions; sacred rites plant sattvic (luminous) impressions.",
          "Each ceremony weaves together Vedic mantra, fire (Agni) as cosmic witness, water for purity, and elders' blessings.",
        ],
      },
      {
        tag: "Purpose",
        sanskrit: "त्रिवृत्तम्",
        heading: "Threefold Classical Goal",
        summary: "Traditional commentators describe three gifts offered by the Shodasha Sanskaras:",
        points: [
          "Śodhana (शोधन) — Cleansing inherited imbalances and cultivating inner purity.",
          "Guṇādhāna (गुणाधान) — Awakening noble virtues: health, memory, humility, courage, and compassion.",
          "Nyūnatā-mārjana (न्यूनता-मार्जन) — Filling deficiencies and protecting the seeker through life's vulnerable stages.",
        ],
      },
      {
        tag: "Scriptures",
        sanskrit: "श्रुति • स्मृति",
        heading: "Primary Scriptural Sources",
        summary: "Rooted in the Vedas and codified across the Dharma Shastras and household ritual manuals:",
        points: [
          "Vedas: Rigveda (notably 10.184, 10.85, 10.16–18), Atharvaveda, and Yajurveda (Taittiriya & Vajasaneyi).",
          "Smritis & Sutras: Manusmriti (Ch. 2), Yajnavalkya Smriti (Ch. 1), and Gautama Dharma Sutra (Ch. 8).",
          "Grihya Sutras: Ashvalayana, Apastamba, Paraskara, Gobhila, Baudhayana, and Sankhayana.",
        ],
      },
      {
        tag: "Tradition",
        sanskrit: "देशाचारः",
        heading: "Regional Expressions Across India",
        summary: "The spiritual essence stays unified while local customs add warmth and cultural beauty:",
        points: [
          "Maharashtra (Marathi): Oti Bharan / Dohale Jevan (Simantonnayana), Barse (Namakarana), Munj (Upanayana), Sodmunj (Samavartana).",
          "South India: Seemantham, Aksharabhyasam, Ayushya Homam, and Upanayanam with Samidadhana.",
          "North & East India: Godh Bharai, Chhathi, Annaprashan / Mukhe Bhaat, Mundan, and Janeu.",
        ],
      },
    ],
    stages: [
      { id: "all", label: "All 16 (षोडश)" },
      { id: "prenatal", label: "Pre-Natal (3)" },
      { id: "childhood", label: "Childhood (6)" },
      { id: "education", label: "Education & Youth (5)" },
      { id: "family", label: "Householder (1)" },
      { id: "final", label: "Final Offering (1)" },
    ],
    sanskaras: [
      {
        num: 1,
        stage: "prenatal",
        stageLabel: "Pre-Natal",
        timing: "Before Conception",
        devanagari: "गर्भाधान",
        name: "Garbhadhana",
        english: "Consecrating the Womb & Sacred Conception",
        verse: {
          devanagari: "विष्णुर्योनिं कल्पयतु त्वष्टा रूपाणि पिंशतु ।\nआ सिञ्चतु प्रजापतिर्धाता गर्भं दधातु ते ॥",
          english: "viṣṇuryoniṃ kalpayatu tvaṣṭā rūpāṇi piṃśatu |\nā siñcatu prajāpatirdhātā garbhaṃ dadhātu te ||",
          meaning: "May Lord Vishnu prepare the womb, may Tvashta fashion noble form, may Prajapati bless with vitality, and may Dhata nourish the child within. — Rigveda (10.184.1)",
        },
        significance:
          "Literally 'placing the seed in the womb,' Garbhadhana sanctifies the union of husband and wife so that welcoming a new soul begins with prayer, emotional harmony, purity of mind, and mutual respect rather than impulse. It honors parenthood as a sacred responsibility to invite a virtuous soul.",
        rituals: [
          "Selection of an auspicious day and calm, sattvic state of body and mind.",
          "Simple homa / prayer invoking Vishnu, Prajapati, Sinivali, and the Ashvini Kumaras for health and grace.",
          "Vows of mutual care, gentleness, and devotion to nurturing future dharma.",
        ],
        references: [
          "Rigveda 10.184.1–3 (Garbha-raksha / Conception Hymn)",
          "Brihadaranyaka Upanishad 6.4 (Consecrated Parenthood)",
          "Manusmriti 2.26–27 & 3.45–48",
          "Ashvalayana Grihya Sutra 1.13 • Paraskara Grihya Sutra 1.11",
        ],
        livingToday:
          "Even without elaborate fire ritual, couples honor its spirit through preconception wellness, calm home atmosphere, prayer, gratitude, and heartfelt shared intention.",
      },
      {
        num: 2,
        stage: "prenatal",
        stageLabel: "Pre-Natal",
        timing: "2nd–3rd Month of Pregnancy",
        devanagari: "पुंसवन",
        name: "Pumsavana",
        english: "Blessing the Vitality & Healthy Growth of the Embryo",
        verse: {
          devanagari: "अग्निष्टे गर्भं रक्षतु पुमांसं जनयात् सुतम् ।\nआयुष्मन्तं महाभागं धर्मिष्ठं कुलवर्धनम् ॥",
          english: "agniṣṭe garbhaṃ rakṣatu pumāṃsaṃ janayāt sutam |\nāyuṣmantaṃ mahābhāgaṃ dharmiṣṭhaṃ kulavardhanam ||",
          meaning: "May the sacred Fire guard this womb, blessing the coming child with long life, good fortune, and steadfast adherence to dharma. — Traditional Pumsavana Sankalpa",
        },
        significance:
          "Performed around the time pregnancy is clearly established (traditionally in the 2nd or 3rd month, as the developing nervous system takes form), Pumsavana prays for the child's strength, longevity, sharp intellect, and emotional balance. While older texts frame 'pum' in traditional gendered terms, modern Vedantic teachers emphasize its universal meaning: praying for vigor, courage, and luminous character for every child — daughter or son alike.",
        rituals: [
          "Vedic Sankalpa and prayers for the safety and steadiness of both mother and fetus.",
          "Traditional Ayurvedic herbal support (such as fresh banyan-shoot extract in milk, noted in Sushruta Samhita — always guided by a qualified physician today).",
          "Uplifting recitations and family blessings surrounding the expectant mother.",
        ],
        references: [
          "Atharvaveda 3.23 & 6.11 (Prenatal Protection & Blessing Hymns)",
          "Sushruta Samhita, Sharirasthana (Garbhini Care & Pumsavana)",
          "Apastamba Grihya Sutra 6.14 • Baudhayana Grihya Sutra 1.9",
          "Yajnavalkya Smriti 1.11",
        ],
        livingToday:
          "Modern families celebrate this as a joyful blessing for maternal nutrition, calm prenatal care, music, and prayers welcoming the child with unconditional love.",
      },
      {
        num: 3,
        stage: "prenatal",
        stageLabel: "Pre-Natal",
        timing: "4th–8th Month of Pregnancy",
        devanagari: "सीमन्तोन्नयन",
        name: "Simantonnayana",
        english: "Parting of the Hair — Uplifting the Mother's Spirit",
        verse: {
          devanagari: "राकामहं सुहवां सुष्टुती हुवे शृणोतु नः सुभगा बोधतु त्मना ।",
          english: "rākāmahaṃ suhavāṃ suṣṭutī huve śṛṇotu naḥ subhagā bodhatu tmanā |",
          meaning: "With heartfelt praise I invoke the gracious Full Moon goddess Raka; may she listen kindly and bless this mother and child with joy and fullness. — Rigveda (2.32.4)",
        },
        significance:
          "Literally 'elevating the hair parting,' Simantonnayana is celebrated to keep the expectant mother serene, cherished, and spiritually uplifted — recognizing that the child in the womb absorbs her thoughts, music, and peace (echoed in the stories of Prahlada and Abhimanyu). Known across India as Dohale Jevan / Oti Bharan (Maharashtra), Seemantham (South), and Godh Bharai (North).",
        rituals: [
          "Husband gently parts the mother's hair upward using darbha grass, a porcupine quill (traditionally), or flowers as a symbol of elevating her mood and protection.",
          "Chanting Rigvedic hymns (especially the Raka Sukta, 2.32.4–5) and singing devotional songs on the veena or voice.",
          "Elders offer fruits, saree/bangles (Oti), nutritious foods, and blessings for safe delivery.",
        ],
        references: [
          "Rigveda 2.32.4–8 (Raka & Sinivali Hymns)",
          "Rigveda 10.184 (Prayer for Healthy Birth)",
          "Ashvalayana Grihya Sutra 1.14 • Gobhila Grihya Sutra 2.7",
          "Yajnavalkya Smriti 1.11",
        ],
        livingToday:
          "A deeply cherished community baby-shower rooted in love: surrounding the mother-to-be with laughter, her favourite sattvic dishes, calming bhajans, and supportive family.",
      },
      {
        num: 4,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "Immediately After Birth",
        devanagari: "जातकर्म",
        name: "Jatakarma",
        english: "Welcoming the Newborn & Awakening Intellect",
        verse: {
          devanagari: "मेधां ते देवः सविता मेधां देवी सरस्वती ।\nमेधां ते अश्विनौ देवावाधत्तां पुष्करस्रजा ॥",
          english: "medhāṃ te devaḥ savitā medhāṃ devī sarasvatī |\nmedhāṃ te aśvinau devāvādhattāṃ puṣkarasrajā ||",
          meaning: "May Lord Savita, Goddess Saraswati, and the lotus-garlanded Ashvini Kumaras bestow bright intelligence and wisdom upon you. — Medhajanana Mantra (Ashvalayana Grihya Sutra 1.15.2)",
        },
        significance:
          "Performed right after birth, Jatakarma formally welcomes the newborn into the human family and into Sanatan Dharma. Traditionally the father touches the baby's tongue with a tiny golden-tipped taste of ghee and honey (modern paediatricians advise checking medical safety before giving anything to a newborn) while whispering 'Veda' and 'Vak' — praying for sharp intellect (Medha), long life (Ayushya), and strength.",
        rituals: [
          "Medhajanana: invoking intelligence and clarity through Vedic mantras whispered gently near the child's ear.",
          "Ayushya: prayers for a long, healthy life free from affliction.",
          "Traditional offering of gratitude by the father and quiet blessing of the mother ('you are the life of this home').",
        ],
        references: [
          "Brihadaranyaka Upanishad 6.4.25–28 (Birth Blessing & 'Veda' Whisper)",
          "Manusmriti 2.29",
          "Ashvalayana Grihya Sutra 1.15 • Paraskara Grihya Sutra 1.16",
          "Yajnavalkya Smriti 1.11",
        ],
        livingToday:
          "Whispering the Gayatri, Om, or a gentle blessing into the newborn's ear and reciting a short prayer of gratitude (always consulting your paediatrician before feeding honey/ghee to an infant).",
      },
      {
        num: 5,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "10th, 11th, or 12th Day",
        devanagari: "नामकरण",
        name: "Namakarana",
        english: "Sacred Naming Ceremony",
        verse: {
          devanagari: "नामधेयं दशम्यां तु द्वादश्यां वास्य कारयेत् ।\nपुण्ये तिथौ मुहूर्ते वा नक्षत्रे वा गुणान्विते ॥",
          english: "nāmadheyaṃ daśamyāṃ tu dvādaśyāṃ vāsya kārayet |\npuṇye tithau muhūrte vā nakṣatre vā guṇānvite ||",
          meaning: "Give the child an auspicious name on the tenth or twelfth day after birth, on a sacred lunar day (tithi), auspicious muhurta, or blessed birth star (nakshatra). — Manusmriti (2.30)",
        },
        significance:
          "A name is the first sacred mantra a child hears thousands of times throughout life. Performed after the initial postnatal rest period (commonly the 12th day — Barse in Maharashtra), Namakarana gives the child an identity aligned with family heritage, noble meaning, and often the birth star (Janma Nakshatra). Calling the child by a divine or virtuous name turns everyday speech into remembrance.",
        rituals: [
          "Purification of the home and sacred cradle (Palna) decorated with flowers.",
          "Consulting the child's Janma Nakshatra (moon star) for the traditional auspicious first syllable.",
          "Whispering the name softly in the child's right ear (often by the father or paternal aunt / atya) and writing it on rice grains.",
          "Singing traditional lullabies (Palna songs) and distributing sweets.",
        ],
        references: [
          "Manusmriti 2.30–33",
          "Paraskara Grihya Sutra 1.17 • Gobhila Grihya Sutra 2.8",
          "Ashvalayana Grihya Sutra 1.15.4–8",
          "Yajnavalkya Smriti 1.12",
        ],
        livingToday:
          "Choose a meaningful, timeless name whose essence you want your child to grow into — and share its story and blessing with family on the naming day.",
      },
      {
        num: 6,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "4th Month (or ~40th Day)",
        devanagari: "निष्क्रमण",
        name: "Nishkramana",
        english: "First Sacred Outing to Sunlight & Temple",
        verse: {
          devanagari: "तच्चक्षुर्देवहितं पुरस्ताच्छुक्रमुच्चरत् ।\nपश्येम शरदः शतं जीवेम शरदः शतम् ॥",
          english: "taccakṣurdevahitaṃ purastācchukramuccarat |\npaśyema śaradaḥ śataṃ jīvema śaradaḥ śatam ||",
          meaning: "That radiant Sun, the auspicious eye appointed by the gods, rises in the east — may we behold a hundred autumns, may we live a hundred joyful years. — Rigveda (7.66.16) / Yajurveda (36.24)",
        },
        significance:
          "Literally 'stepping out,' Nishkramana introduces the infant to the vast living cosmos — morning sunlight, fresh air, sky, trees, earth, and the neighborhood temple. It marks the child's first gentle emergence from the protective nursery into relationship with nature and the Divine presence pervading creation.",
        rituals: [
          "Baby is bathed, dressed in fresh cotton clothes, and carried out by parents to behold the morning Sun (and traditionally the gentle Moon at night).",
          "Chanting the Sun hymn ('Tacchakshuḥ...') asking for strong eyesight, clear senses, and 100 healthy years.",
          "First visit to a local shrine or family Ishta Devata to seek protection and grace.",
        ],
        references: [
          "Rigveda 7.66.16 & Shukla Yajurveda 36.24 (Surya Darshana Mantra)",
          "Manusmriti 2.34",
          "Paraskara Grihya Sutra 1.17.5–6 • Gobhila Grihya Sutra 2.8",
          "Yajnavalkya Smriti 1.12",
        ],
        livingToday:
          "Take the baby outside into soft morning light, speak a short blessing of gratitude to nature and the Sun, and make a quiet first family visit to your favourite temple.",
      },
      {
        num: 7,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "6th Month",
        devanagari: "अन्नप्राशन",
        name: "Annaprashana",
        english: "First Feeding of Sacred Solid Food",
        verse: {
          devanagari: "अन्नं ब्रह्मेति व्यजानात् ।\nअन्नाद्ध्येव खल्विमानि भूतानि जायन्ते ॥",
          english: "annaṃ brahmeti vyajānāt |\nannāddhyeva khalvimāni bhūtāni jāyante ||",
          meaning: "Know food (Anna) to be Brahman itself — for truly from food all beings are born, by food they are sustained, and into it they merge. — Taittiriya Upanishad (3.2.1)",
        },
        significance:
          "At around six months, the infant transitions from milk alone to wholesome solid nourishment. In Sanatan Dharma, food is revered as sacred energy ('Annam Brahma'). Offering the very first spoonful of sweetened rice kheer (payasam) teaches lifelong reverence for food, gratitude to farmers and Mother Earth, and mindful sattvic eating. Widely celebrated as Mukhe Bhaat (Bengal), Choroonu (Kerala), and Ushtavan (Maharashtra).",
        rituals: [
          "Offering simple sattvic kheer (rice cooked in milk with a touch of ghee/jaggery) to the family deity first as Naivedya.",
          "Father, mother, or maternal uncle (mama) gently feeds a tiny first spoonful with prayers for health, vigour, and pure speech.",
          "Playful regional custom (e.g., Kerala/Bengal) placing a book, pen, coin, clay, and food nearby to smile at what the child reaches for first.",
        ],
        references: [
          "Taittiriya Upanishad 3.2.1 (Annam Brahma)",
          "Manusmriti 2.34",
          "Ashvalayana Grihya Sutra 1.16 • Paraskara Grihya Sutra 1.19",
          "Yajnavalkya Smriti 1.12",
        ],
        livingToday:
          "Aligned beautifully with modern paediatric guidance (~6 months complementary feeding): pause to thank the Divine before offering the very first pure, home-cooked grain.",
      },
      {
        num: 8,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "1st or 3rd Year",
        devanagari: "चूडाकर्म / मुण्डन",
        name: "Chudakarana (Mundana)",
        english: "First Tonsure — Letting Go & Fresh Clarity",
        verse: {
          devanagari: "येनावपत् सविता क्षुरेण सोमस्य राज्ञो वरुणस्य विद्वान् ।\nतेन ब्रह्माणो वपतेदमस्य गोमानश्ववान् अयमस्तु प्रजावान् ॥",
          english: "yenāvapat savitā kṣureṇa somasya rājño varuṇasya vidvān |\ntena brahmāṇo vapatedamasya gomānaśvavān ayamastu prajāvān ||",
          meaning: "With the same sacred care with which Savita blessed Soma and Varuna, let this child's hair be trimmed — may this child grow rich in health, vigor, and noble lineage. — Atharvaveda (6.68.3)",
        },
        significance:
          "Performed in the 1st or 3rd year (often at a cherished Kuladeva/Kuladevi temple such as Tirupati, Jejuri, Tuljapur, or a family shrine), Chudakarana trims away the baby hair carried from the womb. Spiritually it symbolizes shedding past residual tendencies (vasanas), humility, and welcoming cool clarity of head and mind for learning.",
        rituals: [
          "Offering prayer at the home altar or pilgrimage temple before trimming the hair.",
          "Warming and moistening the hair gently, placing a tiny tuft with sacred blessing, and trimming with prayers for long life and sharp intellect.",
          "Applying cooling sandalwood paste (chandan) afterwards; traditionally feeding the poor or offering dakshina.",
        ],
        references: [
          "Atharvaveda 6.68.1–3 (First Hair-Cutting Hymn)",
          "Manusmriti 2.35",
          "Ashvalayana Grihya Sutra 1.17 • Gobhila Grihya Sutra 2.9",
          "Yajnavalkya Smriti 1.12",
        ],
        livingToday:
          "Many families fulfill this at their ancestral deity's temple as a humble thanksgiving offering combined with charity (Annadaan).",
      },
      {
        num: 9,
        stage: "childhood",
        stageLabel: "Childhood",
        timing: "3rd or 5th Year",
        devanagari: "कर्णवेध",
        name: "Karnavedha",
        english: "Sacred Ear Piercing — Listening to Truth",
        verse: {
          devanagari: "भद्रं कर्णेभिः शृणुयाम देवा भद्रं पश्येमाक्षभिर्यजत्राः ।",
          english: "bhadraṃ karṇebhiḥ śṛṇuyāma devā bhadraṃ paśyemākṣabhiryajatrāḥ |",
          meaning: "O Devas, may we hear with our ears only what is auspicious and true; may we behold with our eyes only what is noble and pure. — Rigveda (1.89.8)",
        },
        significance:
          "Karnavedha gently pierces the earlobes with gold or silver wire (for both boys and girls in traditional India). Spiritually, the ears are the gateway of Shravanam — hearing sacred wisdom, music, and kind truth. In classical Ayurveda (Sushruta Samhita), gentle stimulation of the earlobe marma point is also traditionally associated with alertness and wellness.",
        rituals: [
          "Brief prayer facing the morning Sun; right ear traditionally pierced first for boys and left ear first for girls.",
          "Chanting 'Bhadram Karnebhih...' praying that the child always loves truth and wisdom.",
          "Comforting the child with sweets, affection, and blessings from elders.",
        ],
        references: [
          "Rigveda 1.89.8 (Shanti Mantra for Auspicious Hearing)",
          "Sushruta Samhita, Chikitsasthana 16 (Karnavedha Vidhi)",
          "Paraskara Grihya Sutra (Supplement) • Katyayana Sutra tradition",
          "Classical Smriti Samgraha (Viramitrodaya Sanskara Prakasha)",
        ],
        livingToday:
          "Always performed hygienically with sterile equipment by a trained specialist or paediatrician, framed with the timeless prayer to listen wisely and kindly.",
      },
      {
        num: 10,
        stage: "education",
        stageLabel: "Education & Youth",
        timing: "Around Age 4–5 Years",
        devanagari: "विद्यारम्भ",
        name: "Vidyarambha (Aksharabhyasa)",
        english: "Sacred Beginning of Learning & Alphabet",
        verse: {
          devanagari: "ॐ श्री गणेशाय नमः । सरस्वति नमस्तुभ्यं वरदे कामरूपिणि ।\nविद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥",
          english: "oṃ śrī gaṇeśāya namaḥ | sarasvati namastubhyaṃ varade kāmarūpiṇi |\nvidyārambhaṃ kariṣyāmi siddhirbhavatu me sadā ||",
          meaning: "Salutations to Sri Ganesha! O Goddess Saraswati, bestower of blessings and wisdom, I begin my journey of learning — may grace and understanding always shine upon me. — Traditional Vidyarambha Prayer",
        },
        significance:
          "Also called Aksharabhyasa or Hate Khori, Vidyarambha marks the joyous day a young child writes their very first sacred letters — 'ॐ' (Om), 'श्री गणेशाय नमः', or the first syllable of their mother tongue — on a tray of raw rice or a slate using turmeric or chalk. It teaches that true education is sacred, humble, and meant to serve humanity, often performed on Vijayadashami (Dasara) or Vasant Panchami.",
        rituals: [
          "Invoking Sri Ganesha (remover of obstacles) and Goddess Saraswati (embodiment of knowledge, arts, and speech).",
          "Elder or teacher guides the child's forefinger to trace 'ॐ' in a brass plate filled with raw white rice.",
          "Honouring books, notebooks, and writing tools with a flower and tilak.",
        ],
        references: [
          "Shankaracharya & Classical Vidyarambha Tradition",
          "Mundaka Upanishad 1.1.4 (Para & Apara Vidya — Inner & Outer Knowledge)",
          "Viramitrodaya Sanskara Prakasha • Nirnaya Sindhu (Vijayadashami / Vasant Panchami Muhurta)",
          "Skanda Purana (Regional Aksharabhyasa traditions, e.g., Basara & Kollur)",
        ],
        livingToday:
          "Celebrate a child's first day of school or preschool with a 10-minute puja of books and pens, writing 'ॐ' on rice together, and sharing the joy of lifelong curiosity.",
      },
      {
        num: 11,
        stage: "education",
        stageLabel: "Education & Youth",
        timing: "Ages 7–12 Years (Tradition Varies)",
        devanagari: "उपनयन / मुञ्ज",
        name: "Upanayana (Yagnopavita)",
        english: "Sacred Thread Initiation & Awakening of the Gayatri",
        verse: {
          devanagari: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं ।\nभर्गो देवस्य धीमहि धियो यो नः प्रचोदयात् ॥",
          english: "oṃ bhūr bhuvaḥ svaḥ tat savitur vareṇyam |\nbhargo devasya dhīmahi dhiyo yo naḥ pracodayāt ||",
          meaning: "We meditate upon the radiant splendour of the Supreme Creator (Savita); may that Divine Light inspire and illumine our intellect. — Rigveda (3.62.10, Gayatri Mantra)",
        },
        significance:
          "Literally 'leading near (to the Guru and to the inner Self),' Upanayana is revered as a spiritual second birth (Dvija) into self-discipline, daily prayer (Sandhyavandanam), and higher study. Known in Maharashtra as Munj (मुंज), the initiate receives the sacred Yagnopavita (three strands symbolizing three sacred debts — Deva, Rishi, and Pitri Rina — and purity of thought, word, and deed) and the luminous Gayatri Mantra.",
        rituals: [
          "Yagnopavita Dharana: wearing the sacred thread with reverence and commitment to noble conduct.",
          "Brahmopadesha: the father/guru whispers the Gayatri Mantra into the initiate's ear under a silk shawl.",
          "Bhiksha: asking for alms symbolically from mother first to cultivate humility and gratitude toward those who sustain learning.",
          "Agnikarya / Samidadhana: lighting the sacred learning fire, symbolizing keeping the flame of curiosity and duty alive.",
        ],
        references: [
          "Rigveda 3.62.10 (Gayatri Mantra) & Atharvaveda 11.5 (Brahmacharya Sukta)",
          "Shatapatha Brahmana 11.5.4 (Upanayana Ceremony)",
          "Manusmriti 2.36–64 & 2.69",
          "Ashvalayana Grihya Sutra 1.19–22 • Apastamba Grihya Sutra 4.10–11",
        ],
        livingToday:
          "Many modern communities inclusively honour young seekers — boys and girls alike — through Gayatri initiation, daily 5-minute gratitude/meditation, and pledging integrity and respect for teachers.",
      },
      {
        num: 12,
        stage: "education",
        stageLabel: "Education & Youth",
        timing: "Shortly After Upanayana",
        devanagari: "वेदारम्भ",
        name: "Vedarambha",
        english: "Commencing the Study of Sacred Wisdom",
        verse: {
          devanagari: "ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै ।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै ॥",
          english: "oṃ saha nāvavatu | saha nau bhunaktu | saha vīryaṃ karavāvahai |\ntejasvi nāvadhītamastu mā vidviṣāvahai ||",
          meaning: "May the Divine protect us both (teacher and student); may we be nourished together; may we strive together with strength; may our study be luminous and free of envy or discord. — Taittiriya Upanishad (2.2.2) / Katha Upanishad Shanti Patha",
        },
        significance:
          "While Upanayana prepares the vessel, Vedarambha opens the door to deep, structured study of the Vedas, Upanishads, grammar, ethics, mathematics, astronomy, music, and life skills under the loving mentorship of a Guru. Its central prayer reminds both teacher and student that true knowledge flourishes in mutual respect, humility, and harmony.",
        rituals: [
          "Chanting the Guru–Shishya Shanti Mantra ('Saha Navavatu...').",
          "Invoking the Vedic sage of one's lineage (Rishi) and reciting the opening verse of the chosen Veda or scripture.",
          "Pledging daily Swadhyaya (self-study) with patience and truthfulness.",
        ],
        references: [
          "Taittiriya Upanishad 2.2.2 (Guru–Shishya Invocation)",
          "Brihadaranyaka Upanishad 6.2 & Chandogya Upanishad 4.4 (Classical Gurukula Study)",
          "Manusmriti 2.71–73 & 2.165",
          "Vyasa Smriti & Viramitrodaya Sanskara Prakasha",
        ],
        livingToday:
          "Even ten quiet minutes each day studying one verse of the Bhagavad Gita, Upanishads, or saint poetry keeps Vedarambha vibrantly alive at any age.",
      },
      {
        num: 13,
        stage: "education",
        stageLabel: "Education & Youth",
        timing: "Around Age 16 (Youth / Coming of Age)",
        devanagari: "केशान्त / गोदान",
        name: "Keshanta (Godana)",
        english: "Coming of Age — Stepping into Mature Responsibility",
        verse: {
          devanagari: "तपः श्रद्धे ये ह्युपवसन्त्यरण्ये शान्ता विद्वांसो भैक्ष्यचर्यां चरन्तः ।",
          english: "tapaḥ śraddhe ye hyupavasantyaraṇye śāntā vidvāṃso bhaikṣyacaryāṃ carantaḥ |",
          meaning: "Those serene seekers who live in discipline and faith, mastering their senses through steady wisdom, shine brightly toward the highest truth. — Mundaka Upanishad (1.2.11)",
        },
        significance:
          "Literally 'shaving the beard/hair' (also called Godana because of the traditional charitable gift of a cow), Keshanta marks the transition from childhood into young adulthood around age 16. It reminds the youth to channel growing strength, emotion, and freedom into self-control, dignity, respect for elders, and service — rather than restlessness.",
        rituals: [
          "First ceremonial shaving/grooming accompanied by Vedic mantras for poise and character.",
          "Renewing vows of truthfulness, healthy habits, and focused learning for one year following the rite.",
          "Act of Daan (generosity) thanking the teacher and community.",
        ],
        references: [
          "Manusmriti 2.65 (Keshanta in the 16th Year)",
          "Ashvalayana Grihya Sutra 1.18 • Paraskara Grihya Sutra 2.1",
          "Gobhila Grihya Sutra 3.1 • Yajnavalkya Smriti 1.36",
          "Mundaka Upanishad 1.2.11",
        ],
        livingToday:
          "A wonderful modern milestone around the 16th birthday: recognizing a teenager's growing maturity with a family blessing, mentoring conversation, and an act of charitable giving.",
      },
      {
        num: 14,
        stage: "education",
        stageLabel: "Education & Youth",
        timing: "Completion of Formal Education",
        devanagari: "समावर्तन",
        name: "Samavartana (Snataka)",
        english: "Sacred Graduation & Convocation of Character",
        verse: {
          devanagari: "सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।\nमातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव ॥",
          english: "satyaṃ vada | dharmaṃ cara | svādhyāyānmā pramadaḥ |\nmātṛdevo bhava | pitṛdevo bhava | ācāryadevo bhava | atithidevo bhava ||",
          meaning: "Speak the truth. Walk in righteousness (dharma). Never neglect self-study. Revere your mother, father, teacher, and guest as the Divine. — Taittiriya Upanishad (1.11.1–2)",
        },
        significance:
          "Literally 'returning home from the Guru's abode,' Samavartana is Sanatan Dharma's timeless convocation ceremony (also remembered as Sodmunj in Maharashtra). Having completed student life (Brahmacharya), the graduate (Snataka) takes a ceremonial bath, receives the Guru's timeless ethical farewell from the Taittiriya Upanishad, and steps gracefully into society ready for livelihood, family, and service.",
        rituals: [
          "Offering heartfelt Guru Dakshina in gratitude for the years of patient mentorship.",
          "Ceremonial bath (Snana) signifying readiness to step into responsible adulthood.",
          "Reciting the timeless Taittiriya Upanishad convocation address ('Satyam Vada, Dharmam Chara...').",
        ],
        references: [
          "Taittiriya Upanishad 1.11.1–4 (The Classic Vedic Convocation Address)",
          "Ashvalayana Grihya Sutra 3.8–9 • Paraskara Grihya Sutra 2.6",
          "Manusmriti 3.4 & 4.1",
          "Yajnavalkya Smriti 1.51",
        ],
        livingToday:
          "Read the 10 lines of Taittiriya Upanishad 1.11 aloud at any school, college, or career milestone — its advice on truth, kindness, humility, and lifelong learning remains unmatched.",
      },
      {
        num: 15,
        stage: "family",
        stageLabel: "Householder",
        timing: "Entering Grihastha Ashrama",
        devanagari: "विवाह",
        name: "Vivaha",
        english: "Sacred Marriage — Partnership in Dharma",
        verse: {
          devanagari: "गृभ्णामि ते सौभगत्वाय हस्तं मया पत्या जरदष्टिर्यथासः ।",
          english: "gṛbhṇāmi te saubhagatvāya hastaṃ mayā patyā jaradaṣṭiryathāsaḥ |",
          meaning: "I take your hand in mine for lifelong grace and well-being, that we may walk together into ripe old age in love and harmony. — Rigveda (10.85.36, Surya Sukta)",
        },
        significance:
          "Vivaha inaugurates the Grihastha (householder) stage — celebrated in the Vedas as the pillar supporting all other stages of society. It is not merely a social contract, but a sacred spiritual partnership (Sahadharmini / Sahadharma) uniting two souls and two families around shared values of love, nourishment, generosity, honesty, and lifelong friendship with Agni (sacred fire) as eternal witness.",
        rituals: [
          "Kanyadana & Panigrahana: trusting handover of blessings and clasping hands with the Rigvedic vow.",
          "Mangala Phera / Laja Homa: circumambulating the sacred fire offering prayers for prosperity and unity.",
          "Saptapadi (Seven Sacred Steps): walking seven steps together pledging nourishment, strength, prosperity, family harmony, noble progeny, health, and eternal friendship.",
          "Mangalsutra / Sindoor & Arundhati-Dhruva Darshana: gazing at the twin stars as emblems of steadfast devotion.",
        ],
        references: [
          "Rigveda 10.85 (Surya Sukta — Classical Vedic Marriage Hymn)",
          "Atharvaveda 14.1–2 (Wedding Hymns of Harmony)",
          "Manusmriti 3.20–42 & 9.101–102",
          "Ashvalayana Grihya Sutra 1.5–8 • Apastamba Grihya Sutra 2.4–6",
        ],
        livingToday:
          "Honour anniversaries by revisiting the Saptapadi promises — especially the seventh step: 'Sakha saptapada bhava' — 'having walked seven steps together, may we remain truest friends forever.'",
      },
      {
        num: 16,
        stage: "final",
        stageLabel: "Final Offering",
        timing: "After Passing from the Body",
        devanagari: "अन्त्येष्टि",
        name: "Antyeshti",
        english: "The Final Sacred Offering & Peaceful Journey",
        verse: {
          devanagari: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥",
          english: "vāsāṃsi jīrṇāni yathā vihāya navāni gṛhṇāti naro'parāṇi |\ntathā śarīrāṇi vihāya jīrṇānyanyāni saṃyāti navāni dehī ||",
          meaning: "Just as a person sets aside worn-out garments and puts on new ones, the eternal soul gracefully sets aside the worn-out body and moves onward. — Bhagavad Gita (2.22)",
        },
        significance:
          "Literally 'the final sacrifice (yajna),' Antyeshti is the concluding act of love, gratitude, and surrender in Sanatan Dharma. With dignified prayer, the body is peacefully returned to the five great elements (Pancha Mahabhuta — earth, water, fire, air, and space), while the immortal soul (Atman) is sent forward on its onward journey with chants for liberation, light, and eternal peace.",
        rituals: [
          "Chanting calming verses from the Bhagavad Gita (Ch. 2 & 15) and sacred names of the Lord ('Ram Naam Satya Hai', 'Om Namah Shivaya').",
          "Gentle bathing, anointing with tulsi/ghee/flowers, and dignified procession with relatives.",
          "Cremation with sacred Vedic hymns entrusting the soul to Agni, followed by Asthi Visarjana (immersion of ashes in a sacred river) and 10–13 days of Shraddha prayers for peace.",
        ],
        references: [
          "Rigveda 10.16 & 10.18 (Classical Funeral & Peace Hymns)",
          "Bhagavad Gita 2.20–27 & 8.5–6 (Immortality of the Atman)",
          "Garuda Purana (Preta Kalpa — Traditional Observances)",
          "Ashvalayana Grihya Sutra 4.1–6 • Taittiriya Aranyaka 6",
        ],
        livingToday:
          "Performed with quiet compassion, unity, and charity (Annadaan / tree planting in memory of loved ones), reminding us to live every day with love, forgiveness, and awareness.",
      },
    ],
    comparisonTitle: "How Classical Scriptures Count the Sanskaras",
    comparisonSubtitle:
      "Most modern households follow the 16 Shodasha Sanskaras summarized below, though older Dharma Sutras also count daily sacrifices among the sacred rites:",
    comparisonRows: [
      { source: "Common Shodasha Canon (Vyasa Smriti & medieval digests)", count: "16", note: "The beloved pan-Indian sequence from Garbhadhana through Antyeshti shown above." },
      { source: "Manusmriti (Ch. 2.26–67, Ch. 3)", count: "13", note: "Details rites from Garbhadhana through Vivaha; treats Antyeshti separately as Pitrimedha." },
      { source: "Yajnavalkya Smriti (Ch. 1.10–14)", count: "12–16", note: "Concise legal-ritual summary pairing seamlessly with the Grihya Sutras." },
      { source: "Gautama Dharma Sutra (Ch. 8.14–24)", count: "40", note: "Includes the core life rites plus 7 Pakayajnas, 7 Haviryajnas, and 7 Somayajnas." },
      { source: "Grihya Sutras (Ashvalayana, Apastamba, Paraskara, Gobhila)", count: "12–18", note: "Earliest household manuals giving step-by-step mantras & regional shakha variations." },
    ],
    note: "Note on scripture & custom: Minor details (age window, exact mantra recension, regional name, or muhurta) naturally vary across Rigvedi, Yajurvedi, Samavedi, and regional traditions. For performing any ceremony in your family, always consult a knowledgeable, compassionate purohit or family elder who honours your lineage.",
  };

  let activeStage = "all";

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((c) => {
        if (c === null || c === undefined || c === false) return;
        node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
      });
    }
    return node;
  }

  function buildQuoteCard(q) {
    return el("div", { class: "adhyatma-quote-card" }, [
      el("p", { class: "adhyatma-quote-dev", text: q.devanagari }),
      el("p", { class: "adhyatma-quote-eng", text: q.english }),
      el("p", { class: "adhyatma-quote-mean", text: q.meaning }),
    ]);
  }

  function buildSanskaraCard(s) {
    const numStr = String(s.num).padStart(2, "0");
    return el("article", { class: `sanskara-card stage-${s.stage}` }, [
      el("div", { class: "sanskara-card-head" }, [
        el("div", { class: "sanskara-num-badge", text: numStr }),
        el("div", { class: "sanskara-title-wrap" }, [
          el("div", { class: "sanskara-meta-pills" }, [
            el("span", { class: "sanskara-stage-pill", text: s.stageLabel }),
            el("span", { class: "sanskara-time-pill", text: s.timing }),
          ]),
          el("h4", { class: "sanskara-dev", text: `${s.devanagari}` }),
          el("div", { class: "sanskara-name", text: `${s.name} — ${s.english}` }),
        ]),
      ]),

      el("div", { class: "sanskara-verse-box" }, [
        el("p", { class: "sanskara-verse-dev", text: s.verse.devanagari }),
        el("p", { class: "sanskara-verse-eng", text: s.verse.english }),
        el("p", { class: "sanskara-verse-mean", text: s.verse.meaning }),
      ]),

      el("p", { class: "sanskara-significance", text: s.significance }),

      el("div", { class: "sanskara-details-grid" }, [
        el("div", { class: "sanskara-mini-box" }, [
          el("h5", { text: "Key Observances" }),
          el("ul", {}, s.rituals.map((r) => el("li", { text: r }))),
        ]),
        el("div", { class: "sanskara-mini-box is-refs" }, [
          el("h5", { text: "Scripture & References" }),
          el("ul", {}, s.references.map((r) => el("li", { text: r }))),
        ]),
      ]),

      el("div", { class: "sanskara-living-note" }, [
        el("strong", { text: "Living the Essence Today: " }),
        el("span", { text: s.livingToday }),
      ]),
    ]);
  }

  function render() {
    const host = document.getElementById("adhyatmaSanskarasContent");
    if (!host) return;

    const header = el("div", { class: "adhyatma-header" }, [
      el("span", { class: "adhyatma-eyebrow", text: DATA.eyebrow }),
      el("h2", { class: "sanskara-main-title", text: DATA.title }),
      el("p", { class: "sanskara-main-sub", text: DATA.subtitle }),
      el("p", { class: "adhyatma-intro", text: DATA.intro }),
    ]);

    const pillarsGrid = el(
      "div",
      { class: "adhyatma-qa-grid" },
      DATA.pillars.map((p) =>
        el("article", { class: "adhyatma-qa-card" }, [
          el("div", { class: "adhyatma-qa-top" }, [
            el("span", { class: "adhyatma-qa-pill", text: p.tag }),
            el("span", { class: "adhyatma-qa-sanskrit notranslate", translate: "no", text: p.sanskrit }),
          ]),
          el("h4", { text: p.heading }),
          el("p", { class: "adhyatma-qa-summary", text: p.summary }),
          el("ul", { class: "adhyatma-qa-list" }, p.points.map((pt) => el("li", { text: pt }))),
        ])
      )
    );

    const listHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: "All Sixteen Sanskaras (क्रमशः १६ संस्कार)" }),
      el("p", { text: "Filter by life stage below or read sequentially from before birth to the soul's final offering." }),
    ]);

    const cardsWrap = el("div", { class: "sanskara-list" });
    const stageBar = el("div", { class: "sanskara-stage-bar", role: "tablist", "aria-label": "Filter Sanskaras by life stage" });

    const paintList = () => {
      const items = activeStage === "all"
        ? DATA.sanskaras
        : DATA.sanskaras.filter((s) => s.stage === activeStage);
      cardsWrap.replaceChildren(...items.map(buildSanskaraCard));
      stageBar.querySelectorAll(".sanskara-stage-btn").forEach((b) => {
        const isAct = b.dataset.stage === activeStage;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-selected", isAct ? "true" : "false");
      });
    };

    stageBar.replaceChildren(
      ...DATA.stages.map((st) =>
        el("button", {
          type: "button",
          role: "tab",
          class: `sanskara-stage-btn${st.id === activeStage ? " active" : ""}`,
          "data-stage": st.id,
          "aria-selected": st.id === activeStage ? "true" : "false",
          text: st.label,
          onclick: () => {
            activeStage = st.id;
            paintList();
          },
        })
      )
    );
    paintList();

    // Scriptural Comparison Table
    const compHead = el("div", { class: "adhyatma-subhead" }, [
      el("h3", { text: DATA.comparisonTitle }),
      el("p", { text: DATA.comparisonSubtitle }),
    ]);

    const tableWrap = el("div", { class: "sanskara-table-wrap" }, [
      el("table", { class: "sanskara-table" }, [
        el("thead", {}, [
          el("tr", {}, [
            el("th", { text: "Classical Text / Tradition" }),
            el("th", { class: "num", text: "Count" }),
            el("th", { text: "Notes" }),
          ]),
        ]),
        el(
          "tbody",
          {},
          DATA.comparisonRows.map((r) =>
            el("tr", {}, [
              el("td", {}, [el("strong", { text: r.source })]),
              el("td", { class: "num" }, [el("span", { class: "sanskara-count-pill", text: r.count })]),
              el("td", { text: r.note }),
            ])
          )
        ),
      ]),
    ]);

    const noteCard = el("p", { class: "sanskara-disclaimer", text: DATA.note });

    const ctaRow = el("div", { class: "adhyatma-cta-row" }, [
      el("button", {
        type: "button",
        class: "btn btn-primary",
        text: "← Back to Adhyatma",
        onclick: () => {
          const btn = document.querySelector('[data-nav="adhyatma-overview"]');
          if (btn) btn.click();
        },
      }),
      el("button", {
        type: "button",
        class: "btn btn-secondary",
        text: "Explore Bhakti →",
        onclick: () => {
          const btn = document.querySelector('[data-nav="adhyatma-bhakti"]');
          if (btn) btn.click();
        },
      }),
      el("button", {
        type: "button",
        class: "btn btn-outline sanskara-cta-light",
        text: "Astrology & Muhurta →",
        onclick: () => {
          const btn = document.querySelector('[data-nav="adhyatma-astrology"]');
          if (btn) btn.click();
        },
      }),
    ]);

    host.replaceChildren(
      header,
      buildQuoteCard(DATA.sanskritQuote),
      pillarsGrid,
      listHead,
      stageBar,
      cardsWrap,
      compHead,
      tableWrap,
      noteCard,
      ctaRow
    );
  }

  window.ADHYATMA_SANSKARAS = {
    render,
    _data: DATA,
  };
})();
