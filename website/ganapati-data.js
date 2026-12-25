/* Verified catalog of 25 sacred Ganapati sanctuaries across India + complete Maharashtra Ashtavinayak Yatra guide */
window.GANAPATI_DATA = {
  stotramInvocation:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",

  presets: [
    {
      id: "ashtavinayak_traditional",
      title: "Ashtavinayak Yatra (Shastric Parikrama)",
      subtitle: "Morgaon → Siddhatek → Pali → Mahad → Theur → Lenyadri → Ozar → Ranjangaon",
      durationLabel: "2–3 Days • ~650 km Loop",
      templeIds: ["morgaon", "siddhatek", "pali", "mahad", "theur", "lenyadri", "ozar", "ranjangaon"],
      bestFor: "Prescribed traditional Maharashtra Ashtavinayak sequence beginning and concluding at Morgaon"
    },
    {
      id: "mumbai_konkan_ganesh",
      title: "Mumbai, Titwala & Konkan Swayambhu Trail",
      subtitle: "Siddhivinayak Mumbai → Titwala → Pali → Mahad → Ganpatipule",
      durationLabel: "4 Days • ~480 km Coast & Sahyadri",
      templeIds: ["siddhivinayak_mumbai", "titwala", "pali", "mahad", "ganpatipule"],
      bestFor: "Coastal Konkan sands, Prabhadevi sanctum, Kalu river shrine & Raigad Ashtavinayak"
    },
    {
      id: "pune_manache_maratha",
      title: "Pune Heritage & Deccan Ganapati Trail",
      subtitle: "Dagdusheth Pune → Theur → Morgaon → Ranjangaon → Lenyadri → Ozar",
      durationLabel: "3 Days • ~340 km",
      templeIds: ["dagdusheth", "theur", "morgaon", "ranjangaon", "lenyadri", "ozar"],
      bestFor: "Pune's revered Manacha Ganpati & all six Pune-district Ashtavinayak shrines"
    },
    {
      id: "malwa_rajputana_ganesh",
      title: "Malwa, Mewar & Rajputana Ganesh",
      subtitle: "Chintaman Ujjain → Khajrana Indore → Trinetra Ranthambore → Moti Dungri Jaipur",
      durationLabel: "5 Days • ~780 km",
      templeIds: ["chintaman_ujjain", "khajrana", "ranthambore", "moti_dungri"],
      bestFor: "Ancient Shipra valley, Holkar capital, UNESCO hill fort & Jaipur's Aravalli ridge"
    },
    {
      id: "south_vinayaka_trail",
      title: "Southern Rock-Cut & Coastal Vinayaka",
      subtitle: "Kanipakam → Kurudumale → Dodda Ganapathi → Manakula → Ucchi Pillayar → Pillayarpatti → Madhur → Idagunji",
      durationLabel: "9 Days • ~1,740 km",
      templeIds: ["kanipakam", "kurudumale", "dodda_ganapathi", "manakula", "ucchi_pillayar", "pillayarpatti", "madhur", "idagunji"],
      bestFor: "Pallava rock caves, Kaveri Rockfort pinnacle, Coromandel coast & Sahyadri–Malabar shores"
    },
    {
      id: "full_ganapati_25",
      title: "All 25 Pan-India Ganapati Sanctuaries",
      subtitle: "Complete national Ganapati atlas from Sikkim's Himalayas to Tamil Nadu caves",
      durationLabel: "28–34 Days • Grand Yatra",
      templeIds: [
        "morgaon", "siddhatek", "pali", "mahad", "theur", "lenyadri", "ozar", "ranjangaon",
        "siddhivinayak_mumbai", "dagdusheth", "ganpatipule", "titwala",
        "chintaman_ujjain", "khajrana", "ranthambore", "moti_dungri",
        "kanipakam", "pillayarpatti", "ucchi_pillayar", "manakula",
        "idagunji", "dodda_ganapathi", "kurudumale", "madhur", "ganesh_tok"
      ],
      bestFor: "Lifetime pan-India Vinayaka Tirtha pilgrimage across 10 states & territories"
    }
  ],

  temples: [
    {
      id: "morgaon",
      order: 1,
      ashtavinayakOrder: 1,
      trunkSide: "Vamamukhi (Left)",
      riverBasin: "Karha River",
      name: "Mayureshwar (Morgaon)",
      subtitle: "Ashtavinayak #1 • Adya Peetha on Karha River",
      city: "Morgaon",
      state: "Maharashtra",
      region: "West",
      lat: 18.2738,
      lon: 74.3168,
      labelOffset: [-14, 14],
      stotramLine: "Mayūreśaṁ Mayūragrāme",
      architectureStyle: "Bahamani–Peshwa Fortified Black-Basalt Sanctum (8-Cornered Courtyards)",
      presidingDeityNote: "Seated Vamamukhi Mayureshwar with embedded diamond eyes and serpent hood overhead, flanked by Riddhi and Siddhi.",
      tagline: "The Adya Peetha (first and concluding stop) of the sacred Maharashtra Ashtavinayak Parikrama.",
      historySummary: "Set beside the Karha river roughly 65 km southeast of Pune, Shree Mayureshwar Mandir at Morgaon holds supreme status as both the starting and ending shrine of the traditional Ashtavinayak Yatra. Built in fortress-like stone walls with minarets recalling medieval Deccan craftsmanship, the complex served as the spiritual anchor of Saint Morya Gosavi, whose devotion gave rise to the universal Marathi chant 'Ganapati Bappa Morya'.",
      legendStory: "According to the Mudgala and Ganesha Puranas, Lord Ganesha rode a radiant peacock (Mayura) in His cosmic battle against demon Sindhu here at Mayurapuri. Upon slaying Sindhu, Ganesha installed His peacock companion before gifting the sacred site its enduring name, Morgaon. Traditional pilgrims return to Morgaon after visiting all eight shrines to conclude their Parikrama.",
      historicalHighlights: [
        "Ashtavinayak #1 — both commencement and concluding Peetha of the 8-shrine Yatra.",
        "Uniquely holds a sculpted Nandi facing Lord Ganesha at the courtyard threshold.",
        "Directly associated with 14th–17th century Ganesh saint Morya Gosavi (Chinchwad).",
        "Eight surrounding shrines in the enclosure honor Ashta-Dikpalas & Ganesha's celestial manifestations."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Chinchwad Devasthan Trust",
      abhishekRituals: ["Free Mukh Darshan", "Panchamrit Abhishek", "Atharvashirsha Sahasravartan", "Sankashti Puja"],
      abhishekBookingUrl: "https://chinchwaddevasthan.org",
      abhishekNotice: "Darshan is completely free; official abhishek & prasad receipts are issued solely by the Chinchwad Devasthan Trust counter inside the temple.",
      extraPortals: [
        { label: "Chinchwad Devasthan Trust", url: "https://chinchwaddevasthan.org", description: "Official trust administering Morgaon, Theur & Siddhatek", isOfficialTrust: true },
        { label: "Pune District Tourism", url: "https://pune.gov.in", description: "Official Pune administration travel & festival notices", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Devasthan Bhakta Niwas right beside the Karha bridge plus clean pilgrim lodges along Baramati Road.",
        properties: ["Chinchwad Devasthan Bhakta Niwas (Morgaon)", "Morgaon Yatri Sadan & Local Dharamshalas"],
        bookingPortalUrl: "https://chinchwaddevasthan.org",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹400 – ₹1,400 / night",
        checkInTips: "Arrive by 6:00 AM on Tuesdays or Sankashti Chaturthi for unhurried sanctum darshan."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Festival Telecast",
        streamUrl: "https://chinchwaddevasthan.org",
        timingNote: "Open 5:00 AM – 10:00 PM daily; Maghi & Bhadrapada Ganesh Chaturthi draw lakhs",
        channelNote: "Official updates published by Shree Morya Gosavi Chinchwad Devasthan Trust."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 70 km)",
        nearestRailway: "Jejuri (JJR, 18 km) / Pune Junction (PUNE, 68 km)",
        roadAccess: "1.5 hours from Pune via Saswad–Jejuri–Morgaon road (also convenient via Pune–Solapur NH-65 up to Chaufula).",
        bestSeason: "August to February (Maghi & Ganeshotsav)",
        darshanTimings: "5:00 AM – 10:00 PM daily",
        aartiSchedule: "5:30 AM (Kakad) • 12:00 PM (Naivedya) • 8:00 PM (Shejarti)",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "1 Day (Part of 2–3 Day Ashtavinayak Loop)",
        nearbyPlaces: ["Khandoba Jejuri Fort (18 km)", "Chintamani Theur (42 km)", "Malhargad"],
        pilgrimTips: [
          "Traditional Ashtavinayak tradition recommends returning here briefly at the very end of the 8-temple circuit.",
          "Notice the distinctive stone Nandi seated in the courtyard—rare at a Ganesha sanctuary."
        ]
      },
      heroImage: "assets/ganapati/morgaon_1.jpg",
      gallery: [
        { src: "assets/ganapati/morgaon_1.jpg", title: "Mayureshwar Main Gateway", caption: "Historic fortified stone entrance of Shree Mayureshwar Mandir at Morgaon.", tag: "Ashtavinayak #1", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Entrance_gateway_of_Shri_Mayureshwar_Mandir,_Morgaon.jpg" },
        { src: "assets/ganapati/morgaon_2.jpg", title: "Morgaon Courtyard Approach", caption: "Signposted stone gateway beside the Karha river valley.", tag: "Threshold", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Entrance_signboard_of_Shri_Mayureshwar_Mandir,_Morgaon.jpg" },
        { src: "assets/ganapati/morgaon_3.jpg", title: "Mayureshwar Sanctum & Nandi", caption: "Pilgrims paying obeisance inside the Morgaon courtyard.", tag: "Devotion", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Moraya.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "First Threshold of the Ashtavinayak", duration: "2 min", script: "Beside the gentle Karha river stands Morgaon, first and crowning shrine of the Ashtavinayak Yatra. Revered as the battlefield where Lord Ganesha rode a celestial peacock against demon Sindhu, Mayureshwar welcomed saint Morya Gosavi whose name still echoes in every 'Ganapati Bappa Morya' chant.", hi: { title: "अष्टविनायक का प्रथम धाम — मोरगाँव", script: "करहा नदी के तट पर बसा मोरगाँव अष्टविनायक यात्रा का प्रथम और समापन धाम है। मयूर पर विराजमान होकर श्री गणेश ने यहीं सिंधु असुर का वध किया था।" }, mr: { title: "अष्टविनायक पहिला गणपती — मोरगाव", script: "कऱ्हा नदीच्या तीरावर वसलेले श्री मयूरेश्वर मोरगाव हे अष्टविनायक यात्रेचे आद्य व सांगता स्थान आहे. संत मोरया गोसावींच्या भक्तीने पावन झालेल्या याच भूमीतून 'गणपती बाप्पा मोरया' हा जयघोष सुरू झाला." } , audio: { en: "assets/audio/en/morgaon_1.mp3", hi: "assets/audio/hi/morgaon_1.mp3", mr: "assets/audio/mr/morgaon_1.mp3" } },
        { number: 2, title: "Why Pilgrims Return to Morgaon", duration: "1 min", script: "Classic Ashtavinayak custom prescribes visiting Siddhatek, Pali, Mahad, Theur, Lenyadri, Ozar, and Ranjangaon after Morgaon—and finally bowing back at Mayureshwar to seal the eightfold circle.", hi: { title: "मोरगाँव से मोरगाँव परिक्रमा", script: "शास्त्रीय अष्टविनायक परंपरा में सात अन्य गणपतियों के दर्शन के उपरांत पुनः मोरगाँव आकर यात्रा पूर्ण करने का विधान है।" }, mr: { title: "मोरगाव परिक्रमेचे महत्त्व", script: "शास्त्रोक्त परंपरेनुसार आठही गणपतींचे दर्शन झाल्यानंतर पुन्हा मोरगावच्या मयूरेश्वर चरणी येऊन यात्रेची सांगता केली जाते." } , audio: { en: "assets/audio/en/morgaon_2.mp3", hi: "assets/audio/hi/morgaon_2.mp3", mr: "assets/audio/mr/morgaon_2.mp3" } }
      ]
    },
    {
      id: "siddhatek",
      order: 2,
      ashtavinayakOrder: 2,
      trunkSide: "Dakshinabhimukhi (Right)",
      riverBasin: "Bhima River",
      name: "Siddhivinayak (Siddhatek)",
      subtitle: "Ashtavinayak #2 • Sole Right-Trunk Shrine",
      city: "Siddhatek",
      state: "Maharashtra",
      region: "West",
      lat: 18.4416,
      lon: 74.7189,
      labelOffset: [12, 8],
      stotramLine: "Siddhivinayakaṁ Siddhaṭeke",
      architectureStyle: "Peshwa-Patronized Black Stone Hillock Sanctum above the Bhima",
      presidingDeityNote: "Unique Dakshinabhimukhi (right-turned trunk) Swayambhu idol seated with Riddhi–Siddhi, revered for strict ritual sanctity.",
      tagline: "The only Ashtavinayak where Ganesha's trunk curves right, perched above the sweeping Bhima river.",
      historySummary: "Set on a serene rocky hillock beside the northern bank of the Bhima River in Ahilyanagar district, Siddhatek is unique among all eight Ashtavinayak shrines: here alone Lord Siddhivinayak's trunk curves toward His right side (Dakshinabhimukhi). The stately stone inner sanctum owes its preservation to Maharani Ahilyabai Holkar and Peshwa generals.",
      legendStory: "When Lord Vishnu battled the fierce demons Madhu and Kaitabha for five thousand years without decisive triumph, Shiva counseled Him to invoke Ganesha here atop Siddhatek hill. Worshipping Ganesha with the 'Om Shri Ganeshaya Namah' mantra, Vishnu attained perfection (Siddhi) on this spot and vanquished the demons.",
      historicalHighlights: [
        "Only Ashtavinayak with a right-curved (Dakshinabhimukhi) sacred trunk.",
        "Stone sanctum beautifully rebuilt by Maharani Ahilyabai Holkar (18th century).",
        "Site where Saint Morya Gosavi performed deep penance on the Bhima riverbank.",
        "Traditional parikrama circles the entire small hillock behind the temple."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Chinchwad Devasthan Trust",
      abhishekRituals: ["Free Darshan", "Abhishek Seva", "Hillock Pradakshina", "Sankashti Puja"],
      abhishekBookingUrl: "https://chinchwaddevasthan.org",
      abhishekNotice: "Because Siddhivinayak is Dakshinabhimukhi, devotees observe quiet discipline; official abhishek receipts are obtained at the Trust office.",
      extraPortals: [
        { label: "Chinchwad Devasthan Trust", url: "https://chinchwaddevasthan.org", description: "Official trust info for Siddhatek & Morgaon", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Simple Trust Yatri Nivas rooms in Siddhatek village plus cleaner lodging along Daund & Rashin highway.",
        properties: ["Devasthan Trust Bhakta Niwas (Siddhatek)", "Daund & Patas Highway Stays (18–26 km)"],
        bookingPortalUrl: "https://chinchwaddevasthan.org",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹400 – ₹1,200 / night",
        checkInTips: "Cross the Bhima bridge carefully from Daund side; morning darshan avoids midday Deccan heat."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Daily Worship Schedule",
        streamUrl: "https://chinchwaddevasthan.org",
        timingNote: "Open 5:00 AM – 10:00 PM; peaceful riverside mornings",
        channelNote: "Official trust updates published on chinchwaddevasthan.org."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 98 km)",
        nearestRailway: "Daund Junction (DD, 19 km)",
        roadAccess: "2 hours east of Pune via Pune–Solapur NH-65 turning north at Bhigwan or Daund across the Bhima river bridge.",
        bestSeason: "August to February",
        darshanTimings: "5:00 AM – 10:00 PM daily",
        aartiSchedule: "5:30 AM • 12:00 PM • 8:30 PM",
        dressCode: "Modest traditional or clean travel attire.",
        recommendedStayDays: "1 Day",
        nearbyPlaces: ["Bhima River Ghats", "Bhigwan Bird Sanctuary (22 km)", "Morgaon Mayureshwar (58 km)"],
        pilgrimTips: [
          "Walk the auspicious circumambulation path (Pradakshina) around Siddhatek hillock after darshan.",
          "Daund–Siddhatek road features a smooth Bhima bridge cutting off old ferry detours."
        ]
      },
      heroImage: "assets/ganapati/siddhatek_1.jpg",
      gallery: [
        { src: "assets/ganapati/siddhatek_1.jpg", title: "Siddhivinayak of Siddhatek", caption: "Carved entrance & stone mandapam of Maharashtra's sole right-trunk Ashtavinayak above the Bhima river.", tag: "Ashtavinayak #2", credit: "Wikimedia Commons Contributor", license: "CC BY 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Siddhi_Vinayak_at_Siddhatek.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Right-Turned Siddhi Above the Bhima", duration: "2 min", script: "Overlooking the silver sweep of the Bhima river stands Siddhatek, holding a distinction shared by no other Ashtavinayak temple—Lord Siddhivinayak's trunk turns to His right. Here Lord Vishnu Himself meditated to attain mastery before conquering Madhu and Kaitabha.", hi: { title: "दक्षिणाभिमुख सिद्धिविनायक — सिद्धटेक", script: "भीमा नदी के तट पर स्थित सिद्धटेक एकमात्र अष्टविनायक मंदिर है जहाँ श्री गणेश की सूँड़ दाहिनी ओर मुड़ी है। यहीं भगवान विष्णु ने सिद्धि प्राप्त की थी।" }, mr: { title: "दक्षिणाभिमुख श्री सिद्धिविनायक — सिद्धटेक", script: "भीमा नदीकाठच्या सिद्धटेक येथे अष्टविनायकांमधील एकमेव उजव्या सोंडेची स्वयंभू मूर्ती आहे. भगवान विष्णूंनी येथे तपश्चर्या करून सिद्धी प्राप्त केली." } , audio: { en: "assets/audio/en/siddhatek_1.mp3", hi: "assets/audio/hi/siddhatek_1.mp3", mr: "assets/audio/mr/siddhatek_1.mp3" } }
      ]
    },
    {
      id: "pali",
      order: 3,
      ashtavinayakOrder: 3,
      trunkSide: "Vamamukhi (Left)",
      riverBasin: "Amba River",
      name: "Ballaleshwar (Pali)",
      subtitle: "Ashtavinayak #3 • Only Shrine Named After a Devotee",
      city: "Pali",
      state: "Maharashtra",
      region: "West",
      lat: 18.5326,
      lon: 73.2225,
      labelOffset: [-14, 10],
      stotramLine: "Ballāleśvaraṁ Pālīgrāme",
      architectureStyle: "Sahyadri Stone Sanctum Built in 'Shree' Letter Plan with Lead-Sandstone Mortar",
      presidingDeityNote: "Swayambhu Ganesha dressed in royal Marathi dhoti-angarakha with sparkling diamond eyes, seated facing east across two lakes.",
      tagline: "Lush Konkan Sahyadri shrine famous as the only Ganesha temple bearing a devotee's name.",
      historySummary: "Tucked amidst green Raigad hills between Sarasgad Fort and the Amba river lies Pali's Shree Ballaleshwar Temple, originally built in timber and magnificently reconstructed in dressed stone by Nana Phadnavis in 1760 CE. Framed in the geometric plan of the Devanagari character 'श्री' ('Shree'), the temple is built so precisely that autumn/spring equinox sunrise rays illuminate the deity inside.",
      legendStory: "Young boy Ballal of Pali worshipped a stone in deep childlike bhakti, angering his father Kalyan Seth who tied him to a tree in the forest and mocked Ganesha. Answering the bruised child's tearful prayer, Lord Ganesha appeared in person as a compassionate Brahmin, freed Ballal, and promised to reside forever at Pali bearing His young devotee's name—Ballaleshwar.",
      historicalHighlights: [
        "Only Ashtavinayak named after an ordinary child devotee rather than Ganesha's own epithet.",
        "Also contains the smaller 'Dhundi Vinayak' shrine behind the main temple—visited FIRST per local custom.",
        "Offers warm Konkan besan-laddu naivedya rather than modak in main bhog.",
        "Overlooked dramatically by historic Sarasgad Fort."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Ballaleshwar Devasthan Trust",
      abhishekRituals: ["Free Darshan", "Abhishek Seva", "Dhundi Vinayak First Darshan", "Besan Prasad"],
      abhishekBookingUrl: "https://ballaleshwar.com",
      abhishekNotice: "Follow local Pali custom by bowing first at the smaller Dhundi Vinayak shrine behind the main sanctum before entering Ballaleshwar.",
      extraPortals: [
        { label: "Ballaleshwar Official Sansthan", url: "https://ballaleshwar.com", description: "Official Pali Ashtavinayak trust timings, prasad & stay guide", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Spacious Ballaleshwar Devasthan Bhaktaniwas rooms right behind the temple pond plus Konkan resorts near Pali.",
        properties: ["Ballaleshwar Sansthan Bhaktaniwas (Pali)", "Konkan Heritage & Khopoli Lodges (32 km)"],
        bookingPortalUrl: "https://ballaleshwar.com",
        bookingLabel: "View Trust Stay",
        approxTariff: "₹450 – ₹1,800 / night",
        checkInTips: "Park in the marked Sansthan lots just outside town during weekend Ashtavinayak bus rushes."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Sansthan Schedule",
        streamUrl: "https://ballaleshwar.com",
        timingNote: "Open 5:30 AM – 10:30 PM; equinox sunbeams greet the sanctum",
        channelNote: "Official trust announcements posted at ballaleshwar.com."
      },
      travelGuide: {
        nearestAirport: "Mumbai (BOM, 108 km) / Navi Mumbai / Pune (PNQ, 118 km)",
        nearestRailway: "Roha (ROHA, 27 km) / Nagothane (13 km)",
        roadAccess: "2 hours from Mumbai via Mumbai–Pune Expressway exit Khopoli → Pali-Khopoli road (SH-92).",
        bestSeason: "June to February (emerald Konkan waterfalls & crisp winter mornings)",
        darshanTimings: "5:30 AM – 10:30 PM daily",
        aartiSchedule: "5:30 AM (Kakad) • 12:00 PM (Naivedya) • 7:30 PM (Sandhya)",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "1 Day (Pair easily with Varadavinayak Mahad 38 km away)",
        nearbyPlaces: ["Varadavinayak Mahad (38 km)", "Sarasgad Fort", "Unhera Hot Springs (3 km)", "Imagicaa Khopoli (28 km)"],
        pilgrimTips: [
          "Bow first at the small Dhundi Vinayak shrine tucked behind the main temple—local devotees consider this essential.",
          "Try the temple's famous warm besan laddu prasad."
        ]
      },
      heroImage: "assets/ganapati/pali_3.jpg",
      gallery: [
        { src: "assets/ganapati/pali_3.jpg", title: "Ballaleshwar Temple & Pond", caption: "Carved Konkan temple complex framed by green Sahyadri slopes at Pali.", tag: "Ashtavinayak #3", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ballaleshwar_Temple_Pali_Raigad.jpg" },
        { src: "assets/ganapati/pali_1.jpg", title: "Stone Sabhamandap Side View", caption: "Nana Phadnavis-era dressed basalt walls & courtyard.", tag: "Architecture", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ballaleshwar_Pali_Side_View.jpg" },
        { src: "assets/ganapati/pali_2.jpg", title: "Wood-Pillared Assembly Hall", caption: "Cool teak-and-basalt hall facing the Ballaleshwar sanctum.", tag: "Mandapam", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ballaleshwar_Pali_Chamber.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Young Ballal's Unshakeable Bhakti", duration: "2 min", script: "Surrounded by emerald Raigad ridges beneath Sarasgad Fort stands Ballaleshwar of Pali—the only Ashtavinayak temple named after a devotee. Built in the shape of the Devanagari syllable 'Shree', it commemorates young Ballal whose tearful love brought Lord Ganesha in human form to untie his bonds.", hi: { title: "बाल भक्त बल्लाल और पाली बल्लालेश्वर", script: "रायगढ़ की हरी-भरी पहाड़ियों के बीच पाली में विराजमान बल्लालेश्वर एकमात्र अष्टविनायक मंदिर है जिसका नाम एक बाल भक्त के नाम पर पड़ा।" }, mr: { title: "भक्त बल्लाळ आणि पालीचे बल्लाळेश्वर", script: "सरसगडाच्या पायथ्याशी वसलेले पालीचे बल्लाळेश्वर हे भक्ताच्या नावावरून प्रसिद्ध असलेले एकमेव अष्टविनायक स्थान आहे." } , audio: { en: "assets/audio/en/pali_1.mp3", hi: "assets/audio/hi/pali_1.mp3", mr: "assets/audio/mr/pali_1.mp3" } }
      ]
    },
    {
      id: "mahad",
      order: 4,
      ashtavinayakOrder: 4,
      trunkSide: "Vamamukhi (Left)",
      riverBasin: "Halvali Lake & Sahyadri Foot",
      name: "Varadavinayak (Mahad)",
      subtitle: "Ashtavinayak #4 • Direct Garbhagriha Touch Darshan",
      city: "Mahad (Khalapur)",
      state: "Maharashtra",
      region: "West",
      lat: 18.7824,
      lon: 73.2974,
      labelOffset: [-14, -10],
      stotramLine: "Varadavināyakaṁ Mahāde",
      architectureStyle: "1725 CE Maratha Pyramid-Roofed Stone Sanctum with 4 Corner Elephants",
      presidingDeityNote: "East-facing Swayambhu idol emerging from a sacred village pond in 1690 CE, lit since 1892 by the continuous Nandadeep oil lamp.",
      tagline: "Raigad highway sanctuary famed for its century-old eternal Nandadeep flame and intimate sanctum darshan.",
      historySummary: "Nestled beside a tranquil lotus lake just off the Old Mumbai–Pune highway near Khopoli (village Mahad in Khalapur taluka, Raigad—distinct from Mahad town further south), Varadavinayak welcomes travelers seeking blessings and clarity. Ramji Mahadev Biwalkar erected the red-tiled pyramidal stone shrine in 1725 CE with four elephant carvings guarding the spire corners.",
      legendStory: "Seeking release from curse and delusion after Sage Gritsamada's tale of penance in Bhadrakavana, Prince Rukmangada and devotees revered this Swayambhu Ganesha who grants boons ('Varada'). In 1690 CE, devotee Dhondu Paudkar discovered the weathered idol resting gently beneath the village pond, installing it in today's peaceful lakeside sanctum where an oil lamp (Nandadeep) has burned without interruption since 1892.",
      historicalHighlights: [
        "Devotees can step right inside the sanctum (on quiet weekdays) for personal darshan.",
        "Nandadeep (oil flame) burning continuously inside the sanctum since 1892 CE.",
        "Four sculpted stone elephants face the four cardinal directions on the tower.",
        "Pair seamlessly with nearby Ballaleshwar Pali just 38 km south."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Varadavinayak Trust Office",
      abhishekRituals: ["Direct Garbhagriha Darshan", "Abhishek Seva", "Nandadeep Lamp Oil", "Maghi Chaturthi Puja"],
      abhishekBookingUrl: "https://raigad.gov.in",
      abhishekNotice: "General sanctum entry is free; prasad & abhishek receipts are issued strictly inside the temple trust office.",
      extraPortals: [
        { label: "Raigad District Official Guide", url: "https://raigad.gov.in", description: "Official Raigad Administration pilgrim guide", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Varadavinayak Trust rooms beside the pond plus numerous Khopoli and Lonavala accommodations within 12 km.",
        properties: ["Varadavinayak Trust Dharamshala (Mahad-Khalapur)", "Khopoli Highway Lodges (6 km)"],
        bookingPortalUrl: "https://raigad.gov.in",
        bookingLabel: "District Stay Info",
        approxTariff: "₹400 – ₹1,600 / night",
        checkInTips: "Be sure to navigate to 'Mahad near Khopoli (Khalapur)'—do not drive down Konkan NH-66 to Mahad town by mistake!"
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open All Day",
        streamUrl: "https://raigad.gov.in",
        timingNote: "Open 5:30 AM – 9:30 PM; direct inner sanctum access",
        channelNote: "Always confirm Maghi Ganesh Jayanti festival crowd rules."
      },
      travelGuide: {
        nearestAirport: "Mumbai (BOM, 72 km) / Pune (PNQ, 92 km)",
        nearestRailway: "Karjat (KJT, 20 km) / Khopoli (KHPI, 6 km)",
        roadAccess: "2 km off the Mumbai–Pune Expressway Khalapur Toll / Old NH-48 near Khopoli.",
        bestSeason: "All year (especially lush June–February)",
        darshanTimings: "5:30 AM – 9:30 PM daily",
        aartiSchedule: "6:00 AM • 12:00 PM • 7:30 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day (Expressway Stopover / Pali Pairing)",
        nearbyPlaces: ["Ballaleshwar Pali (38 km)", "Lonavala & Karla Caves (26 km)", "Imagicaa Khalapur (9 km)"],
        pilgrimTips: [
          "Type 'Varadavinayak Mahad Khalapur' in GPS so navigation routes right beside Khopoli Expressway exit.",
          "Look at the tranquil century-old Nandadeep oil lamp glowing beside the Swayambhu idol."
        ]
      },
      heroImage: "assets/ganapati/mahad_1.jpg",
      gallery: [
        { src: "assets/ganapati/mahad_1.jpg", title: "Varadavinayak Sanctuary Entrance", caption: "Welcoming stone & timber facade beside the tranquil lotus lake at Mahad-Khalapur.", tag: "Ashtavinayak #4", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Varad_Vinayak_Entrance.jpg" },
        { src: "assets/ganapati/mahad_2.jpg", title: "Four-Elephant Shikhara", caption: "Traditional Konkan pyramidal spire crowned by sculpted elephants.", tag: "Architecture", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Varad_Vinayak_Temple_Mahad.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "The Eternal Lamp of Mahad-Khalapur", duration: "2 min", script: "Just off the Sahyadri passes between Mumbai and Pune sleeps the quiet lotus pond of Mahad, sheltering Varadavinayak. Recovered from waters in 1690, this Swayambhu form of Ganesha glows beside an oil lamp kept continuously lit since 1892.", hi: { title: "महाड का वरदविनायक और अखंड नंदादीप", script: "खोपोली के निकट महाड में विराजमान श्री वरदविनायक मंदिर में १८९२ से निरंतर प्रज्वलित नंदादीप विराजमान है।" }, mr: { title: "महडचे श्री वरदविनायक", script: "खोपोलीजवळील महड गावातील या स्वयंभू श्री वरदविनायक मंदिरात १८९२ सालापासून अखंड नंदादीप तेवत आहे." } , audio: { en: "assets/audio/en/mahad_1.mp3", hi: "assets/audio/hi/mahad_1.mp3", mr: "assets/audio/mr/mahad_1.mp3" } }
      ]
    },
    {
      id: "theur",
      order: 5,
      ashtavinayakOrder: 5,
      trunkSide: "Vamamukhi (Left)",
      riverBasin: "Mula–Mutha & Bhima Confluence",
      name: "Chintamani (Theur)",
      subtitle: "Ashtavinayak #5 • Beloved Shrine of Madhavrao Peshwa",
      city: "Theur",
      state: "Maharashtra",
      region: "West",
      lat: 18.5249,
      lon: 74.0419,
      labelOffset: [-14, 16],
      stotramLine: "Cintāmaṇiṁ Theūragrāme",
      architectureStyle: "Grand Peshwa Teakwood Sabhamandap & Stone Garbhagriha",
      presidingDeityNote: "Diamond-eyed Swayambhu Chintamani seated inside an ornate Peshwa-era wooden pillared courtyard facing north.",
      tagline: "Peaceful confluence shrine near Pune famous for restoring royal serenity and the wish-fulfilling Chintamani jewel.",
      historySummary: "Located just 25 km east of Pune near the confluence of the Mula-Mutha and Bhima rivers, Theur's Shree Chintamani Mandir radiates timeless quietude. Expanded dramatically by Saint Morya Gosavi's grandson Dharmadhar and later beloved Peshwa Madhavrao I, its cool dark-teak wooden pillared hall (Sabhamandap) echoes Maratha heritage at its finest.",
      legendStory: "When greedy Prince Gana stole the divine wish-fulfilling jewel (Chintamani) from Sage Kapila, Ganesha defeated him beneath the Kadamba trees here and restored the gem to Kapila—who reverently refused to take it back, wishing only that Ganesha stay on as Lord Chintamani, remover of all anxieties ('chinta'). Later, ailing young Madhavrao Peshwa spent his final peaceful hours listening to kirtans in this very courtyard.",
      historicalHighlights: [
        "Devotedly patronized by Peshwa Madhavrao I and Ramabai, whose memorial Chhatri stands nearby.",
        "Rich wooden-pillared Peshwa Sabhamandap encircling the north-facing sanctum.",
        "Under the same ancestral Chinchwad Devasthan Trust as Morgaon and Siddhatek.",
        "Only 30 minutes drive east of Pune city."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Chinchwad Devasthan Trust",
      abhishekRituals: ["Free Darshan", "Abhishek Seva", "Madhavrao Chhatri Heritage Visit", "Sankashti Puja"],
      abhishekBookingUrl: "https://chinchwaddevasthan.org",
      abhishekNotice: "General entry is free; abhishek & sevas are booked at the official Chinchwad Devasthan counter inside the courtyard.",
      extraPortals: [
        { label: "Chinchwad Devasthan Trust", url: "https://chinchwaddevasthan.org", description: "Official trust overseeing Theur Chintamani", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Chinchwad Devasthan Trust rooms at Theur plus full urban hospitality in Hadapsar / Pune 20 km west.",
        properties: ["Devasthan Bhakta Niwas (Theur)", "Hadapsar & Koregaon Park Hotels, Pune (20–25 km)"],
        bookingPortalUrl: "https://chinchwaddevasthan.org",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹400 – ₹1,800 / night",
        checkInTips: "Sankashti and weekends get bustling; reach early around 6:30 AM for peaceful wooden mandapam meditation."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Daily Worship",
        streamUrl: "https://chinchwaddevasthan.org",
        timingNote: "Open 5:30 AM – 10:00 PM daily",
        channelNote: "Official updates managed by Chinchwad Devasthan Trust."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 24 km)",
        nearestRailway: "Pune Junction (PUNE, 24 km) / Loni Kalbhor (8 km)",
        roadAccess: "25 minutes east of Pune off Pune–Solapur NH-65 turning north at Theur Phata.",
        bestSeason: "All year (Bhadrapada & Maghi Ganesh Chaturthi)",
        darshanTimings: "5:30 AM – 10:00 PM daily",
        aartiSchedule: "6:00 AM • 12:00 PM • 8:30 PM",
        dressCode: "Modest respectful attire.",
        recommendedStayDays: "Half Day (Pune Ashtavinayak Base)",
        nearbyPlaces: ["Ramabai–Madhavrao Peshwa Memorial", "Mayureshwar Morgaon (42 km)", "Mahaganapati Ranjangaon (48 km)"],
        pilgrimTips: [
          "Pause calmly beneath the historic dark-teakwood pillars where Peshwa Madhavrao I found inner stillness.",
          "Combine Theur, Morgaon, and Ranjangaon smoothly in a single Pune day loop."
        ]
      },
      heroImage: "assets/ganapati/theur_1.jpg",
      gallery: [
        { src: "assets/ganapati/theur_1.jpg", title: "Chintamani Complex, Theur", caption: "Illuminated stone gateway and historic Maratha temple walls at Theur.", tag: "Ashtavinayak #5", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Astavinayak_Ganpati_Theur_Pune.jpg" },
        { src: "assets/ganapati/theur_3.jpg", title: "Chintamani Courtyard", caption: "Classic wooden-pillared Peshwa veranda surrounding the north-facing sanctum.", tag: "Courtyard", credit: "Wikimedia Commons Contributor", license: "CC BY 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shri_Cintamani_of_Theur.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Remover of Worry at Theur", duration: "2 min", script: "Just east of Pune beside the Mula-Mutha waters stands Chintamani of Theur, the remover of anxious thoughts. When Lord Ganesha retrieved the wish-granting gem here and gifted peace to Sage Kapila, He won eternal devotion from Maratha statesman Peshwa Madhavrao I.", hi: { title: "चिंता हरने वाले थेऊर के चिंतामणि", script: "पुणे के पास मुला-मुठा संगम पर स्थित थेऊर श्री चिंतामणि मंदिर सभी चिंताओं को हरने वाला पावन स्थान है, जहाँ पेशवा माधवराव जी की अनन्य आस्था जुड़ी थी।" }, mr: { title: "थेऊरचे श्री चिंतामणी", script: "पुण्याजवळील थेऊर येथे विराजमान असलेले श्री चिंतामणी हे मनातील सर्व चिंता दूर करणारे अष्टविनायक स्थान मानले जाते." } , audio: { en: "assets/audio/en/theur_1.mp3", hi: "assets/audio/hi/theur_1.mp3", mr: "assets/audio/mr/theur_1.mp3" } }
      ]
    },
    {
      id: "lenyadri",
      order: 6,
      ashtavinayakOrder: 6,
      trunkSide: "Childhood Cave Sanctum (Swayambhu Rock)",
      riverBasin: "Kukadi / Pushpavati Valley",
      name: "Girijatmaj (Lenyadri)",
      subtitle: "Ashtavinayak #6 • Only Rock-Cut Cave Ashtavinayak",
      city: "Lenyadri (Junnar)",
      state: "Maharashtra",
      region: "West",
      lat: 19.2435,
      lon: 73.8861,
      labelOffset: [-14, -10],
      stotramLine: "Girijātmajaṁ Leṇyādrīśe",
      architectureStyle: "1st–3rd Century CE Monolithic Basalt Rock-Cut Cave Sanctum (283 Steps)",
      presidingDeityNote: "Rock-carved shrine inside Cave #7 facing away from entrance; uniquely carved from the hill face itself without separate stone joints.",
      tagline: "Hilltop cave sanctuary climbed via 283 carved steps above Junnar where Maa Parvati meditated for Ganesha.",
      historySummary: "Towering peacefully above Junnar near Shivneri Fort in northern Pune district, Lenyadri ('Mountain Cave') is the sole Ashtavinayak set inside an ancient Sahyadri rock-cut cave complex (~30 caves dated 1st–3rd century CE). After ascending 283 broad stone steps, pilgrims enter Cave #7—a sweeping pillarless rock hall illuminated naturally from the cliffside overlooking the Kukadi valley.",
      legendStory: "Longing for Ganesha to be born as Her own radiant son, Goddess Parvati (Girija) performed twelve years of quiet penance inside these high mountain caves. Appearing before Her on Bhadrapada Chaturthi as 'Girijatmaj' ('Born of Mountain Daughter Parvati'), child Ganesha performed wondrous deeds in Junnar before settling gently into the living rock.",
      historicalHighlights: [
        "Only Ashtavinayak situated inside an ancient rock-cut Sahyadri cave (Cave #7).",
        "283 stone steps lead up the cliffside (protected by ASI heritage zone; no electric elevator).",
        "Enormous pillarless basalt hall carved directly out of solid volcanic rock.",
        "Situated just 7 km from Shivneri Fort, birthplace of Chhatrapati Shivaji Maharaj."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Shri Girijatmaj Trust & ASI",
      abhishekRituals: ["Free Cave Darshan", "Abhishek Seva", "283-Step Morning Ascent", "Ganesh Jayanti"],
      abhishekBookingUrl: "https://lenyadri.org.in",
      abhishekNotice: "Temple is situated inside an ASI-protected cave monument: climb the 283 steps slowly (doli/chair bearers available for elderly devotees at base).",
      extraPortals: [
        { label: "Lenyadri Devasthan Official Site", url: "https://lenyadri.org.in", description: "Official Girijatmaj trust timings & pilgrim info", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Devasthan Bhakta Niwas at the foot of Lenyadri hill plus comfortable lodges in Junnar & Narayangaon.",
        properties: ["Lenyadri Devasthan Bhaktaniwas (Foothills)", "Junnar & Narayangaon MTDC / Hotels (6–16 km)"],
        bookingPortalUrl: "https://lenyadri.org.in",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹400 – ₹1,600 / night",
        checkInTips: "Climb early morning (7:00 AM) before sun warms the 283 basalt steps; elderly pilgrims can hire official doli carriers at the lower counter."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Sunlight Cave Hours",
        streamUrl: "https://lenyadri.org.in",
        timingNote: "Open ~5:30 AM – 6:30 PM (closes dusk due to ASI cave rules & minimal artificial lighting)",
        channelNote: "Plan arrival BEFORE 5:00 PM so you ascend and descend the 283 steps safely in daylight!"
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 96 km)",
        nearestRailway: "Pune Junction (PUNE, 98 km) / Talegaon",
        roadAccess: "2.5 hours north of Pune via Nashik Highway (NH-60) turning west at Narayangaon → Junnar.",
        bestSeason: "July to February",
        darshanTimings: "5:30 AM – 6:30 PM daily (Closes shortly after sunset)",
        aartiSchedule: "7:00 AM • 12:00 PM • 6:00 PM",
        dressCode: "Comfortable hill-walking attire & sturdy footwear up to cave threshold.",
        recommendedStayDays: "1 Day (Pair with Ozar just 14 km away!)",
        nearbyPlaces: ["Vighnahar Ozar (14 km)", "Shivneri Fort (7 km)", "Junnar Buddhist Caves"],
        pilgrimTips: [
          "Reach Lenyadri BEFORE Ozar if visiting late afternoon—Lenyadri closes near sunset (6:30 PM) whereas Ozar stays open till 10:00 PM!",
          "Watch out gently for playful hill monkeys along the 283 stairs—keep prasad bags zipped."
        ]
      },
      heroImage: "assets/ganapati/lenyadri_1.jpg",
      gallery: [
        { src: "assets/ganapati/lenyadri_1.jpg", title: "Lenyadri Cave Facade", caption: "Carved Sahyadri cliff entrance to Cave #7 Girijatmaj Mandir.", tag: "Ashtavinayak #6", credit: "Wikimedia Commons Contributor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:@lenyadri_caves_ganapati_mandir._02.jpg" },
        { src: "assets/ganapati/lenyadri_2.jpg", title: "Rock-Cut Stone Approach", caption: "Pilgrims ascending the 283-step stone stairway above Junnar.", tag: "283 Steps", credit: "Wikimedia Commons Contributor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:@lenyadri_caves_ganapati_mandir._03.jpg" },
        { src: "assets/ganapati/lenyadri_3.jpg", title: "Sahyadri Valley Overlook", caption: "Sweeping valley panorama from the Lenyadri cave ledge.", tag: "Valley", credit: "Wikimedia Commons Contributor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:@lenyadri_caves_ganapati_mandir._05.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "283 Steps to the Cave of Girijatmaj", duration: "2 min", script: "Climbing nearly three hundred sunlit basalt steps near historic Junnar brings pilgrims into a vast pillarless rock-cut cave—Lenyadri, sixth of the Ashtavinayak shrines. Here Goddess Parvati performed twelve years of quiet meditation until child Ganesha manifested directly inside the living mountain stone.", hi: { title: "गुफा में विराजमान गिरिजात्मज — लेण्याद्री", script: "जुन्नर के पास २८३ सीढ़ियाँ चढ़कर सह्याद्रि पर्वत की प्राचीन शिला गुफा में श्री गिरिजात्मज विराजमान हैं। यहाँ माता पार्वती ने १२ वर्षों तक तपस्या की थी।" }, mr: { title: "लेण्याद्रीचे श्री गिरिजात्मज", script: "जुन्नरजवळील २८३ पायऱ्या चढून सह्याद्रीच्या प्राचीन लेण्यात श्री गिरिजात्मज वसलेले आहेत. पार्वती मातेने येथे बारा वर्षे तपश्चर्या केली." } , audio: { en: "assets/audio/en/lenyadri_1.mp3", hi: "assets/audio/hi/lenyadri_1.mp3", mr: "assets/audio/mr/lenyadri_1.mp3" } }
      ]
    },
    {
      id: "ozar",
      order: 7,
      ashtavinayakOrder: 7,
      trunkSide: "Vamamukhi (Left)",
      riverBasin: "Kukadi River",
      name: "Vighnahar (Ozar)",
      subtitle: "Ashtavinayak #7 • Golden Kalash & Twin Deepamalas",
      city: "Ozar (Junnar)",
      state: "Maharashtra",
      region: "West",
      lat: 19.1887,
      lon: 73.9562,
      labelOffset: [12, -10],
      stotramLine: "Vighnahāraṁ Ojharagrāme",
      architectureStyle: "1785 CE Walled Courtyard Temple with Golden Dome & Twin 35-ft Stone Deepamalas",
      presidingDeityNote: "Emerald-eyed Vighnahar with jeweled forehead diamond, flanked by Riddhi and Siddhi under a gilded Kalash canopy.",
      tagline: "Golden-domed Kukadi riverbank fortress famous for twin Maratha lamp-towers and radiant evening peace.",
      historySummary: "Standing beside the serene Kukadi river just 14 km east of Lenyadri in Junnar taluka, Ozar's Shree Vighnahar (Vighneshwar) Temple was built in 1785 CE by Chimaji Appa—brother of Bajirao Peshwa I—after capturing Bassein Fort, crowning the roof in gleaming gold leaf. Its wide enclosed stone fortifications, sculpted twin Deepamala towers, and spotless Bhaktaniwas make Ozar a favorite resting halt on every Ashtavinayak Yatra.",
      legendStory: "Sent by Indra to disrupt King Abhinandan's Vedic sacrifice, demon Vighnasura unleashed chaos across the worlds until sage Parashara and the gods invoked Ganesha. Subduing the demon in fierce grace, Ganesha spared Vighnasura on his plea that his own name remain bound with Ganesha's—making the Lord forever Vighnaharta ('Remover of All Obstacles').",
      historicalHighlights: [
        "Built and gilded in gold leaf by Chimaji Appa in 1785 CE after the Vasai victory.",
        "Twin sculpted 35-foot Maratha Deepamalas guard the wide stone courtyard.",
        "Known for clean modern trust-run dining halls and spotless Bhaktanivas rooms.",
        "Just 14 km from Lenyadri Caves across scenic Junnar farmlands."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Shri Vighnahar Trust",
      abhishekRituals: ["Free Mukh Darshan", "Abhishek Seva", "Evening Deepamala View", "Sansthan Annakshetra Meal"],
      abhishekBookingUrl: "https://vighnaharozar.org",
      abhishekNotice: "Darshan is free; book spotless Sansthan Bhaktanivas rooms or abhishek receipts directly through vighnaharozar.org or on-site office.",
      extraPortals: [
        { label: "Shri Vighnahar Trust Ozar", url: "https://vighnaharozar.org", description: "Official trust portal for Ozar darshan, rooms & Annakshetra", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Widely praised as having one of the cleanest, largest Sansthan Bhaktaniwas & free Annakshetra complexes on the entire Ashtavinayak circuit.",
        properties: ["Shri Vighnahar Trust Bhaktaniwas Buildings (Ozar)", "Narayangaon Highway Hotels (10 km)"],
        bookingPortalUrl: "https://vighnaharozar.org",
        bookingLabel: "Trust Stay Portal",
        approxTariff: "₹500 – ₹1,600 / night",
        checkInTips: "Overnight halts between Day 1 & Day 2 of Ashtavinayak fit naturally here at Ozar's peaceful trust complex."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Evening Open Till 10 PM",
        streamUrl: "https://vighnaharozar.org",
        timingNote: "Open 5:00 AM – 10:30 PM; luminous twilight Deepamala courtyard",
        channelNote: "Official festival & trust bulletins posted on vighnaharozar.org."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 86 km)",
        nearestRailway: "Pune Junction (PUNE, 88 km)",
        roadAccess: "2 hours north of Pune via NH-60 (Narayangaon → Ozar, 10 km).",
        bestSeason: "All year (Kartik Purnima Tripura Pournima lights up both Deepamalas!)",
        darshanTimings: "5:00 AM – 10:30 PM daily",
        aartiSchedule: "5:30 AM • 12:00 PM • 7:30 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "1 Day (Ideal Night Halt of Ashtavinayak Loop)",
        nearbyPlaces: ["Girijatmaj Lenyadri (14 km)", "Mahaganapati Ranjangaon (55 km)", "GMRT Observatory Narayangaon"],
        pilgrimTips: [
          "Visit Lenyadri first in daylight, then reach Ozar smoothly for peaceful twilight darshan & Annakshetra prasad.",
          "Look closely at the radiant emerald eyes of Vighnahar inside the golden sanctum."
        ]
      },
      heroImage: "assets/ganapati/ozar_1.jpg",
      gallery: [
        { src: "assets/ganapati/ozar_1.jpg", title: "Vighnahar Golden Spire", caption: "Illuminated stone courtyard and twin lamp towers of Ozar Vighnahar Mandir.", tag: "Ashtavinayak #7", credit: "Wikimedia Commons Contributor", license: "CC BY 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ozhar_-_Shri_Vighnahar.jpg" },
        { src: "assets/ganapati/ozar_2.jpg", title: "Fortified Stone Courtyard", caption: "Chimaji Appa-era stone enclosure & deepamalas beside the Kukadi river.", tag: "Maratha Era", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ozhar_Shree_Vighnahar.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Golden Kalash of Vighnaharta", duration: "2 min", script: "Gleaming in gold leaf beside the Kukadi river stands Ozar Vighnahar, rebuilt by Maratha commander Chimaji Appa in 1785. Between twin stone lamp towers and cool enclosed walls, devotees honor the emerald-eyed Lord who subdued Vighnasura and became universal remover of obstacles.", hi: { title: "स्वर्ण कलश वाला ओझर विघ्नहर", script: "कुकड़ी नदी के किनारे ओझर में स्थित श्री विघ्नहर मंदिर का स्वर्ण कलश मराठा वीर चिमाजी अप्पा द्वारा १७८५ में निर्मित कराया गया था।" }, mr: { title: "ओझरचे श्री विघ्नहर", script: "कुकडी नदीकाठी वसलेले ओझरचे श्री विघ्नहर मंदिर चिमाजीअप्पांनी बांधलेले असून सुवर्ण कळस व दीपमाळांसाठी प्रसिद्ध आहे." } , audio: { en: "assets/audio/en/ozar_1.mp3", hi: "assets/audio/hi/ozar_1.mp3", mr: "assets/audio/mr/ozar_1.mp3" } }
      ]
    },
    {
      id: "ranjangaon",
      order: 8,
      ashtavinayakOrder: 8,
      trunkSide: "Ten-Armed Mahotkata Form (Vamamukhi)",
      riverBasin: "Mula–Ghod Corridor",
      name: "Mahaganapati (Ranjangaon)",
      subtitle: "Ashtavinayak #8 • Lord Shiva Worshipped Ganesha Here",
      city: "Ranjangaon",
      state: "Maharashtra",
      region: "West",
      lat: 18.7549,
      lon: 74.2422,
      labelOffset: [12, 10],
      stotramLine: "Mahāgaṇapatiṁ Rāñjaṇagrāme",
      architectureStyle: "Peshwa-Period East-Facing Stone Garbhagriha Aligning Equinox Sunlight",
      presidingDeityNote: "Resplendent Swayambhu Mahaganapati flanked by Riddhi and Siddhi; secret subterranean vault traditionally holds the original ten-armed Mahotkata form.",
      tagline: "Monumental Pune–Ahmednagar highway shrine where Lord Shiva invoked Ganesha before Tripura's fall.",
      historySummary: "Sitting right off the Pune–Ahilyanagar highway 50 km northeast of Pune, Ranjangaon's Shree Mahaganapati concludes the outer circle of Ashtavinayak before returning to Morgaon. Built across the 9th–10th centuries and later enlarged under Madhavrao Peshwa, its east-facing hall was engineered so the rising equinox sun shines directly onto Mahaganapati's forehead.",
      legendStory: "When three-citadel demon Tripurasura grew invincible, Lord Shiva set forth to fight—but forgot first to invoke Ganesha, causing His cosmic chariot axle to snap mid-way. Realizing the omission, Mahadeva paused at Manipur (modern Ranjangaon), worshipped ten-armed, twenty-eyed Mahotkata Mahaganapati, and effortlessly pierced Tripura with a single arrow on Tripuri Purnima.",
      historicalHighlights: [
        "Even Mahadeva worshipped Mahaganapati here prior to Tripurasura's defeat.",
        "Sunrays fall straight onto the sanctum idol during equinox dawns.",
        "Devotees cherish the legend of an ancient 10-trunked Mahotkata murti preserved beneath the pedestal.",
        "Fast 1-hour drive from Pune airport or Pune–Ahilyanagar four-lane highway."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Mahaganapati Sansthan Trust",
      abhishekRituals: ["Free Darshan", "Abhishek Seva", "Bhadrapada Dwarpal Puja", "Atharvashirsha Pathan"],
      abhishekBookingUrl: "https://mahaganapatiranjangaon.in",
      abhishekNotice: "Darshan is free; avoid unofficial parking guides outside the gate and obtain receipts only inside the Sansthan office.",
      extraPortals: [
        { label: "Ranjangaon Sansthan Official Portal", url: "https://mahaganapatiranjangaon.in", description: "Official Ranjangaon Mahaganapati timings, live feed & trust info", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Sansthan Bhaktanivas beside the courtyard plus modern highway hotels along Pune–Shikrapur–Ranjangaon MIDC.",
        properties: ["Mahaganapati Sansthan Bhaktaniwas", "Shikrapur / Koregaon Bhima Hotels (12–18 km)"],
        bookingPortalUrl: "https://mahaganapatiranjangaon.in",
        bookingLabel: "Sansthan Stay Portal",
        approxTariff: "₹500 – ₹1,800 / night",
        checkInTips: "Pairs cleanly as Stop #8 right before heading south back via Shikrapur–Uruli Kanchan to Morgaon to close the Parikrama."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Official Live Portal",
        streamUrl: "https://mahaganapatiranjangaon.in",
        timingNote: "Open 5:00 AM – 10:00 PM; live stream available on mahaganapatiranjangaon.in",
        channelNote: "Official broadcast hosted by Shree Kshetra Ranjangaon Mahaganapati Sansthan."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 48 km)",
        nearestRailway: "Pune Junction (PUNE, 52 km)",
        roadAccess: "1 hour northeast of Pune straight along Pune–Ahilyanagar Highway (NH-753F).",
        bestSeason: "All year (Maghi & Bhadrapada festivals)",
        darshanTimings: "5:00 AM – 10:00 PM daily",
        aartiSchedule: "5:30 AM • 12:00 PM • 7:30 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Chintamani Theur (48 km)", "Morgaon Mayureshwar (75 km)", "Vighnahar Ozar (55 km)"],
        pilgrimTips: [
          "During Bhadrapada Chaturthi (Ganeshotsav), devotees enjoy special 'Dwarpal Darshan' right inside the inner court.",
          "Complete the classic circle by driving from Ranjangaon south to Morgaon if following strict Shastric order."
        ]
      },
      heroImage: "assets/ganapati/ranjangaon_2.jpg",
      gallery: [
        { src: "assets/ganapati/ranjangaon_2.jpg", title: "Mahaganapati Mandapam", caption: "Illuminated stone hall and east-facing gateway of Shree Mahaganapati, Ranjangaon.", tag: "Ashtavinayak #8", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Front_mandap-Mahaganapati_Temple,_Ranjangaon.jpg" },
        { src: "assets/ganapati/ranjangaon_1.jpg", title: "Carved Elephant Pillars", caption: "Stone courtyard pillars adorned with royal elephants.", tag: "Detail", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Elephant_stand-Mahaganapati_Temple,_Ranjangaon.jpg" },
        { src: "assets/ganapati/ranjangaon_3.jpg", title: "Sanctum Corridor", caption: "Serene stone interior preparing devotees for Mahaganapati Darshan.", tag: "Corridor", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hundi_at_Mahaganapati_Temple,_Ranjangaon.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Where Shiva Bowed to Mahaganapati", duration: "2 min", script: "East of Pune stands Mahaganapati of Ranjangaon, completing the outer Ashtavinayak circle. Before conquering the three flying cities of Tripurasura, Lord Shiva paused here to bow before ten-armed Mahotkata Ganesha—proving even the Creator seeks grace before great endeavors.", hi: { title: "रांजणगाँव महागणपति — शिव-पूजित स्वरूप", script: "पुणे-अहिल्यानगर मार्ग पर स्थित रांजणगाँव महागणपति अष्टविनायक यात्रा का आठवाँ धाम है। त्रिपुरासुर वध से पूर्व स्वयं भगवान शिव ने यहाँ श्री गणेश की आराधना की थी।" }, mr: { title: "रांजणगावचे श्री महागणपती", script: "रांजणगाव येथे त्रिपुरासुराच्या वधापूर्वी खुद्द भगवान शंकरांनी महागणपतीची पूजा केली होती. येथे अष्टविनायक बाह्य वर्तुळ पूर्ण होते." } , audio: { en: "assets/audio/en/ranjangaon_1.mp3", hi: "assets/audio/hi/ranjangaon_1.mp3", mr: "assets/audio/mr/ranjangaon_1.mp3" } }
      ]
    },
    {
      id: "siddhivinayak_mumbai",
      order: 9,
      name: "Shree Siddhivinayak, Mumbai",
      subtitle: "Prabhadevi • Navasacha Ganpati",
      city: "Mumbai",
      state: "Maharashtra",
      region: "West",
      lat: 19.0169,
      lon: 72.8304,
      labelOffset: [-14, -10],
      stotramLine: "Śrī Siddhivinayaka Prabhādevī",
      architectureStyle: "Gold-Leafed Sanctum & Contemporary Octagonal Pavilion (Originally 1801 CE)",
      presidingDeityNote: "Swayambhu-style black-stone Siddhivinayak carved 2.5 ft tall with right-turned trunk (Dakshinabhimukhi), draped in gleaming gold canopy.",
      tagline: "Mumbai's beloved golden sanctuary in Prabhadevi visited by millions on Tuesday walks and Ganesh Chaturthi.",
      historySummary: "Built in humble brick by Laxman Vithu Patil in November 1801 CE with funding from childless farmer-devotee Deubai Patil who prayed that other couples' prayers would always find fulfillment, Prabhadevi's Shree Siddhivinayak has grown into one of India's most iconic sanctuaries. Over 100 kg of gold adorns the modern octagonal inner dome.",
      legendStory: "Deubai Patil wished no mother ever leave empty-hearted; thus Mumbai lovingly calls Siddhivinayak 'Navasacha Ganpati'—fulfiller of sincere vows. Every Tuesday from dawn through midnight, streams of devotees walk barefoot from Dadar and Sion toward Prabhadevi chanting Atharvashirsha.",
      historicalHighlights: [
        "Right-curved trunk (Dakshinabhimukhi) black stone image sculpted in 1801 CE.",
        "Original funding came from kindhearted Agrivanshi woman devotee Deubai Patil.",
        "Official Shree Siddhivinayak Temple Trust portal streams crisp 24×7 HD Live Darshan.",
        "Tuesdays attract over 100,000 barefoot padayatra pilgrims."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Siddhivinayak Trust Portal",
      abhishekRituals: ["Free Mukh / Gabhara Queue", "QR Darshan Slot (App)", "Abhishek & Satyanarayana", "Tuesday Evening Aarti"],
      abhishekBookingUrl: "https://www.siddhivinayak.org",
      abhishekNotice: "Darshan queues are free; official QR time-slots, donations, and authentic 24×7 live video sit strictly on siddhivinayak.org.",
      extraPortals: [
        { label: "Shree Siddhivinayak Official Trust", url: "https://www.siddhivinayak.org", description: "Official Mumbai trust portal for Live Darshan, QR queues & pujas", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "No on-site trust rooms; abundant Dadar, Prabhadevi & Lower Parel stays within 5–15 minutes.",
        properties: ["Dadar–Prabhadevi Lodges & Guest Houses", "Bandra / Lower Parel City Hotels"],
        bookingPortalUrl: "https://www.siddhivinayak.org",
        bookingLabel: "Trust Visitor Guide",
        approxTariff: "₹1,200 – ₹4,500 / night",
        checkInTips: "Arrive around 5:30 AM (non-Tuesday) for swift queue movement; Tuesday evenings require 1–3 hours."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "24×7 Live Official Feed",
        streamUrl: "https://www.siddhivinayak.org/live-darshan/",
        timingNote: "Open ~5:30 AM – 10:00 PM (until midnight Tuesdays)",
        channelNote: "Official high-definition stream on siddhivinayak.org."
      },
      travelGuide: {
        nearestAirport: "Chhatrapati Shivaji Maharaj Int'l Airport, Mumbai (BOM, 12 km)",
        nearestRailway: "Dadar (DR / DDR, 1.5 km)",
        roadAccess: "10 minutes walk west of Dadar Western Station down Gokhale Road to Prabhadevi.",
        bestSeason: "All year (Tuesday walks, Angarki Chaturthi & Ganeshotsav)",
        darshanTimings: "5:30 AM – 10:00 PM (Tuesdays open ~3:15 AM – Midnight)",
        aartiSchedule: "5:30 AM Kakad • 12:00 PM Naivedya • 7:30 PM Dhuparti • 9:50 PM Shejarti",
        dressCode: "Modest Indian or clean travel attire; bags checked gently at SK Bole security lanes.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Dadar Chaityabhoomi & Shivaji Park", "Mahalaxmi Temple (6 km)", "Babulnath & Walkeshwar (9 km)"],
        pilgrimTips: [
          "Wednesday–Friday mornings around 9:30 AM move much faster than Tuesdays.",
          "Leave large backpacks or cameras at official cloakrooms near the entry plaza."
        ]
      },
      heroImage: "assets/ganapati/siddhivinayak_mumbai_3.jpg",
      gallery: [
        { src: "assets/ganapati/siddhivinayak_mumbai_3.jpg", title: "Prabhadevi Temple Spire", caption: "Illuminated golden kalash and lotus tower of Shree Siddhivinayak, Mumbai.", tag: "Prabhadevi", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Siddhivinayak_Temple_Mumbai.jpg" },
        { src: "assets/ganapati/siddhivinayak_mumbai_2.jpg", title: "Evening Entrance Plaza", caption: "Devotees arriving beneath the gilded arches of Prabhadevi.", tag: "Mumbai", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Siddhivinayak_Temple_Mumbai_(cropped).jpg" },
        { src: "assets/ganapati/siddhivinayak_mumbai_1.jpg", title: "Sanctum Corridor", caption: "Main architectural overview of Mumbai's iconic Ganesha shrine.", tag: "Overview", credit: "Wikimedia Commons Contributor", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Siddhivinayak_Mandir.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Mumbai's Golden Beating Heart", duration: "2 min", script: "In the heart of Prabhadevi rises the gleaming golden spire of Shree Siddhivinayak, consecrated in 1801 through the selfless wish of Deubai Patil. Whether on dawn weekday visits or teeming Tuesday padayatras, Mumbai begins every hopeful journey before Bappa's right-turned trunk.", hi: { title: "मुंबई का श्री सिद्धिविनायक प्रभादेवी", script: "१८०१ में देऊबाई पाटिल की निःस्वार्थ प्रार्थना से स्थापित प्रभादेवी का सिद्धिविनायक मंदिर करोड़ों भक्तों की आस्था का केंद्र है।" }, mr: { title: "प्रभादेवीचे श्री सिद्धिविनायक", script: "१८०१ मध्ये देऊबाई पाटील यांच्या निस्वार्थ संकल्पातून साकारलेले प्रभादेवीचे सिद्धिविनायक मंदिर मुंबईच्या श्रद्धेचे केंद्रबिंदू आहे." } , audio: { en: "assets/audio/en/siddhivinayak_mumbai_1.mp3", hi: "assets/audio/hi/siddhivinayak_mumbai_1.mp3", mr: "assets/audio/mr/siddhivinayak_mumbai_1.mp3" } }
      ]
    },
    {
      id: "dagdusheth",
      order: 10,
      name: "Dagdusheth Halwai Ganpati",
      subtitle: "Pune Cultural Icon • Established 1893",
      city: "Pune",
      state: "Maharashtra",
      region: "West",
      lat: 18.5165,
      lon: 73.8561,
      labelOffset: [-14, 10],
      stotramLine: "Śrīmant Dagaduśeṭha Halavāī",
      architectureStyle: "Open Street-Facing Maratha Pavilion with Ornate Gold & Ruby Adornment",
      presidingDeityNote: "7.5-foot tall gilded Chintamani-style Ganesha adorned with over 40 kilograms of gold ornaments and royal crown.",
      tagline: "Pune's universally beloved Ganesha beside Budhwar Peth—sparkling symbol of Lokmanya Tilak's Sarvajanik Ganeshotsav.",
      historySummary: "Founded in 1893 CE by sweet-maker Shreemant Dagdusheth Halwai and his wife Lakshmibai after losing their son to plague, Pune's radiant Dagdusheth Ganpati sits right on open Budhwar Peth road so even passersby catch seamless darshan from the street! Lokmanya Bal Gangadhar Tilak drew deep inspiration from Dagdusheth's Sarvajanik celebrations when uniting India through public Ganeshotsav.",
      legendStory: "Every Ganesh Chaturthi sees over 35,000 women gather before dawn on Rishi Panchami to chant the Atharvashirsha aloud in unison outside Dagdusheth's magnificent pandal replicas—from golden Mysuru palaces to Himalayan temples.",
      historicalHighlights: [
        "Consecrated in 1893 CE; closely interwoven with Lokmanya Tilak's public Ganeshotsav movement.",
        "Open architectural layout allows effortless darshan right from Laxmi Road.",
        "Runs old-age homes, student hostels, and humanitarian health projects through the Trust.",
        "Famous dawn Atharvashirsha Sahasravartan gathers thousands of chanters during Ganeshotsav."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Dagdusheth Trust Official Portal",
      abhishekRituals: ["Free 24-Hr Street & Queue Darshan", "Online Abhishek Booking", "Atharvashirsha Recitation", "Modak Naivedya"],
      abhishekBookingUrl: "https://www.dagdushethganpati.com",
      abhishekNotice: "Darshan is 100% free and fast; official e-puja, donations & 24×7 live webcast run strictly at dagdushethganpati.com.",
      extraPortals: [
        { label: "Dagdusheth Halwai Official Trust", url: "https://www.dagdushethganpati.com", description: "Official Pune trust portal, Live Darshan & social initiatives", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Abundant heritage hotels and lodges throughout Pune's Deccan Gymkhana, Camp, and Shivajinagar (2–4 km).",
        properties: ["Deccan & JM Road Hotels, Pune", "Pune Junction Station Area Stays"],
        bookingPortalUrl: "https://www.dagdushethganpati.com",
        bookingLabel: "Trust Information",
        approxTariff: "₹800 – ₹3,500 / night",
        checkInTips: "Pairs effortlessly in a 1-hour walk with Shaniwar Wada, Kasba Ganpati (Pune's Gramadevata), and Tambdi Jogeshwari."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "24×7 Live Official Feed",
        streamUrl: "https://www.dagdushethganpati.com/live-darshan/",
        timingNote: "Open ~6:00 AM – 11:00 PM daily",
        channelNote: "Official high-definition stream on dagdushethganpati.com."
      },
      travelGuide: {
        nearestAirport: "Pune International Airport (PNQ, 12 km)",
        nearestRailway: "Pune Junction (PUNE, 3.2 km)",
        roadAccess: "Located centrally on Chhatrapati Shivaji Maharaj Road in Budhwar Peth; Mandai Metro Station is 400m away.",
        bestSeason: "All year (Ganesh Chaturthi sees spectacular artistic pandals)",
        darshanTimings: "6:00 AM – 11:00 PM daily",
        aartiSchedule: "7:30 AM (Suprabhatam) • 1:30 PM • 8:00 PM (Mahamangal Aarti)",
        dressCode: "Modest casual or traditional attire.",
        recommendedStayDays: "Half Day (Central Pune Walking Heritage)",
        nearbyPlaces: ["Kasba Ganpati (350 m)", "Shaniwar Wada (500 m)", "Chintamani Theur (25 km)"],
        pilgrimTips: [
          "Use the newly opened Mandai Metro station right in old Pune to avoid narrow Peth traffic.",
          "Catch the joyful 8:00 PM Mahamangal Aarti."
        ]
      },
      heroImage: "assets/ganapati/dagdusheth_3.jpg",
      gallery: [
        { src: "assets/ganapati/dagdusheth_3.jpg", title: "Shreemant Dagdusheth Halwai", caption: "Beloved gilded Ganesha inside the Budhwar Peth sanctum in Pune.", tag: "Icon of Pune", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shreemant_Dagdusheth_Halwai_Ganpati,_Pune.jpg" },
        { src: "assets/ganapati/dagdusheth_1.jpg", title: "Ornate Shikhara Spire", caption: "Sculpted temple spire towering over Budhwar Peth street.", tag: "Shikhara", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shikhara_of_Dagdusheth_Halwai_Ganpati_Temple,_Pune.jpg" },
        { src: "assets/ganapati/dagdusheth_2.jpg", title: "Gudi Padwa Floral Decor", caption: "Festive marigold & jasmine garlands adorning the Pune sanctuary.", tag: "Festival", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dagdusheth_Halwai_Ganpati_Temple_decked_up_during_Gudi_Padwa_2025.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Pune's Golden Compassionate Protector", duration: "2 min", script: "Right on the bustling pulse of Pune's Budhwar Peth sits Shreemant Dagdusheth Halwai Ganpati, consecrated in 1893 out of grief turned into public seva. Here Lokmanya Tilak drew strength for Sarvajanik Ganeshotsav, and every passerby receives open street-facing grace.", hi: { title: "पुणे के श्रीमंत दगडूशेठ हलवाई गणपति", script: "१८९३ में स्थापित पुणे का दगडूशेठ हलवाई गणपति मंदिर लोकमान्य तिलक के सार्वजनिक गणेशोत्सव और निःस्वार्थ सेवा भाव का जीवंत प्रतीक है।" }, mr: { title: "पुण्याचे श्रीमंत दगडूशेठ हलवाई गणपती", script: "१८९३ मध्ये स्थापन झालेले पुण्याचे श्रीमंत दगडूशेठ हलवाई गणपती हे सार्वजनिक गणेशोत्सवाचे आणि सामाजिक सेवेचे प्रेरणास्थान आहे." } , audio: { en: "assets/audio/en/dagdusheth_1.mp3", hi: "assets/audio/hi/dagdusheth_1.mp3", mr: "assets/audio/mr/dagdusheth_1.mp3" } }
      ]
    },
    {
      id: "ganpatipule",
      order: 11,
      name: "Swayambhu Ganpatipule",
      subtitle: "Paschim Dwar Devata • Arabian Sea Shore",
      city: "Ganpatipule",
      state: "Maharashtra",
      region: "West",
      lat: 17.1436,
      lon: 73.2665,
      labelOffset: [-14, 12],
      stotramLine: "Gaṇapatipule Paścimadvāre",
      architectureStyle: "Coastal Laterite-Stone Shrine Hugging a Sacred Hillock Beside White-Gold Sands",
      presidingDeityNote: "Natural 400-year-old white-sand & limestone Swayambhu Ganesha emerging from the cliffside—facing west toward the Arabian Sea!",
      tagline: "Konkan's emerald-sea sanctuary where the Swayambhu Lord faces west and pilgrims circumambulate an entire coastal hill.",
      historySummary: "Where red Konkan laterite cliffs meet crescent beaches along the Arabian Sea in Ratnagiri district lies Ganpatipule—revered as 'Paschim Dwar Devata' (Sentinel of India's Western Gate). Uniquely, the sanctum itself is carved into the western hill slope while the 1 km coastal circumambulation path winds completely around the sacred hill overlooking crashing waves.",
      legendStory: "Around 400 years ago, devotee Balbhatji Bhide faced severe injustice in Gule village and meditated austerely inside a coastal cave. Appearing to him inside a shimmering white sand-rock hillock, Ganesha declared that Bhide's integrity was upheld and chose this shore forever—naming the beach 'Ganpati-pule' ('sandbank of Ganpati').",
      historicalHighlights: [
        "Honored as Paschim Dwar Devata—facing west toward the Arabian Sea.",
        "Sunbeam enters the inner sanctum during February & November twilight openings.",
        "Pilgrims perform a 1 km Pradakshina completely around the entire seaside hill.",
        "400-year-old Swayambhu idol formed naturally from white silica & rock."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Sansthan Ganpatipule Trust",
      abhishekRituals: ["Free Darshan", "Abhishek Seva", "Hilltop Pradakshina", "Prasad Bhojanalaya"],
      abhishekBookingUrl: "https://ganpatipule.co.in",
      abhishekNotice: "Darshan is completely free; book clean Trust Bhaktaniwas rooms and sevas directly through Sansthan Ganpatipule.",
      extraPortals: [
        { label: "Sansthan Shree Ganpatipule", url: "https://ganpatipule.co.in", description: "Official Konkan trust site for rooms, timings & announcements", isOfficialTrust: true },
        { label: "MTDC Ganpatipule Resort", url: "https://maharashtratourism.gov.in", description: "Beachfront Maharashtra Tourism cottages right beside the temple", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Massive spotless Sansthan Bhaktaniwas rooms plus adjoining MTDC Seafront Resort right beside the beach.",
        properties: ["Sansthan Ganpatipule Bhaktaniwas (AC / Non-AC)", "MTDC Beachfront Cottages"],
        bookingPortalUrl: "https://ganpatipule.co.in",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹600 – ₹3,200 / night",
        checkInTips: "Stay overnight right on the beach to catch cool dawn waves and dusk aarti."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Sansthan Schedule",
        streamUrl: "https://ganpatipule.co.in",
        timingNote: "Open 5:00 AM – 9:00 PM daily",
        channelNote: "Official updates published at ganpatipule.co.in."
      },
      travelGuide: {
        nearestAirport: "Sindhudurg (SDW, 145 km) / Kolhapur (KLH, 160 km)",
        nearestRailway: "Ratnagiri (RN, 25 km — Konkan Railway)",
        roadAccess: "40 minutes north of Ratnagiri via scenic coastal Malgund–Aare Ware drive.",
        bestSeason: "October to March & July–August Konkan monsoons",
        darshanTimings: "5:00 AM – 9:00 PM daily",
        aartiSchedule: "5:30 AM • 12:00 PM • 7:00 PM",
        dressCode: "Dry modest attire when entering temple after beach walks.",
        recommendedStayDays: "2 Days",
        nearbyPlaces: ["Aare Ware Twin Beaches", "Prachin Konkan Museum", "Jaigad Fort (20 km)"],
        pilgrimTips: [
          "Always walk the peaceful 1 km stone Pradakshina path winding all the way around the hill behind the temple.",
          "Drive the coastal Aare Ware bridge from Ratnagiri for unforgettable sea views."
        ]
      },
      heroImage: "assets/ganapati/ganpatipule_1.jpg",
      gallery: [
        { src: "assets/ganapati/ganpatipule_1.jpg", title: "Ganpatipule Coastal Mandir", caption: "Illuminated saffron temple sitting beside the white sands of Ratnagiri.", tag: "Seafront Shrine", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Ganpatipule_Mandir_(52533543261).jpg" },
        { src: "assets/ganapati/ganpatipule_3.jpg", title: "Hilltop Sanctum Path", caption: "Stone courtyard encircling the west-facing coastal hill.", tag: "Pradakshina", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Swayambhu_Ganapati_Temple_in_Ganpatipule_(2810750852).jpg" },
        { src: "assets/ganapati/ganpatipule_2.jpg", title: "Arabian Sea Shoreline", caption: "Golden crescent shore stretching directly in front of the temple gates.", tag: "Beach", credit: "Wikimedia Commons Contributor", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Beach_at_GanapatiPule.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Sentinel of the Western Shore", duration: "2 min", script: "Where emerald palms and red Konkan hills step straight onto the Arabian Sea waits Ganpatipule, West India's Paschim Dwar Devata. Facing the setting sun inside a 400-year-old coastal sand-rock outcrop, Swayambhu Ganesha turns every ocean breeze into prayer.", hi: { title: "कोंकण तट पर स्वयंभू गणपतिपुले", script: "रत्नागिरी जिले के सुरम्य समुद्र तट पर स्थित गणपतिपुले को पश्चिम द्वार देवता कहा जाता है। यहाँ ४०० वर्ष प्राचीन स्वयंभू प्रतिमा पश्चिममुखी विराजमान है।" }, mr: { title: "पश्चिमद्वार देवता — गणपतीपुळे", script: "अरबी समुद्राच्या किनाऱ्यावर वसलेले गणपतीपुळे हे पश्चिमद्वार देवता म्हणून ओळखले जाते. येथे संपूर्ण डोंगराला एक किलोमीटरची प्रदक्षिणा घातली जाते." } , audio: { en: "assets/audio/en/ganpatipule_1.mp3", hi: "assets/audio/hi/ganpatipule_1.mp3", mr: "assets/audio/mr/ganpatipule_1.mp3" } }
      ]
    },
    {
      id: "titwala",
      order: 12,
      name: "Siddhivinayak Mahaganapati, Titwala",
      subtitle: "Sage Kanva Ashram • Vivaha-Prasada Shrine",
      city: "Titwala",
      state: "Maharashtra",
      region: "West",
      lat: 19.2953,
      lon: 73.2047,
      labelOffset: [12, -8],
      stotramLine: "Śrī Mahāgaṇapataye Tiṭavāle",
      architectureStyle: "18th-Century Peshwa–Madhavrao Era Stone Temple Beside Ganesh Talav",
      presidingDeityNote: "Ancient Swayambhu Ganesha worshipped inside Sage Kanva's hermitage and rediscovered in a pond during Peshwa Madhavrao's reign.",
      tagline: "Beloved Mumbai–Thane suburb sanctuary cherished for family harmony, marriage blessings, and peaceful Ganesh Talav.",
      historySummary: "Just an hour northeast of Mumbai along the Central Railway suburban corridor sits Titwala beside serene Ganesh Talav. Built in dressed stone by Sardar Ramchandra Mehendale on Peshwa Madhavrao's orders after the ancient idol was excavated while desilting the sacred tank, Titwala remains uniquely dear to couples seeking auspicious marriage harmony and reconciliation.",
      legendStory: "Shakuntala—heroine of Kalidasa's immortal Abhijñānaśākuntalam—grew up beside the Kalu river in Sage Kanva's ashram right here at ancient Tintavani (Titwala). When King Dushyanta forgot her due to Durvasa's curse, Shakuntala devoutly worshipped this Ganesha until memory awakened and family harmony was joyfully restored.",
      historicalHighlights: [
        "Immortalized as the site of Sage Kanva's ashram and Shakuntala's devotion.",
        "Excavated cleanly during Peshwa Madhavrao I's restoration of Ganesh Talav.",
        "Thousands arrive every Tuesday and Sankashti via Mumbai's Titwala local trains.",
        "Peaceful lakeside tank surrounds the marble-trimmed sabhamandap."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Titwala Sansthan Office",
      abhishekRituals: ["Free Darshan", "Mangal Vivaha Sankalp", "Abhishek Seva", "Ganesh Talav Walk"],
      abhishekBookingUrl: "https://thane.nic.in",
      abhishekNotice: "Darshan is free; avoid unauthorized garland middlemen outside lanes and collect puja receipts inside the temple office.",
      extraPortals: [
        { label: "Thane District Official Guide", url: "https://thane.nic.in", description: "Official Thane Administration pilgrim guide", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Day-trip destination 1 hour from Mumbai & Thane via Central Railway Kasara branch.",
        properties: ["Titwala Local Lodges", "Kalyan & Thane City Hotels (12–28 km)"],
        bookingPortalUrl: "https://thane.nic.in",
        bookingLabel: "District Info",
        approxTariff: "Free entry • ₹800+ Kalyan hotels",
        checkInTips: "Central Railway local trains run directly from Chhatrapati Shivaji Maharaj Terminus & Dadar straight to Titwala Station."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open Daily",
        streamUrl: "https://thane.nic.in",
        timingNote: "Open ~5:00 AM – 9:30 PM (extended Tuesdays & Sankashti)",
        channelNote: "Always visit early mornings for swift darshan without Tuesday crowds."
      },
      travelGuide: {
        nearestAirport: "Mumbai (BOM, 55 km)",
        nearestRailway: "Titwala (TL, 1 km — Mumbai Central Railway)",
        roadAccess: "45 minutes from Thane via Kalyan–Titwala Road.",
        bestSeason: "All year",
        darshanTimings: "5:00 AM – 9:30 PM daily",
        aartiSchedule: "5:30 AM • 12:00 PM • 8:00 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Ganesh Talav", "Ambernath Shiv Mandir (26 km)", "Mahad Varadavinayak (58 km)"],
        pilgrimTips: [
          "Enjoy taking the swift Mumbai Central suburban rail straight to Titwala Station avoiding highway traffic.",
          "Stroll calmly around the green embankments of Ganesh Talav."
        ]
      },
      heroImage: "assets/ganapati/titwala_1.jpg",
      gallery: [
        { src: "assets/ganapati/titwala_1.jpg", title: "Titwala Mahaganapati Courtyard", caption: "Saffron-and-marble facade of Shree Siddhivinayak Mahaganapati, Titwala.", tag: "Titwala", credit: "Wikimedia Commons Contributor", license: "CC BY 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Titwala,_Maharashtra_421605,_India_-_panoramio_(10).jpg" },
        { src: "assets/ganapati/titwala_2.jpg", title: "Ganesh Talav Waters", caption: "Tranquil temple tank from whose basin the Peshwa-era idol was recovered.", tag: "Sacred Pond", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesh_Talav,_Titwala_01.jpg" },
        { src: "assets/ganapati/titwala_3.jpg", title: "Ganesh Talav Promenade", caption: "Lakeside steps welcoming Tuesday pilgrims from across Mumbai.", tag: "Lakefront", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesh_Talav,_Titwala_02.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Shakuntala's Sanctuary by Ganesh Talav", duration: "2 min", script: "Northeast of Mumbai beside tranquil Ganesh Talav stands Titwala's Mahaganapati—set in the ancient woodland where Sage Kanva raised Shakuntala. Cherished across Maharashtra for blessing marriage harmony and family peace, the shrine brings quiet stillness within an hour's train ride.", hi: { title: "शकुंतला और कण्व ऋषि की तपोभूमि टिटवाला", script: "गणेश तालाब के किनारे स्थित टिटवाला महागणपति मंदिर ऋषि कण्व के आश्रम और शकुंतला की आस्था से जुड़ा पावन धाम है।" }, mr: { title: "टिटवाळ्याचे श्री महागणपती", script: "कण्व ऋषींच्या आश्रमाच्या पावन भूमीतील टिटवाळ्याचे महागणपती मंदिर कौटुंबिक सौख्य व विवाहाच्या आशीर्वादासाठी सुप्रसिद्ध आहे." } , audio: { en: "assets/audio/en/titwala_1.mp3", hi: "assets/audio/hi/titwala_1.mp3", mr: "assets/audio/mr/titwala_1.mp3" } }
      ]
    },
    {
      id: "chintaman_ujjain",
      order: 13,
      name: "Chintaman Ganesh, Ujjain",
      subtitle: "Avantika • Three Swayambhu Icons",
      city: "Ujjain",
      state: "Madhya Pradesh",
      region: "Central",
      lat: 23.1332,
      lon: 75.7351,
      labelOffset: [-14, -10],
      stotramLine: "Cintāmaṇi Avantikāyām",
      architectureStyle: "Parmara-Origin Sandstone Sanctum Renovated by Ahilyabai Holkar",
      presidingDeityNote: "Remarkable Swayambhu triad uniting Chintaman (Remover of Worry), Ichhaman (Fulfiller of Wishes), and Siddhivinayak side-by-side.",
      tagline: "Ancient Parmara-era temple across the Shipra outside Ujjain enshrining three Swayambhu Ganesha forms.",
      historySummary: "Set 7 km southwest of Mahakaleshwar across the Shipra River in Ujjain, Shree Chintaman Ganesh is among Malwa's oldest Ganesha sanctuaries. Stone pillars inside its open sabhamandap show intricate Paramara carving from the 11th–12th centuries, lovingly conserved by Maharani Ahilyabai Holkar who dug the adjoining Lakshman Baoli stepwell.",
      legendStory: "Skanda Purana's Avanti Khanda recounts that Lord Rama, Lakshmana, and Sita paused beside Ujjain during exile; overwhelmed by thirst and uncertainty, Sita prayed to Ganesha, whereupon Lakshmana struck the earth with an arrow creating Lakshman Baoli while all three consecrated the Swayambhu triad of Chintaman, Ichhaman, and Siddhivinayak.",
      historicalHighlights: [
        "Unique trio of Swayambhu icons: Chintaman, Ichhaman, and Siddhivinayak.",
        "Original 11th-century Parmara sculpted stone pillars preserved inside mandap.",
        "Traditional Ujjain wedding invitations begin here; mothers mark upright swastikas on outer walls.",
        "Sacred Chaitra Wednesday fairs draw farmers from across Malwa plateau."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Ujjain Temple Management",
      abhishekRituals: ["Free Darshan", "Chintaman Abhishek", "Lakshman Baoli Darshan", "Wednesday Shringar"],
      abhishekBookingUrl: "https://ujjain.nic.in",
      abhishekNotice: "Darshan is free; pair easily during an Ujjain Mahakaleshwar & Harsiddhi itinerary.",
      extraPortals: [
        { label: "Ujjain District Official Portal", url: "https://ujjain.nic.in", description: "Official Ujjain administration & temple circuit updates", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Ujjain city dharamshalas & hotels around Mahakal Lok lie just 15–20 minutes away across the Shipra.",
        properties: ["Mahakaleshwar Trust Bhaktanivas (Ujjain)", "Shipra River & Freeganj Lodges"],
        bookingPortalUrl: "https://ujjain.nic.in",
        bookingLabel: "Ujjain Stay Info",
        approxTariff: "₹600 – ₹2,400 / night",
        checkInTips: "Combine smoothly with Mahakaleshwar, Harsiddhi, Mangalnath, and Kal Bhairav on a full-day Ujjain cab circuit."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Daily Worship",
        streamUrl: "https://ujjain.nic.in",
        timingNote: "Open 5:00 AM – 10:00 PM; Wednesday morning queues vibrant",
        channelNote: "Official district advisories published on ujjain.nic.in."
      },
      travelGuide: {
        nearestAirport: "Devi Ahilyabai Holkar Airport, Indore (IDR, 56 km)",
        nearestRailway: "Ujjain Junction (UJN, 8 km)",
        roadAccess: "20 minutes southwest of Ujjain city via Fatehabad Road.",
        bestSeason: "October to March",
        darshanTimings: "5:00 AM – 10:00 PM daily",
        aartiSchedule: "6:00 AM (Mangala) • 8:00 PM (Sandhya)",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day (Ujjain Mahakal Circuit)",
        nearbyPlaces: ["Mahakaleshwar Jyotirlinga (7 km)", "Harsiddhi Shakti Pitha (7 km)", "Mangalnath"],
        pilgrimTips: [
          "Pause to admire the ancient Paramara-carved sandstone columns inside the main hall.",
          "Draw a respectful prayerful wish along the centuries-old wall swastika tradition."
        ]
      },
      heroImage: "assets/ganapati/chintaman_ujjain_1.jpg",
      gallery: [
        { src: "assets/ganapati/chintaman_ujjain_1.jpg", title: "Chintaman Ganesh Shikhara", caption: "Historic carved stone facade of Chintaman Ganesh near Ujjain, MP.", tag: "Avantika", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chintaman_Ganesh.jpg" },
        { src: "assets/ganapati/chintaman_ujjain_2.jpg", title: "Temple Courtyard Plaza", caption: "Welcoming gateway and mandapam outside Ujjain city.", tag: "Courtyard", credit: "Wikimedia Commons Contributor", license: "CC BY 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chintamann_Ganesh_Temple_Ujjain_-_panoramio.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Threefold Swayambhu of Avanti", duration: "2 min", script: "Across the Shipra outside ancient Ujjain stands Chintaman Ganesh, whose Paramara stone pillars carry nine centuries of Malwa devotion. Uniquely here, three Swayambhu images—Chintaman, Ichhaman, and Siddhivinayak—grace the sanctum side by side.", hi: { title: "उज्जैन के चिंतामन गणेश", script: "शिप्रा पार उज्जैन में स्थित ११वीं सदी के परमार कालीन स्तंभों वाले चिंतामन गणेश मंदिर में चिंतामन, इच्छामन और सिद्धिविनायक तीनों स्वरूप विराजते हैं।" }, mr: { title: "उज्जैनचे चिंतामण गणेश", script: "अवंतिका उज्जैनजवळ शिप्रा पलीकडे असलेल्या या मंदिरात चिंतामण, इच्छामण व सिद्धिविनायक या तीन स्वयंभू मूर्ती एकत्र विराजमान आहेत." } , audio: { en: "assets/audio/en/chintaman_ujjain_1.mp3", hi: "assets/audio/hi/chintaman_ujjain_1.mp3", mr: "assets/audio/mr/chintaman_ujjain_1.mp3" } }
      ]
    },
    {
      id: "khajrana",
      order: 14,
      name: "Khajrana Ganesh, Indore",
      subtitle: "Built by Maharani Ahilyabai Holkar • 1735 CE",
      city: "Indore",
      state: "Madhya Pradesh",
      region: "Central",
      lat: 22.7318,
      lon: 75.9083,
      labelOffset: [12, 8],
      stotramLine: "Śrī Khajarānā Gaṇeśāya Namaḥ",
      architectureStyle: "Marble & Sandstone Malwa Complex Built Under Ahilyabai Holkar Patronage",
      presidingDeityNote: "Vermilion-anointed Swayambhu Ganesha recovered from a well in 1735 CE, accompanied by Riddhi and Siddhi.",
      tagline: "Indore's heart of devotion rescued from a well by Maharani Ahilyabai Holkar—celebrated for weddings and Wednesday prayers.",
      historySummary: "Standing cleanly in Indore's Khajrana neighborhood, Shree Khajrana Ganesh Mandir dates back to 1735 CE when noble Queen Ahilyabai Holkar recovered the ancient Ganesha icon from a hidden well (where pious priests had sheltered it decades earlier) and erected this bright marble-trimmed shrine. Today it holds ISO quality & food-safety recognitions alongside beloved Malwa tradition.",
      legendStory: "Local priest Pandit Mangal Bhatt dreamed repeatedly of Ganesha resting beneath an ancient Khajrana well to protect Him from Mughal raids. When Queen Ahilyabai Holkar sent workers to excavate the exact spot, the sacred murti emerged untouched. Customary belief holds that devotees who tie a sacred thread (kalava) in reverse parikrama see rightful prayers answered.",
      historicalHighlights: [
        "Rescued & installed in 1735 CE by Maharani Ahilyabai Holkar.",
        "Famous central-Indian custom of offering first wedding invitation & bringing new vehicles.",
        "Spotless marble courtyard surrounded by dedicated shrines to Shiva, Hanuman, and Ganga.",
        "One of India's cleanest trust-run urban temples inside Indore."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Khajrana Ganesh Mandir Prabandh",
      abhishekRituals: ["Free Darshan", "Wednesday Modak Prasad", "Kalava Pradakshina", "Shringar Seva"],
      abhishekBookingUrl: "https://khajranaganesh.in",
      abhishekNotice: "Darshan is completely free; official online/counter sevas and Annakshetra info sit strictly on khajranaganesh.in.",
      extraPortals: [
        { label: "Khajrana Ganesh Official Portal", url: "https://khajranaganesh.in", description: "Official Indore temple trust timings, e-seva & Live Darshan", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Bhakta Niwas guest rooms on complex plus extensive Indore city hotels around Vijay Nagar & Ring Road (2–4 km).",
        properties: ["Khajrana Temple Trust Yatri Niwas", "Vijay Nagar Hotels, Indore"],
        bookingPortalUrl: "https://khajranaganesh.in",
        bookingLabel: "Trust Stay Info",
        approxTariff: "₹500 – ₹3,000 / night",
        checkInTips: "Arrive early morning before 8:00 AM on Wednesdays when festive queues swell."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Official Webcast",
        streamUrl: "https://khajranaganesh.in",
        timingNote: "Open 5:00 AM – 11:30 PM daily",
        channelNote: "Official live stream & notices hosted on khajranaganesh.in."
      },
      travelGuide: {
        nearestAirport: "Devi Ahilyabai Holkar Int'l Airport, Indore (IDR, 14 km)",
        nearestRailway: "Indore Junction (INDB, 6 km)",
        roadAccess: "Just off Indore Ring Road at Khajrana Square.",
        bestSeason: "All year (Til Chaturthi & Ganeshotsav)",
        darshanTimings: "5:00 AM – 11:30 PM daily",
        aartiSchedule: "6:00 AM • 8:00 PM (Mahaaarti)",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day (Pair cleanly with Ujjain & Omkareshwar)",
        nearbyPlaces: ["Lal Bagh Palace", "Chintaman & Mahakaleshwar Ujjain (55 km)", "Omkareshwar (78 km)"],
        pilgrimTips: [
          "Indore makes the ideal gateway connecting Khajrana, Ujjain Chintaman & Mahakaleshwar, and Omkareshwar.",
          "Dine peacefully at the temple's hygienic prasadalaya."
        ]
      },
      heroImage: "assets/ganapati/khajrana_1.jpg",
      gallery: [
        { src: "assets/ganapati/khajrana_1.jpg", title: "Khajrana Ganesh Complex", caption: "Bright saffron-and-white domes of Indore's beloved Khajrana Ganesh Mandir.", tag: "Indore", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Khajrana_Ganesh_Temple.jpg" },
        { src: "assets/ganapati/khajrana_2.jpg", title: "Main Entrance Courtyard", caption: "Clean marbled courtyard leading toward Maharani Ahilyabai's 1735 CE sanctum.", tag: "Courtyard", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Khajrana_Ganesh_Mandir.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Queen Ahilyabai's Sacred Discovery", duration: "2 min", script: "In the heart of clean, vibrant Indore rises Khajrana Ganesh, rescued from an old well in 1735 by Maharani Ahilyabai Holkar. Across Malwa, no celebration, homewarming, or pilgrimage feels truly launched until a respectful visit here.", hi: { title: "इंदौर के खजराना गणेश और अहिल्याबाई", script: "१७३५ में देवी अहिल्याबाई होलकर द्वारा कुएँ से प्रकट कर स्थापित किए गए इंदौर के खजराना गणेश मंदिर से समूचे मालवा की आस्था जुड़ी है।" }, mr: { title: "इंदूरचे प्रसिद्ध खजराना गणेश", script: "१७३५ मध्ये पुण्यश्लोक अहिल्याबाई होळकरांनी विहिरीतून मूर्ती बाहेर काढून इंदूरच्या खजराना गणेश मंदिराची स्थापना केली." } , audio: { en: "assets/audio/en/khajrana_1.mp3", hi: "assets/audio/hi/khajrana_1.mp3", mr: "assets/audio/mr/khajrana_1.mp3" } }
      ]
    },
    {
      id: "ranthambore",
      order: 15,
      name: "Trinetra Ganesh, Ranthambore",
      subtitle: "UNESCO Hill Fort • Three-Eyed Ganesha",
      city: "Sawai Madhopur",
      state: "Rajasthan",
      region: "North",
      lat: 26.0209,
      lon: 76.4535,
      labelOffset: [-14, -10],
      stotramLine: "Trinetra Gaṇeśāya Raṇathambhore",
      architectureStyle: "13th-Century Red Karauli-Sandstone Fort Sanctuary inside UNESCO Ranthambore Fort",
      presidingDeityNote: "World's sole famous three-eyed ('Trinetra') Swayambhu Ganesha residing with His entire family—Riddhi, Siddhi, and sons Shubh & Labh.",
      tagline: "Hill-fortress shrine inside Ranthambore National Park where Indians mail thousands of wedding letters directly to Lord Ganesha.",
      historySummary: "Perched 1,500 feet atop rugged Aravalli cliffs inside UNESCO World Heritage Ranthambore Fort surrounded by Sawai Madhopur's tiger reserve, Trinetra Ganesh is over 700 years old. Reputed as the only sanctuary enshrining Ganesha together with Riddhi, Siddhi, and sons Shubh & Labh, the temple's postbox receives over 1,000 mailed wedding invitations every single day addressed simply to 'Shri Ganesh Ji, Ranthambore Fort'!",
      legendStory: "During the heroic 1299–1301 CE siege of Ranthambore, King Hammir Dev Chauhan dreamed of Lord Ganesha promising safety; next morning an ornate three-eyed Ganesha emblem appeared naturally embossed upon the fort rock! Grateful Hammir Dev built this fort temple in 1300 CE—and to this day Lord Trinetra receives five ritual daily aartis.",
      historicalHighlights: [
        "Only iconic shrine featuring Three-Eyed (Trinetra) Ganesha with Riddhi, Siddhi & Shubh-Labh.",
        "India Post delivers thousands of actual mailed wedding cards daily to the sanctum.",
        "Nestled inside 10th-century UNESCO Ranthambore Fort above Padam Talao lake.",
        "Celebrated Bhadrapada Shukla Chaturthi Mela draws over half a million devotees."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Free Fort Entry & Temple Office",
      abhishekRituals: ["Free Darshan", "Mail Wedding Invitation", "5 Daily Aartis", "Bhadrapada Mela"],
      abhishekBookingUrl: "https://sawaimadhopur.rajasthan.gov.in",
      abhishekNotice: "Temple entry is free; visitors travel along the designated Forest Reserve road from Ganesh Dham gate to the Fort foot before climbing stone steps.",
      extraPortals: [
        { label: "Sawai Madhopur Official District", url: "https://sawaimadhopur.rajasthan.gov.in", description: "Official Rajasthan govt info for Ranthambore Fort & Trinetra Ganesh", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Dharamshalas around Sawai Madhopur Junction & Ganesh Dham road plus safari lodges.",
        properties: ["Sawai Madhopur Dharamshalas", "Ranthambore Road Hotels & RTDC Vinayak"],
        bookingPortalUrl: "https://sawaimadhopur.rajasthan.gov.in",
        bookingLabel: "District Guide",
        approxTariff: "Free temple • ₹700+ town stays",
        checkInTips: "Wear comfortable walking shoes for the uphill fort climb through seven medieval stone gates."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Five Daily Aartis",
        streamUrl: "https://sawaimadhopur.rajasthan.gov.in",
        timingNote: "Open dawn to dusk (~5:30 AM – 7:30 PM); watch reserve gate hours",
        channelNote: "Always carry a water bottle and respect Ranthambore wildlife rules on the forest access road."
      },
      travelGuide: {
        nearestAirport: "Jaipur International Airport (JAI, 160 km)",
        nearestRailway: "Sawai Madhopur Junction (SWM, 13 km)",
        roadAccess: "13 km from Sawai Madhopur station via Ganesh Dham gate to Jogi Mahal fort stairs.",
        bestSeason: "October to March",
        darshanTimings: "5:30 AM – 7:30 PM daily",
        aartiSchedule: "Prabhat • 9:00 AM Shringar • 12:00 PM Bhog • Sandhya • 7:30 PM Shayan",
        dressCode: "Modest breathable walking clothes & sun cap.",
        recommendedStayDays: "1 Day",
        nearbyPlaces: ["UNESCO Ranthambore Fort Bastions", "Padam Talao Lake", "Moti Dungri Jaipur (160 km)"],
        pilgrimTips: [
          "Leave open food out of sight near fort gates due to monkeys.",
          "Shared pilgrim jeeps ply steadily between Sawai Madhopur station and the fort foot."
        ]
      },
      heroImage: "assets/ganapati/ranthambore_2.jpg",
      gallery: [
        { src: "assets/ganapati/ranthambore_2.jpg", title: "Trinetra Ganesh inside Ranthambore Fort", caption: "Historic Rajput stone temple nestled atop UNESCO Ranthambore Fort cliffs.", tag: "Three-Eyed Lord", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesh_Temple_at_Ranthambore_Fort.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Where Weddings Begin by Post", duration: "2 min", script: "High atop medieval Ranthambore Fort overlooking emerald lakes waits India's rare Three-Eyed Ganesha—Trinetra. Consecrated by Raja Hammir Dev in 1300 CE, the temple postbox still receives thousands of handwritten Indian wedding invitations each week.", hi: { title: "रणथंभौर के त्रिनेत्र गणेश", script: "विश्व धरोहर रणथंभौर दुर्ग की ऊँचाइयों पर विराजमान त्रिनेत्र गणेश जी अपने पूरे परिवार सहित पूजे जाते हैं और यहाँ प्रतिदिन हजारों विवाह निमंत्रण पत्र आते हैं।" }, mr: { title: "रणथंभोरचे त्रिनेत्र गणेश", script: "राजस्थानच्या रणथंभोर किल्ल्यावर विराजमान त्रिनेत्र गणेश मंदिरात देशभरातून दररोज हजारो लग्नपत्रिका टपालाने येतात." } , audio: { en: "assets/audio/en/ranthambore_1.mp3", hi: "assets/audio/hi/ranthambore_1.mp3", mr: "assets/audio/mr/ranthambore_1.mp3" } }
      ]
    },
    {
      id: "moti_dungri",
      order: 16,
      name: "Moti Dungri Ganesh, Jaipur",
      subtitle: "Pink City Hillock • 1761 CE Sawai Madho Singh",
      city: "Jaipur",
      state: "Rajasthan",
      region: "North",
      lat: 26.8926,
      lon: 75.8174,
      labelOffset: [-14, -8],
      stotramLine: "Śrī Motī Ḍūṅgarī Gaṇeśāya",
      architectureStyle: "Rajput Chhatri Domes & Nagara Marble Courtyard (1761 CE)",
      presidingDeityNote: "Five-century-old right-curved (Dakshinabhimukhi) sindoor-adorned Ganesha rescued from Gujarat and seated atop Pearl Hill.",
      tagline: "Jaipur's heart-winning Pearl Hill sanctuary famed for 1.25 lakh modak festivals and new-vehicle blessings.",
      historySummary: "Standing at the foot of Jaipur's Moti Dungri ('Pearl Hill') beside Birla Mandir, this serene white-and-ochre shrine was built in 1761 CE under Seth Jai Ram Paliwal and Maharaja Sawai Madho Singh I. The sacred idol originally traveled from Gujarat toward Mewar before the bullock cart halted effortlessly right here at Moti Dungri—taken as divine consent to bless the young Pink City.",
      legendStory: "Because His trunk turns right (Dakshinavarti), devotees bring every new Jaipur car, wedding card, and life milestone to Moti Dungri before driving anywhere else. Every Wednesday, red sandalwood and sindoor brighten the glowing image accompanied by joyous Pushya Nakshatra & Anant Chaturdashi fairs.",
      historicalHighlights: [
        "Installed in 1761 CE; right-trunk (Dakshinavarti) sacred Ganesha icon.",
        "Famous annual Moti Dungri Modak Festival offers gigantic 251-kg laddus/modaks.",
        "Adjacent to luminous white marble Birla Mandir overlooking JLN Marg.",
        "Every Wednesday sees thousands gather from sunrise through late evening."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Moti Dungri Mandir Trust",
      abhishekRituals: ["Free Darshan", "Wednesday Modak Prasad", "New Vehicle Blessing", "Pushya Abhishek"],
      abhishekBookingUrl: "https://motidungri.com",
      abhishekNotice: "Temple entry is free; trust live stream and festival alerts are shared via motidungri.com.",
      extraPortals: [
        { label: "Moti Dungri Official Temple Portal", url: "https://motidungri.com", description: "Official Jaipur temple schedule, live feed & festivals", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Jaipur's Bapu Nagar, Rambagh & MI Road hotels sit within 5–15 minutes of JLN Marg.",
        properties: ["Jaipur City Guest Houses & Dharamshalas", "Rambagh & Tonk Road Hotels"],
        bookingPortalUrl: "https://motidungri.com",
        bookingLabel: "Temple Portal",
        approxTariff: "Free entry • ₹900+ city hotels",
        checkInTips: "Combine Moti Dungri effortlessly with Birla Mandir next door and Govind Dev Ji in City Palace."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Live Aarti Webcast",
        streamUrl: "https://motidungri.com",
        timingNote: "Open ~5:30 AM – 1:30 PM & 4:30 PM – 9:00 PM",
        channelNote: "Official trust stream published on motidungri.com."
      },
      travelGuide: {
        nearestAirport: "Jaipur International Airport (JAI, 8 km)",
        nearestRailway: "Jaipur Junction (JP, 6 km)",
        roadAccess: "Located centrally on JLN Marg opposite Trimurti Circle.",
        bestSeason: "October to March",
        darshanTimings: "5:30 AM – 1:30 PM & 4:30 PM – 9:00 PM",
        aartiSchedule: "5:30 AM (Mangala) • 11:30 AM • 7:00 PM (Sandhya)",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Birla Mandir (Next Door)", "Govind Dev Ji City Palace (4 km)", "Trinetra Ranthambore (160 km)"],
        pilgrimTips: [
          "Pause afternoon timings (1:30–4:30 PM closure) so you arrive cleanly during morning or twilight open hours.",
          "Visit Birla Mandir marble courtyard immediately adjacent."
        ]
      },
      heroImage: "assets/ganapati/moti_dungri_1.jpg",
      gallery: [
        { src: "assets/ganapati/moti_dungri_1.jpg", title: "Moti Dungri Temple Archway", caption: "Carved sandstone arches & chhatri domes of Moti Dungri Ganesh Ji, Jaipur.", tag: "Pink City", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jaipur_-_Sri_Moti_Dungri_Ganesh_Ji_Mandir_(2022)_-_img_01.jpg" },
        { src: "assets/ganapati/moti_dungri_2.jpg", title: "Three-Domed Facade", caption: "Illuminated Pink City gateway greeting Wednesday devotees.", tag: "Architecture", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jaipur_-_Sri_Moti_Dungri_Ganesh_Ji_Mandir_(2022)_-_img_02.jpg" },
        { src: "assets/ganapati/moti_dungri_3.jpg", title: "Mandapam Pillars", caption: "Devotional courtyard framed by delicate Jaipur stonework.", tag: "Courtyard", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jaipur_-_Sri_Moti_Dungri_Ganesh_Ji_Mandir_(2022)_-_img_04.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Jaipur's Pearl Hill Protector", duration: "2 min", script: "Beneath Jaipur's Pearl Hill rises Moti Dungri Ganesh, whose centuries-old cart halted magically here in 1761 as if choosing to guard the Pink City forever. From giant festive modaks to Wednesday queues, Jaipur's joyous milestones always begin at His feet.", hi: { title: "जयपुर के मोती डूंगरी गणेश", script: "१७६१ में स्थापित जयपुर का मोती डूंगरी गणेश मंदिर गुलाबी नगरी के हर शुभ कार्य, विवाह और नए आरंभ का प्रथम पावन द्वार है।" }, mr: { title: "जयपूरचे मोती डुंगरी गणेश", script: "१७६१ मध्ये स्थापन झालेले जयपूरचे मोती डुंगरी मंदिर पिंक सिटीच्या प्रत्येक शुभ कार्याची सुरुवात मानले जाते." } , audio: { en: "assets/audio/en/moti_dungri_1.mp3", hi: "assets/audio/hi/moti_dungri_1.mp3", mr: "assets/audio/mr/moti_dungri_1.mp3" } }
      ]
    },
    {
      id: "kanipakam",
      order: 17,
      name: "Varasiddhi Vinayaka, Kanipakam",
      subtitle: "Growing Swayambhu in Bahuda River Well",
      city: "Kanipakam (Chittoor)",
      state: "Andhra Pradesh",
      region: "South",
      lat: 13.2756,
      lon: 79.0355,
      labelOffset: [-14, -10],
      stotramLine: "Varasiddhi Vināyako Kānīpāke",
      architectureStyle: "11th-Century Chola & Vijayanagara Dravidian Gopuram beside Bahuda River",
      presidingDeityNote: "Living Swayambhu Ganesha resting directly inside a natural spring well whose water never dries—celebrated across South India as upholder of truth.",
      tagline: "Chola-era Andhra shrine 68 km from Tirupati where the Swayambhu idol sits waist-deep in perennial spring water.",
      historySummary: "Located 11 km from Chittoor on the banks of the Bahuda river—barely 75 minutes from Tirupati—Sri Varasiddhi Vinayaka Swamy Temple was built in the early 11th century CE by Chola King Kulottunga I and expanded by Vijayanagara rulers in 1336 CE. Remarkably, the original Swayambhu murti sits permanently immersed inside a crystal water-filled well right inside the sanctum.",
      legendStory: "Three differently abled brothers (visually impaired, speech-impaired, and hearing-impaired) dug a dry well in Parathipalle field; suddenly their spade struck stone, blood welled forth, and golden spring water healed all three instantly! Villagers digging deeper uncovered the self-manifested idol of Ganesha—still visibly growing over centuries—where disputing villagers once swore truth holding the sacred well water ('Satya Pramana').",
      historicalHighlights: [
        "Swayambhu idol remains submerged in a perennial subterranean water well.",
        "Built by Chola King Kulottunga I (11th c.) & Vijayanagara emperors (1336 CE).",
        "Long revered for 'Sathya Pramana'—taking sacred oath by tasting well water.",
        "Ideal companion pilgrimage alongside Tirupati Balaji just 68 km north."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "AP Endowments (e-Seva)",
      abhishekRituals: ["Free Sarva Darshan", "₹100 Special Darshan", "Panchamritabhishekam", "Sankashta Hara Puja"],
      abhishekBookingUrl: "https://aptemples.ap.gov.in",
      abhishekNotice: "Darshan passes and special abhishekam tickets are issued only through Andhra Pradesh Endowments official counters & portal.",
      extraPortals: [
        { label: "AP Endowments Official Portal", url: "https://aptemples.ap.gov.in", description: "Official Andhra Pradesh temple darshan & e-seva portal", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Devasthanam Anna Satram guest rooms right beside the Bahuda river plus ample Chittoor & Tirupati stays.",
        properties: ["Sri Varasiddhi Devasthanam Rest Houses", "Chittoor & Tirupati Hotels (11–68 km)"],
        bookingPortalUrl: "https://aptemples.ap.gov.in",
        bookingLabel: "Devasthanam Info",
        approxTariff: "₹400 – ₹1,800 / night",
        checkInTips: "Pairs seamlessly on a single morning drive from Tirupati Tirumala via Pakala–Chittoor."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Festival Live & Schedule",
        streamUrl: "https://aptemples.ap.gov.in",
        timingNote: "Open 4:00 AM – 9:30 PM daily",
        channelNote: "21-day Brahmotsavam begins on Vinayaka Chavithi."
      },
      travelGuide: {
        nearestAirport: "Tirupati Airport (TIR, 82 km) / Bengaluru (BLR, 195 km)",
        nearestRailway: "Chittoor (CTO, 12 km) / Tirupati (TPTY, 68 km)",
        roadAccess: "15 minutes northwest of Chittoor town off NH-40.",
        bestSeason: "September to March",
        darshanTimings: "4:00 AM – 9:30 PM daily",
        aartiSchedule: "4:30 AM Suprabhatam • Noon Annadanam • 7:00 PM Deeparadhana",
        dressCode: "Traditional clean South Indian attire recommended.",
        recommendedStayDays: "Half Day (Tirupati / Vellore Pairing)",
        nearbyPlaces: ["Tirumala Tirupati Balaji (68 km)", "Srikalahasti (105 km)", "Vellore Golden Temple (45 km)"],
        pilgrimTips: [
          "Collect sacred Theertham (holy spring water drawn directly from the Swayambhu well) at the exit mandapam.",
          "Include Kanipakam on every Tirupati pilgrimage route!"
        ]
      },
      heroImage: "assets/ganapati/kanipakam_1.jpg",
      gallery: [
        { src: "assets/ganapati/kanipakam_1.jpg", title: "Kanipakam Painted Gopuram", caption: "Towering sculpted Rajagopuram rising above Kanipakam courtyard, Andhra Pradesh.", tag: "Gopuram", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Galipgopuram_of_Kanipakam_temple_(May_2019)_4.jpg" },
        { src: "assets/ganapati/kanipakam_2.jpg", title: "Sub-Shrines & Tank Complex", caption: "Historic Chola-Vijayanagara courtyard inside Kanipakam temple precincts.", tag: "Complex", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lord_Shiva_Temple_in_Kanipakam.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Swayambhu Rising from Living Waters", duration: "2 min", script: "Only seventy kilometers from Tirupati beside the Bahuda river stands Chola-built Kanipakam. Inside the stone sanctum sits Varasiddhi Vinayaka waist-deep inside a never-drying well whose sacred water cured three afflicted brothers centuries ago.", hi: { title: "जल-निमग्न कनिपकम वरसिद्धि विनायक", script: "तिरुपति के निकट कनिपकम में ११वीं सदी के चोल मंदिर में श्री वरसिद्धि विनायक अखंड जलकुंड के भीतर स्वयंभू रूप में विराजते हैं।" }, mr: { title: "कणिपकमचे वरसिद्धि विनायक", script: "तिरुपतीजवळील कणिपकम येथे अकराव्या शतकातील मंदिरात वरसिद्धि विनायक अखंड जलकुंडात स्वयंभू स्वरूपात विराजमान आहेत." } , audio: { en: "assets/audio/en/kanipakam_1.mp3", hi: "assets/audio/hi/kanipakam_1.mp3", mr: "assets/audio/mr/kanipakam_1.mp3" } }
      ]
    },
    {
      id: "pillayarpatti",
      order: 18,
      name: "Karpaga Vinayagar, Pillayarpatti",
      subtitle: "6th-Century Pandya Rock-Cut Cave • Two-Armed Ganesha",
      city: "Pillayarpatti",
      state: "Tamil Nadu",
      region: "South",
      lat: 10.1235,
      lon: 78.6134,
      labelOffset: [12, 10],
      stotramLine: "Karpaka Vināyakaṁ Piḷḷaiyārpaṭṭī",
      architectureStyle: "Early Pandya Monolithic Granite Cave (c. 4th–6th Century CE) + Rajagopurams",
      presidingDeityNote: "Rare 6-foot two-armed ('Dvibhuja') Valampuri Vinayagar carved directly into a granite cave holding a Shivalinga in His right palm.",
      tagline: "One of India's oldest rock-cut Ganesha sanctuaries—where six-foot two-armed Karpaga Vinayagar holds a Lingam.",
      historySummary: "Nestled peacefully between granite hillocks in Sivaganga's Chettinad heritage belt (near Karaikudi), Pillayarpatti Karpaga Vinayagar Temple contains rock-cut Vatteluttu Tamil inscriptions dating back over 1,500 years to early Pandya sculptors. Unlike standard four-armed icons, the colossal 6-foot granite Vinayagar carved seamlessly into the cave wall shows just two arms, coiled right-turned trunk (Valampuri), and no mouse mount!",
      legendStory: "Honored as the ancestral Wish-Fulfilling Kalpavriksha Tree ('Karpagam') of Tamil Nadu's Nagarathar community, the deity famously holds a miniature Shivalinga in His right palm and sits cross-legged without resting His belly, blessing seekers of craftsmanship, clarity, and righteous prosperity.",
      historicalHighlights: [
        "1,500-year-old early Pandya granite cave temple featuring Vatteluttu stone inscriptions.",
        "Extremely rare TWO-ARMED (Dvibhuja) 6-foot monolithic cave Ganesha.",
        "Curled right-turned trunk (Valampuri) holding a Shivalinga in the right palm.",
        "Protected lovingly by Chettinad's Nagarathar heritage patrons."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Nagarathar Temple Counter",
      abhishekRituals: ["Free Cave Darshan", "18-Kgs Modak (Chaturthi)", "Golden Kavacham Seva", "Archana"],
      abhishekBookingUrl: "https://hrce.tn.gov.in",
      abhishekNotice: "General cave darshan is free; special sevas and golden chariot offerings are managed strictly by the hereditary Nagarathar office inside the temple.",
      extraPortals: [
        { label: "TN HRCE Temple Portal", url: "https://hrce.tn.gov.in", description: "Official Tamil Nadu Temple Heritage portal", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Spacious Nagarathar guest houses in Pillayarpatti plus historic Chettinad mansions & Karaikudi hotels (12 km).",
        properties: ["Pillayarpatti Devasthanam Rest Houses", "Karaikudi Chettinad Heritage Stays (12 km)"],
        bookingPortalUrl: "https://hrce.tn.gov.in",
        bookingLabel: "Temple Portal",
        approxTariff: "Free – ₹1,800 / night",
        checkInTips: "Arrive early morning for serene close-up cave darshan of the rare two-armed granite Ganesha."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Vinayaka Chaturthi Fair",
        streamUrl: "https://hrce.tn.gov.in",
        timingNote: "Open 6:00 AM – 1:00 PM & 4:00 PM – 8:30 PM",
        channelNote: "Famous 10-day Vinayaka Chaturthi flag-hoisting & colossal modak offering."
      },
      travelGuide: {
        nearestAirport: "Madurai Airport (IXM, 75 km) / Tiruchirappalli (TRZ, 85 km)",
        nearestRailway: "Karaikudi Junction (KKDI, 12 km)",
        roadAccess: "15 minutes west of Karaikudi off Madurai–Karaikudi Highway.",
        bestSeason: "October to March",
        darshanTimings: "6:00 AM – 1:00 PM & 4:00 PM – 8:30 PM",
        aartiSchedule: "6:00 AM Thirupalli Ezhuchi • 12:00 PM Uchikalam • 8:00 PM Sayarakshai",
        dressCode: "Traditional clean South Indian attire; men remove shirts near inner cave sanctum.",
        recommendedStayDays: "1 Day (Pair with Karaikudi Chettinad & Madurai Meenakshi)",
        nearbyPlaces: ["Karaikudi Heritage Mansions (12 km)", "Madurai Meenakshi (70 km)", "Rameshwaram (155 km)"],
        pilgrimTips: [
          "Look closely at the two arms and Vatteluttu Tamil rock inscription etched on the early Pandya cave wall.",
          "Notice the huge sacred temple pond right beside the painted southern Rajagopuram."
        ]
      },
      heroImage: "assets/ganapati/pillayarpatti_2.jpg",
      gallery: [
        { src: "assets/ganapati/pillayarpatti_2.jpg", title: "Karpaga Vinayagar Gopuram & Tank", caption: "Ornate painted towers & stone tank of 6th-century Pillayarpatti cave temple.", tag: "6th c. Pandya", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pillayarpatti_Karapaga_Vinayagar_Temple,_4M99+P47_-_vrtmrtn2k26_(22).jpg" },
        { src: "assets/ganapati/pillayarpatti_3.jpg", title: "Granite Pillared Mandapam", caption: "Sculpted Dravidian stone hall framing the ancient rock cave.", tag: "Mandapam", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pillayarpatti_Karapaga_Vinayagar_Temple,_4M99+P47_-_vrtmrtn2k26_(29).jpg" },
        { src: "assets/ganapati/pillayarpatti_1.jpg", title: "Sacred Ritual Courtyard", caption: "Traditional Chettinad temple corridor & ritual drums at Pillayarpatti.", tag: "Tradition", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pillayarpatti_Karapaga_Vinayagar_Temple,_4M99+P47_-_vrtmrtn2k26_(15).jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Six-Foot Granite Cave Marvel of the Pandyas", duration: "2 min", script: "Carved straight into living granite over fifteen hundred years ago stands Pillayarpatti Karpaga Vinayagar. Rare among all Indian temples, this towering cave image wears only two arms, curls His trunk to the right, and tenderly cradles a miniature Shivalinga in His palm.", hi: { title: "पिल्लैयारपट्टी का प्राचीन पांड्य गुफा मंदिर", script: "तमिलनाडु के पिल्लैयारपट्टी में छठी शताब्दी की पांड्य गुफा में उत्कीर्ण छह फीट ऊँचे द्विभुज कर्पग विनायक अत्यंत दुर्लभ और प्राचीन हैं।" }, mr: { title: "पिल्लैयारपट्टीचे प्राचीन गुहा मंदिर", script: "तामिळनाडूतील सहाव्या शतकातील दगडी गुहेत कोरलेले सहा फुटी द्विभुज कर्पग विनायक मंदिर भारतातील अत्यंत प्राचीन स्थानांपैकी एक आहे." } , audio: { en: "assets/audio/en/pillayarpatti_1.mp3", hi: "assets/audio/hi/pillayarpatti_1.mp3", mr: "assets/audio/mr/pillayarpatti_1.mp3" } }
      ]
    },
    {
      id: "ucchi_pillayar",
      order: 19,
      name: "Ucchi Pillayar Rockfort, Trichy",
      subtitle: "83-Meter Monolithic Rock Climb • 7th Century Pallava",
      city: "Tiruchirappalli",
      state: "Tamil Nadu",
      region: "South",
      lat: 10.8278,
      lon: 78.697,
      labelOffset: [-14, 12],
      stotramLine: "Ucci Piḷḷaiyār Triśirāpurī",
      architectureStyle: "3.8-Billion-Year-Old Monolithic Rock Pinnacle Sanctum (417 Steps)",
      presidingDeityNote: "Rock-summit Vinayagar watching over the entire Kaveri river delta, linked directly to Sri Ranganathaswamy of Srirangam.",
      tagline: "417 stone-cut steps soaring atop Trichy's 273-foot granite peak where Ganesha placed Ranganatha gently beside the Kaveri.",
      historySummary: "Crowning a dramatic 83-meter (273-foot) granite crag older than the Himalayas in central Tiruchirappalli, Ucchi Pillayar Temple stands high above the lower Pallava-Chola Tayumanaswamy Shiva rock-cut shrine. Climbing 417 covered stone steps opens a breathtaking 360-degree panorama across Srirangam island's gopurams and the winding Kaveri river.",
      legendStory: "As Vibhishana journeyed home to Lanka bearing Lord Ranganatha's resting Vimana—warned never to set it down on earth—celestial devas sought Ganesha's help so Ranganatha would remain in South India. Disguised as a simple cowherd boy at dusk beside the Kaveri, Ganesha placed the heavy Vimana firmly onto Srirangam island and dashed straight up this tall granite rock before Vibhishana caught up and tapped His forehead lovingly in awe—leaving a small stone dimple still visible today!",
      historicalHighlights: [
        "Climbs 417 covered rock-cut stairs atop an ancient 3.8-billion-year granite crag.",
        "Origin story directly links Srirangam Ranganathaswamy and Trichy Rockfort.",
        "Houses the majestic Tayumanaswamy Shiva cave hall mid-way down the cliff.",
        "Sweeping sunrise/sunset views overlooking Kaveri River & Srirangam."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "TN HRCE Trichy",
      abhishekRituals: ["Free Darshan", "Special Entry / Steps", "Tayumanaswamy Cave Stop", "Pournami Abhishekam"],
      abhishekBookingUrl: "https://hrce.tn.gov.in",
      abhishekNotice: "Temple entry is minimal/free (small ₹3–₹20 heritage step maintenance receipt at base gate); avoid midday step heat.",
      extraPortals: [
        { label: "TN HRCE Official Portal", url: "https://hrce.tn.gov.in", description: "Official HRCE Trichy temple portal", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Extensive Trichy Chatram Bus Stand & Srirangam island pilgrim hotels just 3–5 km away.",
        properties: ["TTDC Hotel Tamil Nadu Trichy", "Srirangam & Cantonment Hotels"],
        bookingPortalUrl: "https://hrce.tn.gov.in",
        bookingLabel: "HRCE Info",
        approxTariff: "₹600 – ₹2,600 / night",
        checkInTips: "Climb either around 6:30 AM dawn or 4:45 PM toward dusk to enjoy cool granite steps and golden Kaveri light."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open All Day",
        streamUrl: "https://hrce.tn.gov.in",
        timingNote: "Open 6:00 AM – 8:00 PM daily",
        channelNote: "Pause halfway down inside the lower 100-pillared Tayumanaswamy Shiva shrine."
      },
      travelGuide: {
        nearestAirport: "Tiruchirappalli Int'l Airport (TRZ, 8 km)",
        nearestRailway: "Tiruchirappalli Fort (TP, 1.2 km) / Trichy Jn (TPJ, 4 km)",
        roadAccess: "15 minutes from Trichy Junction straight through Rockfort Bazaar lanes.",
        bestSeason: "October to March",
        darshanTimings: "6:00 AM – 8:00 PM daily",
        aartiSchedule: "6:30 AM • 12:00 PM • 6:30 PM",
        dressCode: "Modest walking attire; carry socks if climbing mid-morning granite stairs.",
        recommendedStayDays: "Half Day (Pair with Srirangam Ranganathaswamy & Thiruvanaikaval)",
        nearbyPlaces: ["Sri Ranganathaswamy Srirangam (5 km)", "Jambukeswarar Thiruvanaikaval (4 km)", "Kallanai Dam (20 km)"],
        pilgrimTips: [
          "Always climb slowly with drinking water—the summit breeze over Kaveri & Srirangam gopurams is unforgettable.",
          "Visit Ucchi Pillayar and Srirangam together on the same morning for their shared sacred story."
        ]
      },
      heroImage: "assets/ganapati/ucchi_pillayar_1.jpg",
      gallery: [
        { src: "assets/ganapati/ucchi_pillayar_1.jpg", title: "Trichy Rockfort Summit Shrine", caption: "Iconic granite pinnacle crowned by Ucchi Pillayar overlooking Tiruchirappalli.", tag: "Rockfort Peak", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ucchi_Pillayar_Temple,_Trichy_Rock_Fort_(11876064794).jpg" },
        { src: "assets/ganapati/ucchi_pillayar_2.jpg", title: "Rockfort Cliff & Step Approach", caption: "Ancient Pallava–Nayak granite staircase & fort walls.", tag: "417 Steps", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Uccipillaiyar-Temple-Rockfort-Trichy-TanilNadu-India.jpg" },
        { src: "assets/ganapati/ucchi_pillayar_3.jpg", title: "Golden Evening Skyline", caption: "Ucchi Pillayar rising dramatically above the Trichy tank at dusk.", tag: "Skyline", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:ROCKFORT_TEMPLE,_Trichy.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "417 Steps Above the Kaveri Island", duration: "2 min", script: "Soaring eighty-three meters atop granite older than the Himalayas crowns Trichy's Ucchi Pillayar. From here pilgrims gaze straight across the palm-lined Kaveri onto Srirangam's towers—remembering the playful cowherd Ganesha who anchored Lord Ranganatha gently on Tamil soil.", hi: { title: "त्रिची रॉकफोर्ट के उचि पिल्लैयार", script: "तिरुचिरापल्ली में ८३ मीटर ऊँची चट्टान पर ४१७ सीढ़ियाँ चढ़कर उचि पिल्लैयार मंदिर आता है, जहाँ से श्रीरंगम और कावेरी का अद्भुत दृश्य दिखता है।" }, mr: { title: "त्रिची रॉकफोर्टचे उचि पिल्लैयार", script: "तिरुचिरापल्लीतील २७३ फूट उंच खडकावर ४१७ पायऱ्या चढून उचि पिल्लैयार मंदिर लागते, जिथून कावेरी व श्रीरंगमचे विहंगम दर्शन घडते." } , audio: { en: "assets/audio/en/ucchi_pillayar_1.mp3", hi: "assets/audio/hi/ucchi_pillayar_1.mp3", mr: "assets/audio/mr/ucchi_pillayar_1.mp3" } }
      ]
    },
    {
      id: "manakula",
      order: 20,
      name: "Manakula Vinayagar, Puducherry",
      subtitle: "Golden-Spired 17th-Century Coastal Shrine",
      city: "Puducherry",
      state: "Puducherry",
      region: "South",
      lat: 11.9333,
      lon: 79.834,
      labelOffset: [12, 8],
      stotramLine: "Maṇakkuḷa Vināyako Puducceryām",
      architectureStyle: "South Indian Coastal Dravidian Sanctum with Gold-Plated Vimana & Painted Ceiling Panels",
      presidingDeityNote: "Bhuvanesha Ganapati sculpted gracefully atop a coastal sandy pond ('Manal Kulam'), revered under a gold-plated chariot.",
      tagline: "Beloved golden-spired sanctuary steps from Puducherry's French Quarter & Bay of Bengal Promenade.",
      historySummary: "Standing just 400 meters from the Bay of Bengal promenade in White Town, Puducherry, Arulmigu Manakula Vinayagar Temple predates the 1666 CE French arrival. Named after the sandy sacred tank nearby ('Manal' = sand, 'Kulam' = pond), its serene halls display forty colorful painted panels depicting Ganesha's sixteen traditional forms (Shodasha Ganapati) beneath an eight-kilogram golden vimana.",
      legendStory: "Colonial chronicles remember how every attempt by early European governors to relocate the small seaside idol failed mysteriously—repeatedly returning untouched to its sandy sanctuary until religious harmony prevailed! Subramania Bharati spent cherished hours here composing fiery devotional Tamil poetry to Vinayagar.",
      historicalHighlights: [
        "Predates 1666 CE French settlement; celebrates 400+ years of uninterrupted worship.",
        "40 vivid ceiling frescoes illustrate Ganesha's life & 16 Shodasha Ganapati forms.",
        "8-kg solid golden chariot & gold-plated Sanctum Vimana.",
        "Celebrated by poet Subramania Bharati in timeless Tamil lyrics."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Puducherry HRCE Trust",
      abhishekRituals: ["Free Darshan", "Golden Chariot Pulling (₹1,500)", "Vehicle Puja", "Abhishekam"],
      abhishekBookingUrl: "https://manakulavinayagar.py.gov.in",
      abhishekNotice: "Darshan is free; golden chariot & archana sevas are booked strictly at the official Puducherry Govt HRCE counter inside the temple.",
      extraPortals: [
        { label: "Manakula Vinayagar Govt Portal", url: "https://manakulavinayagar.py.gov.in", description: "Official Puducherry government temple portal & timings", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Walkable White Town heritage guesthouses, Sri Aurobindo Ashram guest houses, and Promenade hotels (300 m).",
        properties: ["White Town & Mission Street Hotels", "Promenade Beach Lodges"],
        bookingPortalUrl: "https://manakulavinayagar.py.gov.in",
        bookingLabel: "Official Portal",
        approxTariff: "Free darshan • ₹900+ city stays",
        checkInTips: "Just 2 minutes walk from Sri Aurobindo Ashram and Puducherry Promenade Beach."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open All Day",
        streamUrl: "https://manakulavinayagar.py.gov.in",
        timingNote: "Open 5:45 AM – 12:30 PM & 4:00 PM – 9:30 PM",
        channelNote: "Official updates published by Puducherry Hindu Religious Institutions."
      },
      travelGuide: {
        nearestAirport: "Puducherry (PNY, 5 km) / Chennai (MAA, 145 km)",
        nearestRailway: "Puducherry (PDY, 1.5 km)",
        roadAccess: "2.5 hours south of Chennai along scenic East Coast Road (ECR).",
        bestSeason: "October to March",
        darshanTimings: "5:45 AM – 12:30 PM & 4:00 PM – 9:30 PM",
        aartiSchedule: "6:00 AM • 12:00 PM • 6:30 PM • 9:00 PM",
        dressCode: "Modest respectful attire.",
        recommendedStayDays: "1 Day (Walkable Heritage Quarter)",
        nearbyPlaces: ["Sri Aurobindo Ashram (200 m)", "Promenade Beach (400 m)", "Chidambaram & Tiruvannamalai"],
        pilgrimTips: [
          "Tilt your gaze upward inside the inner mandapam to trace all 16 painted Shodasha Ganapati panels.",
          "Walk straight from dawn temple darshan onto sunrise at Rock Promenade Beach."
        ]
      },
      heroImage: "assets/ganapati/manakula_2.jpg",
      gallery: [
        { src: "assets/ganapati/manakula_2.jpg", title: "Manakula Vinayagar Gopuram", caption: "Bright saffron-and-gold gopuram steps from Puducherry's French Quarter.", tag: "Puducherry", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Arulmigu_Manakula_Vinayagar_Temple_at_Pondichery.jpg" },
        { src: "assets/ganapati/manakula_3.jpg", title: "Coconut Offering Court", caption: "Devotees offering coconuts outside the lively coastal sanctuary.", tag: "Devotion", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Coconut_breaking_point_at_manakula_vinayagar_temple.JPG" },
        { src: "assets/ganapati/manakula_1.jpg", title: "Inner Courtyard Hall", caption: "Serene prayerful moments inside the centuries-old Vinayagar shrine.", tag: "Hall", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_devotee_at_manakula_vinayagar_temple.JPG" }
      ],
      audioChapters: [
        { number: 1, title: "Golden Beacon by the Bay of Bengal", duration: "2 min", script: "Steps from Puducherry's sunlit seafront stands golden-spired Manakula Vinayagar, predating European settlement in White Town. Immortalized in verse by Subramania Bharati and adorned with painted panels of all sixteen Ganapati forms, it anchors the coast in living stillness.", hi: { title: "पुदुचेरी के मनाकुला विनायगर", script: "बंगाल की खाड़ी से कुछ ही कदम दूर पुदुचेरी के मनाकुला विनायगर मंदिर का स्वर्ण विमान और सोलह गणपति रूपों के भित्तिचित्र अत्यंत दर्शनीय हैं।" }, mr: { title: "पुदुच्चेरीचे मनाकुला विनायगर", script: "बंगालच्या उपसागराशेजारी वसलेले मनाकुला विनायगर मंदिर सुवर्ण कळस व सोळा गणपती रूपांच्या चित्रांसाठी प्रसिद्ध आहे." } , audio: { en: "assets/audio/en/manakula_1.mp3", hi: "assets/audio/hi/manakula_1.mp3", mr: "assets/audio/mr/manakula_1.mp3" } }
      ]
    },
    {
      id: "idagunji",
      order: 21,
      name: "Maha Ganapati, Idagunji",
      subtitle: "1,500-Year Standing Two-Armed Icon • Coastal Karnataka",
      city: "Idagunji (Honnavar)",
      state: "Karnataka",
      region: "South",
      lat: 14.2369,
      lon: 74.4776,
      labelOffset: [-14, 10],
      stotramLine: "Iḍaguñji Mahāgaṇapataye",
      architectureStyle: "Traditional Malnad–Karavali Tiled Sanctuary in Lush Areca Palm Groves",
      presidingDeityNote: "Unique black-stone 88-cm STANDING Two-Armed ('Dvibhuja') Balaganapati cradling a modak and lotus without His mouse mount.",
      tagline: "Verdant coastal Karnataka grove near Murdeshwar & Gokarna housing a 1,500-year-old standing two-armed Ganesha.",
      historySummary: "Nestled peacefully amidst coconut and arecanut orchards beside the Sharavathi river delta near Honnavar in Uttara Kannada, Sri Vinayaka Devasthana of Idagunji welcomes roughly one million pilgrims yearly. Its black basalt image is remarkably rare: a youthful two-armed standing child Ganesha (~88 cm tall) consecrated by Sage Valakhilya over fifteen centuries ago.",
      legendStory: "As Sage Valakhilya and fellow rishis performed great coastal yajñas at Kundagiri during the close of Dvapara Yuga amidst forest hurdles, Narada advised invoking Ganesha first. Appearing here amidst Kunjaranya woods beside the Sharavathi waters, child Ganesha blessed the unbroken sacrifice—turning Idagunji into coastal Karnataka's cherished first stop before Murdeshwar or Gokarna.",
      historicalHighlights: [
        "Very rare STANDING TWO-ARMED (Dvibhuja) black stone Balaganapati icon.",
        "Holds a sweet modak in left palm and lotus in right; wears no crown or mouse.",
        "Serves free hygienic Sattvic Annaprasadam meals daily to visiting pilgrims.",
        "Barely 18 km north of Murdeshwar Shiva & 65 km south of Gokarna Mahabaleshwar."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Idagunji Temple Trust",
      abhishekRituals: ["Free Darshan & Midday Prasad Meal", "Panchakajjaya Offering", "Ranga Puja", "Gana Homa"],
      abhishekBookingUrl: "https://idagunjitemple.org",
      abhishekNotice: "General darshan and afternoon community meal are free; sevas & Panchakajjaya are booked inside the temple office.",
      extraPortals: [
        { label: "Idagunji Official Devasthana", url: "https://idagunjitemple.org", description: "Official Uttara Kannada temple trust timings & seva info", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Devasthana Yatri Nivas rooms at Idagunji plus ample Honnavar & Murdeshwar beachfront resorts (14–18 km).",
        properties: ["Sri Idagunji Temple Trust Guest Rooms", "Honnavar & Murdeshwar Beach Stays"],
        bookingPortalUrl: "https://idagunjitemple.org",
        bookingLabel: "Trust Info",
        approxTariff: "Free meals • ₹600 – ₹2,500 stays",
        checkInTips: "Pairs effortlessly in a single Karavali coastal triangle: Idagunji → Murdeshwar → Gokarna!"
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open Daily",
        streamUrl: "https://idagunjitemple.org",
        timingNote: "Open 6:00 AM – 1:00 PM & 3:00 PM – 8:30 PM",
        channelNote: "Midday Annaprasadam welcomes all visitors calmly."
      },
      travelGuide: {
        nearestAirport: "Mangaluru (IXE, 185 km) / Goa Dabolim (GOI, 170 km)",
        nearestRailway: "Honnavar (HNA, 13 km) / Murdeshwar (MRDW, 17 km — Konkan Railway)",
        roadAccess: "7 km east of NH-66 near Honnavar along smooth palm-lined road.",
        bestSeason: "September to March",
        darshanTimings: "6:00 AM – 1:00 PM & 3:00 PM – 8:30 PM",
        aartiSchedule: "6:30 AM • 12:30 PM (Mahapuja & Annaprasad) • 7:30 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day (Coastal Karnataka Circuit)",
        nearbyPlaces: ["Murdeshwar Temple (18 km)", "Sharavathi Backwaters & Honnavar", "Gokarna Mahabaleshwar (65 km)"],
        pilgrimTips: [
          "Taste traditional coconut-jaggery Panchakajjaya prasadam offered exclusively to Idagunji Ganapati.",
          "Plan Murdeshwar sunset right after peaceful afternoon darshan here."
        ]
      },
      heroImage: "assets/ganapati/idagunji_1.jpg",
      gallery: [
        { src: "assets/ganapati/idagunji_1.jpg", title: "Idagunji Temple Facade", caption: "Carved coastal Karnataka sanctuary framed by lush arecanut groves.", tag: "Uttara Kannada", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:2025_Idagunji_Ganesh_Temple_view.jpg" },
        { src: "assets/ganapati/idagunji_2.jpg", title: "Traditional Courtyard Gateway", caption: "Gopuram archway welcoming coastal devotees to Balaganapati Darshan.", tag: "Gateway", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Edagunji_Ganesh_Temple%27s_Entrance_-_panoramio.jpg" },
        { src: "assets/ganapati/idagunji_3.jpg", title: "Palm-Grove Entrance", caption: "Peaceful pathway beside the Sharavathi river valley.", tag: "Karavali", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Entrance_to_Shri_Ganesh_Temple_at_Gokarna_-_panoramio.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Standing Child Ganesha of the Palm Groves", duration: "2 min", script: "Hidden amidst emerald coastal orchards near Murdeshwar waits fifteen-century-old Idagunji. Unlike seated sculptures across the plains, here stands a slender two-armed black stone Balaganapati holding a gentle modak and lotus without His mouse.", hi: { title: "ताड़-कुंजों में खड़े द्विभुज इडगुंजी महागणपति", script: "कर्नाटक के उत्तर कन्नड़ में मुरुदेश्वर के निकट इडगुंजी में १५०० वर्ष प्राचीन द्विभुज खड़ी बालगणपति प्रतिमा विराजमान है।" }, mr: { title: "इडगुंजीचे उभे द्विभुज महागणपती", script: "कर्नाटकातील होन्नावरजवळील इडगुंजी येथे दीड हजार वर्षांपूर्वीची उभ्या द्विभुज बालगणपतीची दुर्मीळ मूर्ती आहे." } , audio: { en: "assets/audio/en/idagunji_1.mp3", hi: "assets/audio/hi/idagunji_1.mp3", mr: "assets/audio/mr/idagunji_1.mp3" } }
      ]
    },
    {
      id: "dodda_ganapathi",
      order: 22,
      name: "Dodda Ganapathi, Bengaluru",
      subtitle: "18-Foot Monolith • Kempegowda Heritage",
      city: "Bengaluru",
      state: "Karnataka",
      region: "South",
      lat: 12.9431,
      lon: 77.5683,
      labelOffset: [-14, 12],
      stotramLine: "Doḍḍa Gaṇapate Beṅgaḷūru",
      architectureStyle: "16th-Century Kempegowda Granite Monolith & Vijayanagara Mantapa beside Bugle Rock Park",
      presidingDeityNote: "Colossal 18-foot tall × 16-foot wide monolithic living granite Ganapati—famous for over-100 kg fresh butter ('Benne') coatings!",
      tagline: "Basavanagudi's monumental 18-foot Kempegowda monolith beside the iconic Bull Temple and Bugle Rock Park.",
      historySummary: "Towering peacefully beside the historic 16th-century Bull (Nandi) Temple inside Basavanagudi's shaded Bugle Rock gardens, Shree Dodda ('Big') Ganapathi was consecrated by Bengaluru founder Nadaprabhu Kempegowda I. Carved straight from an 18-foot single living granite boulder, the deity draws city devotees year-round—especially during the spectacular 'Benne Alankara' where volunteers sculpt the giant granite figure completely in fresh white butter!",
      legendStory: "When Kempegowda spotted an outcropping rock shaped naturally like Ganesha right below the rocky crest of Basavanagudi (where legendary Nandi stood guard over groundnut farms), artisans carved this serene colossus—still believed locally to gently expand rightward across centuries.",
      historicalHighlights: [
        "18-foot-tall × 16-foot-wide single monolithic granite Ganesha sculpted by Kempegowda (16th c.).",
        "World-famous 'Benne Alankara' coats the entire 18-foot sculpture in ~100 kg fresh butter!",
        "Shares serene garden grounds with Big Bull Temple (Nandi) and Bugle Rock Park.",
        "Adjacent site of Bengaluru's centuries-old Kadalekayi Parishe (Groundnut Fair)."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Karnataka Muzrai Department",
      abhishekRituals: ["Free Darshan", "Benne Alankara View", "Archana & Panchamrit", "Sankashti Puja"],
      abhishekBookingUrl: "https://itms.kar.nic.in",
      abhishekNotice: "Darshan is completely free; official Karnataka Endowment sevas are booked at the counter beside the mandap.",
      extraPortals: [
        { label: "Karnataka Muzrai Portal", url: "https://itms.kar.nic.in", description: "Official Karnataka Endowment temple schedule", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Central Bengaluru Basavanagudi & Jayanagar hotels sit just 5–10 minutes away.",
        properties: ["Basavanagudi & Jayanagar City Hotels", "Lalbagh Corridor Guest Houses"],
        bookingPortalUrl: "https://itms.kar.nic.in",
        bookingLabel: "Muzrai Info",
        approxTariff: "Free entry • ₹900+ city stays",
        checkInTips: "Walk calmly straight from Dodda Ganapathi next door to Big Bull (Basavanna) Temple & historic Lalbagh Botanical Garden."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open All Day",
        streamUrl: "https://itms.kar.nic.in",
        timingNote: "Open 6:30 AM – 12:30 PM & 5:30 PM – 8:30 PM",
        channelNote: "Kadalekayi Parishe groundnut harvest fair turns Basavanagudi festive every November."
      },
      travelGuide: {
        nearestAirport: "Kempegowda Int'l Airport, Bengaluru (BLR, 38 km)",
        nearestRailway: "KSR Bengaluru City (SBC, 5 km)",
        roadAccess: "Located on Bull Temple Road in Basavanagudi; 1.2 km from Lalbagh / National College Metro.",
        bestSeason: "All year (November Kadalekayi Parishe & Ganesh Chaturthi)",
        darshanTimings: "6:30 AM – 12:30 PM & 5:30 PM – 8:30 PM",
        aartiSchedule: "7:00 AM • 12:00 PM • 7:30 PM",
        dressCode: "Modest casual or traditional attire.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Big Bull Temple (Next Door)", "Bugle Rock Park", "Lalbagh Botanical Garden (2 km)", "Kurudumale (105 km)"],
        pilgrimTips: [
          "Visit both Dodda Ganapathi and the adjoining 16th-century Nandi Bull Temple inside one shaded garden walk.",
          "Check festival notices if you want to behold the rare fresh-butter Benne Alankara dressing."
        ]
      },
      heroImage: "assets/ganapati/dodda_ganapathi_1.jpg",
      gallery: [
        { src: "assets/ganapati/dodda_ganapathi_1.jpg", title: "Dodda Ganapathi Shrine Gate", caption: "Illuminated Dravidian tower sheltering Kempegowda's 18-foot monolith in Basavanagudi.", tag: "Bengaluru", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shree_Dodda_Ganapathi_Temple.jpg" },
        { src: "assets/ganapati/dodda_ganapathi_2.jpg", title: "Adjacent Bull Temple Complex", caption: "Historic 16th-century granite Dravidian architecture in Bugle Rock Park.", tag: "Heritage", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Big_bull_temple_bangalore_01.jpg" },
        { src: "assets/ganapati/dodda_ganapathi_3.jpg", title: "Bugle Rock Precinct", caption: "Shaded stone courtyard connecting Basavanagudi's twin shrines.", tag: "Garden Walk", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bull_temple_03.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Kempegowda's 18-Foot Monolith", duration: "2 min", script: "Under the banyan shade of Basavanagudi rises eighteen-foot Dodda Ganapathi, carved straight out of living granite by Bengaluru founder Kempegowda. Twice each season, devoted priests lovingly dress this gentle colossus from crown to toe in over a hundred kilos of fresh white butter.", hi: { title: "बेंगलुरु के १८ फुट विशाल दोड्डा गणपति", script: "१६वीं सदी में केम्पेगौड़ा द्वारा एकाश्म ग्रेनाइट से तराशे १८ फुट ऊँचे दोड्डा गणपति मंदिर में 'बेन्ने अलंकार' (ताज़ा मक्खन श्रृंगार) अत्यंत प्रसिद्ध है।" }, mr: { title: "बेंगळुरूचे १८ फुटी दोड्डा गणपती", script: "केंपेगौडांनी सोळाव्या शतकात घडवलेली १८ फुटी एकसंध ग्रॅनाइट मूर्ती व तिचा प्रसिद्ध 'बेन्ने अलंकार' (लोणी लेपन) बेंगळुरूचे मोठे आकर्षण आहे." } , audio: { en: "assets/audio/en/dodda_ganapathi_1.mp3", hi: "assets/audio/hi/dodda_ganapathi_1.mp3", mr: "assets/audio/mr/dodda_ganapathi_1.mp3" } }
      ]
    },
    {
      id: "kurudumale",
      order: 23,
      name: "Kurudumale Maha Ganapati",
      subtitle: "13.5-Foot Vijayanagara Monolith • Consecrated by Trimurti",
      city: "Kurudumale (Mulbagal)",
      state: "Karnataka",
      region: "South",
      lat: 13.2044,
      lon: 78.3666,
      labelOffset: [12, -8],
      stotramLine: "Kuḍumale Mahāgaṇapate",
      architectureStyle: "Vijayanagara Stone Pillared Pavilion (Outer Walls Built Without Mortar)",
      presidingDeityNote: "Awe-inspiring 13.5-foot tall monolithic black saligrama-granite Ganesha seated calmly beneath towering stone pillars.",
      tagline: "Monumental 13.5-foot saligrama Ganesha 105 km east of Bengaluru—historically built by Jakkanachari & Vijayanagara kings.",
      historySummary: "Set beside ancient granite tors 10 km from Mulbagal along the Bengaluru–Tirupati highway corridor, Kurudumale ('Koodumalai' — Gathering Hill) shelters one of South India's most majestic icons: a colossal 13.5-foot monolithic Ganesha carved from dark saligrama-like stone! Originally honored simply in open air before Vijayanagara Emperor Krishnadevaraya raised the soaring granite pavilion around it, Kurudumale lies right beside the Chola-Vijayanagara Someshwara temple.",
      legendStory: "Puranic lore relates that Brahma, Vishnu, and Shiva met on this tranquil boulder ridge ('Koodu-malai') to worship Mahaganapati prior to vanquishing Tripurasura, while Sri Rama paused here on His triumphant return from Lanka. Remarkably, two master Vijayanagara sculptors—Jakanachari and his son Dakanachari—reportedly shaped halves of the soaring granite halls.",
      historicalHighlights: [
        "13.5-foot colossal monolithic dark-stone Ganesha seated inside tall granite hall.",
        "Open-to-sky worship existed for centuries before Krishnadevaraya raised today's stone roof.",
        "Stands beside the intricately sculpted Chola–Vijayanagara Someshwara Shiva Temple.",
        "Easy 20-minute detour off Bengaluru–Tirupati NH-75 near Mulbagal."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Karnataka Muzrai Office",
      abhishekRituals: ["Free Darshan", "Someshwara Pairing", "Gana Homam", "Panchamritabhisheka"],
      abhishekBookingUrl: "https://itms.kar.nic.in",
      abhishekNotice: "Darshan is completely free; visit both Maha Ganapati and adjoining Someshwara Temple on the same serene courtyard.",
      extraPortals: [
        { label: "Karnataka Muzrai Info", url: "https://itms.kar.nic.in", description: "Official Karnataka Endowment portal", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Mulbagal town lodges (10 km) or day-trip easily from Bengaluru (105 km) en route to Tirupati & Kanipakam.",
        properties: ["Mulbagal Town Guest Houses (10 km)", "Kolar & Bengaluru East Stays"],
        bookingPortalUrl: "https://itms.kar.nic.in",
        bookingLabel: "Muzrai Portal",
        approxTariff: "Free entry • ₹600+ highway lodges",
        checkInTips: "Sits right along the golden spiritual corridor linking Bengaluru Dodda Ganapathi → Kurudumale → Kanipakam → Tirupati!"
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Daily Worship",
        streamUrl: "https://itms.kar.nic.in",
        timingNote: "Open 6:00 AM – 8:00 PM daily",
        channelNote: "Spend 15 quiet minutes inspecting the Yali stone balustrades of neighboring Someshwara Mandir."
      },
      travelGuide: {
        nearestAirport: "Kempegowda Int'l Airport, Bengaluru (BLR, 102 km)",
        nearestRailway: "Bangarapet / Kolar (KLZ, 38 km) / Chittoor (72 km)",
        roadAccess: "2 hours east of Bengaluru via NH-75 → Mulbagal → 8 km north to Kurudumale.",
        bestSeason: "September to March",
        darshanTimings: "6:00 AM – 8:00 PM daily",
        aartiSchedule: "6:30 AM • 12:00 PM • 7:00 PM",
        dressCode: "Modest Indian or clean travel attire.",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Chola Someshwara Temple (Same Courtyard)", "Kotilingeshwara (32 km)", "Kanipakam (75 km)"],
        pilgrimTips: [
          "Pause on the road from Bengaluru to Tirupati/Kanipakam—Kurudumale adds less than 30 minutes detour!",
          "Admire the dry-masonry granite walls standing cleanly without lime mortar."
        ]
      },
      heroImage: "assets/ganapati/kurudumale_2.jpg",
      gallery: [
        { src: "assets/ganapati/kurudumale_2.jpg", title: "Kurudumale Carved Ganesha", caption: "Intricate granite temple craftsmanship inside the serene Kurudumale complex, Karnataka.", tag: "Vijayanagara", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:KAKV372_Kurudumale_-_Someshwara_temple_Ganesha_near_Mukhamandapa.jpg" },
        { src: "assets/ganapati/kurudumale_1.jpg", title: "Someshwara–Kurudumale Gateway", caption: "Towering gopuram & dry-stone walls flanking Kurudumale courtyard.", tag: "Entrance", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:KAKV371_Kurudumale_-_Someshwara_temple_entrance.jpg" },
        { src: "assets/ganapati/kurudumale_3.jpg", title: "Yali Balustrade Mandapam", caption: "Masterwork Vijayanagara granite carving on the Mukhamandapa steps.", tag: "Sculpture", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:KAKV373_Kurudumale_-_Someshwara_temple_Yali_balustrade_Mukhamandapa.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Where Brahma, Vishnu & Shiva Met", duration: "2 min", script: "Among peaceful granite boulders east of Bengaluru stands Kurudumale, enshrining a majestic thirteen-and-a-half-foot monolithic Mahaganapati. Revered as the ridge where the Trimurti invoked Ganesha before battle, its towering stone halls showcase Vijayanagara carving at its zenith.", hi: { title: "त्रिमूर्ति-पूजित कुरुदुमले महागणपति", script: "बेंगलुरु से १०५ किमी पूर्व कुरुदुमले में विजयनगर शैली के विशाल पाषाण मंडप के भीतर १३.५ फुट ऊँचे महागणपति विराजमान हैं।" }, mr: { title: "कुरुदुमलेचे १३.५ फुटी महागणपती", script: "बेंगळुरूपासून पूर्व दिशेस असलेल्या कुरुदुमले येथे विजयनगर स्थापत्यशैलीतील भव्य मंडपात साडेतेरा फुटी महागणपतीची मूर्ती विराजमान आहे." } , audio: { en: "assets/audio/en/kurudumale_1.mp3", hi: "assets/audio/hi/kurudumale_1.mp3", mr: "assets/audio/mr/kurudumale_1.mp3" } }
      ]
    },
    {
      id: "madhur",
      order: 24,
      name: "Madhur Ananteshwara Vinayaka",
      subtitle: "Three-Tiered Copper Gajaprishtha Roof • Kerala",
      city: "Madhur (Kasaragod)",
      state: "Kerala",
      region: "South",
      lat: 12.5364,
      lon: 74.9977,
      labelOffset: [-14, 14],
      stotramLine: "Madhūra Mahāgaṇapataye",
      architectureStyle: "10th-Century Three-Tiered Gajaprishtha (Elephant-Back) Copper-Roofed Temple on Madhuvahini River",
      presidingDeityNote: "Growing dark-clay-like Ganesha sketched originally upon a Shiva sanctum wall beside serene Madhuvahini waters; famed for Moodappa Seva.",
      tagline: "Iconic three-tiered copper-roofed Kerala sanctuary on the Madhuvahini river famed for its giant appam Moodappa ritual.",
      historySummary: "Gracefully reflected across the palm-lined Madhuvahini River near Kasaragod in northern Kerala stands Madhur Srimad Anantheshwara Siddhivinayaka Temple. Built originally by 10th-century Kumbala Rajas in Kerala's rare apsidal Gajaprishtha ('elephant-back') architectural silhouette with soaring three-tiered copper roofs and carved wooden ceilings, Madhur uniquely began as a Shiva shrine where Ganapati became equally central.",
      legendStory: "Once a local tribal woman named Madaru discovered an emerging Shivalinga along the river; soon the temple priest's young son playful-devoutly sketched Ganapati upon the south wall—which miraculously grew outward into a living three-dimensional relief! During Tipu Sultan's 18th-century march, after drinking cool water from the temple well, Tipu famously turned back sparing the shrine—leaving only a historic sword nick on a wooden pillar.",
      historicalHighlights: [
        "Iconic three-tiered copper Gajaprishtha ('elephant-back') roof beside Madhuvahini river.",
        "Famous rare festival 'Moodappa Seva' covers the entire giant Ganesha idol in sweet rice-jaggery appam!",
        "Exquisite wooden ceiling carvings depicting Ramayana episodes.",
        "Only 8 km from Kasaragod; serene Tulu–Malayalam cultural bridge."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Malabar Devaswom Board",
      abhishekRituals: ["Free Darshan", "Udayasthamana Seva", "Appam & Panchakajjaya", "Moodappa Seva (Seasonal)"],
      abhishekBookingUrl: "https://kasargod.nic.in",
      abhishekNotice: "General entry is free; vazhipadu & appam receipts are issued strictly inside the Devaswom counter.",
      extraPortals: [
        { label: "Kasaragod District Official Portal", url: "https://kasargod.nic.in", description: "Official Kasaragod Administration guide for Madhur & Bekal", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Clean guest rooms beside Madhur temple tank plus Kasaragod & Mangaluru hotels (8–48 km).",
        properties: ["Madhur Temple Pilgrim Guest Rooms", "Kasaragod & Bekal Hotels"],
        bookingPortalUrl: "https://kasargod.nic.in",
        bookingLabel: "District Stay Info",
        approxTariff: "Free entry • ₹600 – ₹2,400 stays",
        checkInTips: "Observe traditional Kerala sanctum attire inside Nalambalam (men remove shirt; wrap dhoti/mundu cleanly)."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Daily Worship",
        streamUrl: "https://kasargod.nic.in",
        timingNote: "Open 5:30 AM – 1:00 PM & 5:00 PM – 8:00 PM",
        channelNote: "Midday Annadanam serves simple sattvic prasad meals."
      },
      travelGuide: {
        nearestAirport: "Mangaluru International Airport (IXE, 58 km)",
        nearestRailway: "Kasaragod (KGQ, 8 km)",
        roadAccess: "15 minutes northeast of Kasaragod town beside Madhuvahini bridge.",
        bestSeason: "October to March",
        darshanTimings: "5:30 AM – 1:00 PM & 5:00 PM – 8:00 PM",
        aartiSchedule: "6:00 AM Ushapuja • 12:30 PM Uchapuja • 7:15 PM Deeparadhana",
        dressCode: "Traditional Kerala dress inside inner courtyard (men remove upper shirts).",
        recommendedStayDays: "Half Day",
        nearbyPlaces: ["Bekal Fort & Sea Coast (20 km)", "Ananthapura Lake Vishnu Temple (12 km)", "Mangaluru (50 km)"],
        pilgrimTips: [
          "Inspect the curved timber Ramayana panels inside the Nalambalam and admire the three-tiered copper roof from across the temple tank.",
          "Try the temple's famous warm sweet Appam vazhipadu."
        ]
      },
      heroImage: "assets/ganapati/madhur_2.jpg",
      gallery: [
        { src: "assets/ganapati/madhur_2.jpg", title: "Madhur Three-Tiered Roof", caption: "Iconic tiered Kerala copper roofs of Madhur Ananteshwara Vinayaka, Kasaragod.", tag: "Gajaprishtha", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Madhur.jpg" },
        { src: "assets/ganapati/madhur_3.jpg", title: "Madhur Temple Pond", caption: "Tranquil laterite steps and sacred tank mirrored beneath palm fronds.", tag: "Temple Tank", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Madhur_Ananteshwara_Vinayaka_Temple_Pond.jpg" },
        { src: "assets/ganapati/madhur_1.jpg", title: "Carved Timber Panels", caption: "Exquisite traditional Kerala woodwork adorning Madhur's inner courtyard.", tag: "Woodwork", credit: "Wikimedia Commons Contributor", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Intricate_wood_carvings_at_Madhur_temple.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Three-Tiered Roof Above the Madhuvahini", duration: "2 min", script: "In northern Kerala's green river bend rises the elephant-backed three-tiered copper roof of Madhur Srimad Anantheshwara Vinayaka. Born from a child's charcoal sketch on a wall beside an ancient Shivalinga, the growing relief shines today through carved teakwood and Moodappa sweetness.", hi: { title: "मधुर अनंतेश्वर विनायक — केरल", script: "केरल के कासरगोड में मधुवाहिनी नदी के किनारे तीन मंजिला ताम्र-छत वाला मधुर विनायक मंदिर अपने 'मूडप्पा सेवा' उत्सव के लिए प्रसिद्ध है।" }, mr: { title: "मधूर श्री अनंतेश्वर विनायक", script: "केरळमधील कासरगोड येथील तीन मजली तांब्याचे छप्पर असलेले मधूर विनायक मंदिर प्राचीन काष्ठशिल्प व मूडप्पा उत्सवासाठी प्रसिद्ध आहे." } , audio: { en: "assets/audio/en/madhur_1.mp3", hi: "assets/audio/hi/madhur_1.mp3", mr: "assets/audio/mr/madhur_1.mp3" } }
      ]
    },
    {
      id: "ganesh_tok",
      order: 25,
      name: "Ganesh Tok, Gangtok",
      subtitle: "6,500-Foot Himalayan Ridge Overlooking Kanchenjunga",
      city: "Gangtok",
      state: "Sikkim",
      region: "Northeast",
      lat: 27.3455,
      lon: 88.6227,
      labelOffset: [-14, -10],
      stotramLine: "Śrī Gaṇeśa Ṭoka Himālaye",
      architectureStyle: "Highland Himalayan Sanctuary & Prayer-Flag Mountain Crest (c. 1952–53 CE)",
      presidingDeityNote: "Intimate jewel-box Himalayan Ganesha shrine built atop a 6,500-foot crest—room enough inside for one worshipper bowing in mountain silence.",
      tagline: "Highland Eastern Himalayan sanctuary 6,500 ft above Gangtok overlooking snow peaks of Kanchenjunga.",
      historySummary: "Perched atop a breezy pine-scented ridge 6 km above Gangtok town along the road toward Nathula, Ganesh Tok sits at 6,500 feet altitude in Sikkim. Built lovingly in 1952–53 by Shri Apa B. Pant (then India's Political Officer in Sikkim), its intimate sanctum holds just one or two devotees at a time—while a two-level circular glass viewing lounge reveals sweeping eastern Himalayan horizons and Mount Kanchenjunga at sunrise.",
      legendStory: "Fluttering Tibetan prayer flags mingle peacefully alongside brass temple bells as pilgrims from across Sikkim, Bengal, Nepal, and Assam pause on this sunny crest before venturing toward Hanuman Tok higher uphill or Changu Lake.",
      historicalHighlights: [
        "Set at 6,500 feet above sea level with clear sunrise views of Mount Kanchenjunga.",
        "Built in 1952–53 by renowned scholar-diplomat & author Apa B. Pant.",
        "Intimate inner sanctum blends Hindu temple bells with peaceful Himalayan prayer flags.",
        "Paired directly uphill with Hanuman Tok and Enchey Monastery."
      ],
      abhishekAvailability: "OFFICIAL_COUNTER",
      abhishekAvailabilityLabel: "Open Himalayan Shrine",
      abhishekRituals: ["Free Dawn Darshan", "Aarti & Incense", "Kanchenjunga Sunrise View"],
      abhishekBookingUrl: "https://sikkimtourism.gov.in",
      abhishekNotice: "Completely free public entry; reach before 7:30 AM for crystal-clear cloud-free views of Kanchenjunga.",
      extraPortals: [
        { label: "Sikkim Tourism Official Portal", url: "https://sikkimtourism.gov.in", description: "Official Sikkim Tourism ridge & heritage guide", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Gangtok city hotels, homestays & MG Marg lodges sit just 15–20 minutes downhill.",
        properties: ["MG Marg & Gangtok Lodges (6 km)", "Sikkim Tourism Guest Houses"],
        bookingPortalUrl: "https://sikkimtourism.gov.in",
        bookingLabel: "Sikkim Stays",
        approxTariff: "Free entry • ₹900+ city stays",
        checkInTips: "Pack a light fleece jacket year-round—crisp mountain winds blow even on sunny mornings at 6,500 feet."
      },
      liveDarshan: {
        status: "TIMED_AARTI",
        label: "Open Dawn to Dusk",
        streamUrl: "https://sikkimtourism.gov.in",
        timingNote: "Open ~6:00 AM – 7:00 PM daily",
        channelNote: "Clear dawn hours offer dramatic views of Kanchenjunga snowfields."
      },
      travelGuide: {
        nearestAirport: "Pakyong Airport (PYG, 32 km) / Bagdogra (IXB, 126 km)",
        nearestRailway: "New Jalpaiguri (NJP, 122 km)",
        roadAccess: "20 minutes uphill from Gangtok MG Marg toward Tashi Viewpoint / Hanuman Tok.",
        bestSeason: "October to May (clearest Kanchenjunga peaks October–December & March–April)",
        darshanTimings: "6:00 AM – 7:00 PM daily",
        aartiSchedule: "6:30 AM & 6:00 PM",
        dressCode: "Warm modest layers & comfortable walking shoes.",
        recommendedStayDays: "Half Day (Gangtok Ridge Circuit)",
        nearbyPlaces: ["Hanuman Tok (3 km uphill)", "Enchey Monastery (4 km)", "Tashi Viewpoint"],
        pilgrimTips: [
          "Reach right at sunrise (5:45–6:45 AM in clear months) before valley clouds rise over Kanchenjunga.",
          "Sip hot Sikkim mountain tea on the lower glass balcony after bowing inside."
        ]
      },
      heroImage: "assets/ganapati/ganesh_tok_1.jpg",
      gallery: [
        { src: "assets/ganapati/ganesh_tok_1.jpg", title: "Ganesh Tok Mountain Steps", caption: "Colorful stone stairway draped in Himalayan prayer flags above Gangtok.", tag: "6,500 ft Crest", credit: "Wikimedia Commons Contributor", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Entrance_to_%27Ganesh_Tok%27..JPG" },
        { src: "assets/ganapati/ganesh_tok_2.jpg", title: "Gangtok Valley Panorama", caption: "Pine ridges & terraced mountain town below Ganesh Tok viewpoint.", tag: "Himalayas", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesh_Tok_area_in_Sikkim_01.jpg" },
        { src: "assets/ganapati/ganesh_tok_3.jpg", title: "Sacred Ridge Precinct", caption: "Breezy mountain terrace welcoming sunrise pilgrims across Sikkim.", tag: "Sikkim", credit: "Wikimedia Commons Contributor", license: "CC BY 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesh_Tok_area_in_Sikkim_02.jpg" }
      ],
      audioChapters: [
        { number: 1, title: "Himalayan Ridge Above the Clouds", duration: "2 min", script: "High atop a 6,500-foot ridge overlooking Gangtok stands intimate Ganesh Tok, where temple bells ring amidst fluttering mountain prayer flags. At dawn, the glass terrace frames glowing snow peaks of Kanchenjunga—uniting Himalayan serenity with heartfelt Ganesha devotion.", hi: { title: "सिक्किम की हिमालयी चोटी पर गणेश टोक", script: "गंगटोक से ऊपर ६,५०० फुट की ऊँचाई पर स्थित गणेश टोक से कंचनजंगा की बर्फीली चोटियों और शांत हिमालयी वादियों के दर्शन होते हैं।" }, mr: { title: "सिक्कीमच्या हिमालयात श्री गणेश टोक", script: "गंगटोकजवळ ६,५०० फूट उंचीवर वसलेल्या गणेश टोक येथून पहाटे कांचनजंगा शिखराचे व निसर्गसौंदर्याचे विलोभनीय दर्शन घडते." } , audio: { en: "assets/audio/en/ganesh_tok_1.mp3", hi: "assets/audio/hi/ganesh_tok_1.mp3", mr: "assets/audio/mr/ganesh_tok_1.mp3" } }
      ]
    }
  ],

  ashtavinayakGuide: {
    sanskritTitle: "अष्टविनायक यात्रा • महाराष्ट्र पारंपरिक परिक्रमा",
    subtitle: "The Sacred Eightfold Ganesha Pilgrimage of Maharashtra",
    intro:
      "The Ashtavinayak Yatra honors eight Swayambhu (self-manifested) Ganesha sanctuaries revered in the Mudgala and Ganesha Puranas across Pune, Raigad, and Ahilyanagar districts of Maharashtra. Classical tradition teaches that the complete Yatra begins at Mayureshwar in Morgaon, visits the remaining seven shrines in a clockwise–coastal loop, and returns briefly to Morgaon at the close—covering roughly 650 km over 2 to 3 serene days.",
    puranaQuote: {
      sanskrit: "स्वस्ति श्री गणनायकं गजमुखं मोरेश्वरं सिद्धदम् ।\nबल्लालं मुरुडं तथैव मढकं चिन्तामणिं थेउरम् ॥\nलेण्याद्रिं गिरिजात्मकं सुवरदं ओझरं विघ्नेश्वरम् ।\nरांजणगावि महागणेश सहितं अष्टौ विनायकान् नमः ॥",
      transliteration: "Svasti Śrī Gaṇanāyakaṁ Gajamukhaṁ Moreśvaraṁ Siddhadam | Ballālaṁ Maruḍaṁ tathaiva Maḍhakaṁ Cintāmaṇiṁ Theūram ||",
      meaning: "Salutations to the auspicious eightfold Vinayakas of Maharashtra — Moreshwar of Morgaon, Siddhivinayak, Ballaleshwar, Varadavinayak of Mahad, Chintamani of Theur, Girijatmaj of Lenyadri, Vighnahar of Ozar, and Mahaganapati of Ranjangaon.",
      source: "Traditional Marathi & Purāṇic Aṣṭavināyaka Dhyāna Tradition (Mudgala Purāṇa)"
    },
    quickFacts: [
      { label: "Total Distance", value: "~650 km Loop (Pune / Mumbai)" },
      { label: "Ideal Duration", value: "3 Relaxed Days (or 2 Full Days)" },
      { label: "Districts Covered", value: "Pune (5) • Raigad (2) • Ahilyanagar (1)" },
      { label: "Sole Right-Trunk", value: "Siddhatek (#2 Dakṣiṇābhimukhī)" },
      { label: "Sole Rock-Cave", value: "Lenyadri (#6 — 283 Steps, Closes 6:30 PM)" },
      { label: "Start & Finish", value: "Mayureshwar, Morgaon (#1)" }
    ],
    routePlans: [
      {
        title: "2-Day Weekend Express from Pune",
        badge: "Popular Weekend Plan",
        summary: "~540 km • Start Dawn Saturday • Return Sunday Night",
        days: [
          "Day 1: Pune → Morgaon (#1) → Siddhatek (#2, Bhima bridge) → Theur (#5) → Ranjangaon (#8) → Night halt at clean Ozar (#7) Bhaktaniwas.",
          "Day 2: Dawn Ozar (#7) → Morning Lenyadri (#6 — beat midday heat on 283 steps!) → Mumbai Expressway to Mahad (#4) → Pali (#3) → Evening return Pune / Morgaon closure."
        ]
      },
      {
        title: "3-Day Unhurried Shastric Sequence (Pune or Mumbai)",
        badge: "Recommended Peaceful Pace",
        summary: "~650 km • Zero Rush • Allows Daily Aarti & Annakshetra",
        days: [
          "Day 1 (Eastern Deccan): Start early at Morgaon (#1) → Siddhatek (#2) → Chintamani Theur (#5) → Night stay in Pune or Theur.",
          "Day 2 (Sahyadri Konkan): Drive Mumbai–Pune Expressway to Varadavinayak Mahad (#4) → Ballaleshwar Pali (#3) → Evening drive north toward Chakan/Ozar halt.",
          "Day 3 (Junnar Hills & Loop Close): Dawn 283 steps at Lenyadri (#6) → Ozar Vighnahar (#7) → Ranjangaon Mahaganapati (#8) → Final grateful bow back at Morgaon (#1)."
        ]
      }
    ],
    pilgrimNotes: [
      "Lenyadri (#6) lies inside an ASI mountain cave zone without strong night floodlights and closes near 6:30 PM—always schedule Lenyadri in morning or early afternoon daylight.",
      "For Varadavinayak (#4), double-check GPS says 'Mahad near Khopoli (Khalapur taluka)'—never drive far south to Mahad town on Konkan NH-66 by mistake.",
      "At Ballaleshwar Pali (#3), local devotees traditionally bow first at the smaller Dhundi Vinayak shrine tucked right behind the main temple.",
      "Every single Ashtavinayak shrine offers completely free darshan; carry small denomination notes for official Trust prasad counters and Bhaktaniwas."
    ]
  },

  pujaGuide: {
    sanskritHeading: "श्रीगणपत्यथर्वशीर्षम् • मुद्गलपुराणम् • पञ्चोपचार पूजा",
    invocationQuote: {
      sanskrit: "त्वमेव केवलं कर्तासि । त्वमेव केवलं धर्तासि ।\nत्वमेव केवलं हर्तासि । त्वमेव सर्वं खल्विदं ब्रह्मासि ॥",
      transliteration: "Tvameva kevalaṁ kartāsi | Tvameva kevalaṁ dhartāsi | Tvameva kevalaṁ hartāsi | Tvameva sarvaṁ khalvidaṁ Brahmāsi ||",
      meaning: "Thou alone art the Creator, Thou alone art the Sustainer, Thou alone art the Dissolver; verily all this universe art Thou—the Supreme Brahman itself.",
      source: "Śrī Gaṇapati Atharvaśīrṣam (Atharvaveda Upaniṣad, Mantra 6)"
    },
    traditionNote:
      "Honored across Vedic, Purāṇic, Āgamic, and Gāṇapatya traditions as Prathama-Pūjya (Worshipped First before every ritual, study, or journey), Śrī Gaṇeśa is revered through the Ganapati Atharvashirsha, Sankashti Chaturthi fasts, and Panchopachara offerings of Durva grass, vermilion sindoor, red hibiscus, and steamed modaks across all 25 shrines.",
    rituals: [
      {
        id: "atharvashirsha",
        name: "Ganapati Atharvashirsha Sahasravartan",
        sanskrit: "गणपत्यथर्वशीर्ष सहस्रावर्तनम्",
        badge: "Atharvaveda Upaniṣad",
        duration: "1 – 3 hours",
        highlights: [
          "Collective or individual chanting of the 10-verse Vedic Ganapati Upanishad.",
          "Chanted 21 times daily in homes or 1,000 times (Sahasravartan) on Chaturthi.",
          "Cultivates mental stillness, clarity of intellect (Buddhi), and obstacle removal."
        ],
        reference: "Śrī Gaṇapati Atharvaśīrṣam — Atharvaveda"
      },
      {
        id: "abhishek",
        name: "Panchamrit & Durva Abhishek",
        sanskrit: "पञ्चामृत-दूर्वाभिषेकः",
        badge: "Cooling Sacred Bath",
        duration: "30 – 60 mins",
        highlights: [
          "Ceremonial bathing of Ganesha with milk, curd, ghee, honey, sugar, and pure water.",
          "Paired with 21 blades of green Durva grass symbolizing rejuvenation.",
          "Offered every Sankashti and Angarki (Tuesday) Chaturthi across India."
        ],
        reference: "Mudgala Purāṇa & Gaṇeśa Purāṇa (Upāsanā Khaṇḍa)"
      },
      {
        id: "sankashti",
        name: "Sankashti & Angarki Chaturthi Vrat",
        sanskrit: "सङ्कष्टी / अङ्गारकी चतुर्थी व्रतम्",
        badge: "Monthly Moonrise Vow",
        duration: "Sunrise – Moonrise",
        highlights: [
          "Observed on the 4th lunar day (Chaturthi) after full moon; called 'Angarki' when falling on Tuesday.",
          "Devotees fast gently, chant Sankatanashana Ganapati Stotram, and break fast only after Moonrise darshan.",
          "Unites millions across Maharashtra, Mumbai, Pune, and Karnataka shrines."
        ],
        reference: "Nārada Purāṇa — Saṅkaṭanāśana Gaṇeśa Stotram"
      },
      {
        id: "ganahomam",
        name: "Ashtadravya Maha Ganapati Homam",
        sanskrit: "अष्टद्रव्य महागणपति होमम्",
        badge: "Dawn Agni Havan",
        duration: "1.5 – 2.5 hours",
        highlights: [
          "Eight auspicious substances—modak, puffed rice, sugarcane, coconut, banana, sesame, honey, and ghee—offered in sacred fire.",
          "Prominent dawn ritual across Kerala (Madhur), Tamil Nadu (Pillayarpatti), and coastal Karnataka (Idagunji).",
          "Invokes blessing at the start of homes, journeys, or scholarly ventures."
        ],
        reference: "Śāradā Tilaka Tantra & Śaiva–Gāṇapatya Āgama"
      }
    ],
    references: [
      {
        category: "Veda • Śruti Heart",
        textName: "Ganapati Suktam & Atharvashirsham",
        citation: "Ṛgveda 2.23.1 • Atharvaveda Upaniṣad",
        detail: "The foundational 'Gaṇānāṁ tvā Gaṇapatiṁ havāmahe' hymn invoking Brahmanaspati–Ganapati as Lord of Wisdom."
      },
      {
        category: "Upapurāṇa (Eight Avatars)",
        textName: "Mudgala Purāṇa",
        citation: "8 Khaṇḍas (Vakratuṇḍa to Dhūmravarṇa)",
        detail: "Expounds the Eight Incarnations of Ganesha overcoming subtle inner flaws (pride, anger, greed, delusion)."
      },
      {
        category: "Mahā & Upapurāṇa",
        textName: "Gaṇeśa Purāṇa",
        citation: "Upāsanā & Krīḍā Khaṇḍa",
        detail: "Contains the beloved Gaṇeśa Gītā, Vināyaka Sahasranāma, and legends of Mayureshwar & Chintamani."
      },
      {
        category: "Stotram",
        textName: "Saṅkaṭanāśana Gaṇeśa Stotram",
        citation: "Nārada Purāṇa",
        detail: "Twelve luminous names of Ganesha chanted by devotees daily for fearlessness, focus, and peaceful travel."
      }
    ],
    offerings: [
      { name: "21-Blade Durva Grass", sanskrit: "एकविंशति दूर्वाङ्कुराः", symbol: "Renewal & Cooling", benefit: "21 tender three-tipped blades cool Ganesha's radiant fiery energy (story of sage Analasura)." },
      { name: "Ukadiche Modak (21)", sanskrit: "मोदकम् (२१ संख्या)", symbol: "Sweet Bliss (Moda)", benefit: "Steamed coconut-jaggery modaks symbolize the hidden sweetness of Self-knowledge inside plain devotion." },
      { name: "Red Hibiscus & Sindoor", sanskrit: "रक्तजपा सिन्दूरं च", symbol: "Vitality & Auspiciousness", benefit: "Vibrant hibiscus garlands and orange sindoor honor Ganesha's life-protecting energy." },
      { name: "Shami Leaves & Coconut", sanskrit: "शमीपत्रं नारिकेलं च", symbol: "Courage & Ego Surrender", benefit: "Breaking a fresh coconut outside thresholds represents dissolving hard outer pride before entering sanctum." }
    ],
    templeFees: [
      { id: "morgaon", name: "Mayureshwar, Morgaon", cityState: "Pune, Maharashtra", trustName: "Chinchwad Devasthan Trust", bookingMode: "On-Site Trust Counter", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Abhishek", majorSeva: "Atharvashirsha Sahasravartan ~₹2,500", notes: "Official receipts issued solely inside the courtyard office.", officialUrl: "https://chinchwaddevasthan.org", officialLabel: "chinchwaddevasthan.org" },
      { id: "siddhatek", name: "Siddhivinayak, Siddhatek", cityState: "Ahilyanagar, Maharashtra", trustName: "Chinchwad Devasthan Trust", bookingMode: "On-Site Trust Counter", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Abhishek", majorSeva: "Satyanarayana / Homa (counter)", notes: "Sole right-trunk Ashtavinayak; serene Bhima hillock parikrama.", officialUrl: "https://chinchwaddevasthan.org", officialLabel: "chinchwaddevasthan.org" },
      { id: "pali", name: "Ballaleshwar, Pali", cityState: "Raigad, Maharashtra", trustName: "Ballaleshwar Sansthan", bookingMode: "On-Site & Trust Info", modeKey: "onsite", darshanEntry: "₹0 Free Entry", specialPuja: "₹101 – ₹501 Abhishek / Prasad", majorSeva: "Bhaktaniwas & Havan Sevas", notes: "Bow first at smaller Dhundi Vinayak shrine behind sanctum.", officialUrl: "https://ballaleshwar.com", officialLabel: "ballaleshwar.com" },
      { id: "mahad", name: "Varadavinayak, Mahad", cityState: "Khalapur, Raigad, MH", trustName: "Varadavinayak Trust", bookingMode: "On-Site (Free)", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Abhishek / Oil", majorSeva: "Festival Abhishek Sevas", notes: "Continuous Nandadeep lamp burning inside since 1892.", officialUrl: "https://raigad.gov.in", officialLabel: "raigad.gov.in" },
      { id: "theur", name: "Chintamani, Theur", cityState: "Pune, Maharashtra", trustName: "Chinchwad Devasthan Trust", bookingMode: "On-Site Trust Counter", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Abhishek", majorSeva: "Atharvashirsha Recitation", notes: "Serene Peshwa wooden mandap 25 km east of Pune.", officialUrl: "https://chinchwaddevasthan.org", officialLabel: "chinchwaddevasthan.org" },
      { id: "lenyadri", name: "Girijatmaj, Lenyadri", cityState: "Junnar, Pune, MH", trustName: "Lenyadri Trust & ASI", bookingMode: "On-Site (ASI Cave)", modeKey: "onsite", darshanEntry: "₹0 Temple Free (nominal ₹25 ASI heritage pass)", specialPuja: "₹101 – ₹501 Abhishek", majorSeva: "Doli carrier (optional for elders at base)", notes: "283 stone steps; closes at dusk (~6:30 PM).", officialUrl: "https://lenyadri.org.in", officialLabel: "lenyadri.org.in" },
      { id: "ozar", name: "Vighnahar, Ozar", cityState: "Junnar, Pune, MH", trustName: "Shri Vighnahar Trust", bookingMode: "Online & Counter Info", modeKey: "online", darshanEntry: "₹0 Free Entry • Free Annakshetra Meals", specialPuja: "₹151 – ₹501 Abhishek", majorSeva: "Bhaktaniwas rooms ~₹500 – ₹1,600", notes: "Spotless Sansthan night halt & dining hall.", officialUrl: "https://vighnaharozar.org", officialLabel: "vighnaharozar.org" },
      { id: "ranjangaon", name: "Mahaganapati, Ranjangaon", cityState: "Pune, Maharashtra", trustName: "Ranjangaon Sansthan", bookingMode: "Official Portal & Counter", modeKey: "online", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹151 – ₹501 Abhishek", majorSeva: "Maghi / Bhadrapada Special Sevas", notes: "Live darshan & updates on mahaganapatiranjangaon.in.", officialUrl: "https://mahaganapatiranjangaon.in", officialLabel: "mahaganapatiranjangaon.in" },
      { id: "siddhivinayak_mumbai", name: "Siddhivinayak, Mumbai", cityState: "Prabhadevi, Mumbai", trustName: "Shree Siddhivinayak Trust", bookingMode: "Official App / Free Queue", modeKey: "online", darshanEntry: "₹0 Free General & Mukh Queue (QR App optional)", specialPuja: "₹251 – ₹1,101 Abhishek / Puja", majorSeva: "Panchamrit / Sankashti Sevas", notes: "24×7 official stream & authentic QR passes solely on siddhivinayak.org.", officialUrl: "https://www.siddhivinayak.org", officialLabel: "siddhivinayak.org" },
      { id: "dagdusheth", name: "Dagdusheth Halwai", cityState: "Pune, Maharashtra", trustName: "Dagdusheth Halwai Trust", bookingMode: "Official Online & Walk-In", modeKey: "online", darshanEntry: "₹0 Free Street & Inner Queue", specialPuja: "₹251 – ₹1,100 Online/Counter Abhishek", majorSeva: "Atharvashirsha / Modak Seva", notes: "Live webcam & transparent charity work at dagdushethganpati.com.", officialUrl: "https://www.dagdushethganpati.com", officialLabel: "dagdushethganpati.com" },
      { id: "ganpatipule", name: "Swayambhu Ganpatipule", cityState: "Ratnagiri, Maharashtra", trustName: "Sansthan Ganpatipule", bookingMode: "Trust Portal & Counter", modeKey: "online", darshanEntry: "₹0 Free Entry • Free Bhojanalaya Prasad", specialPuja: "₹151 – ₹501 Abhishek", majorSeva: "Bhaktaniwas stays ₹600+", notes: "Walk the 1 km coastal hill Pradakshina path.", officialUrl: "https://ganpatipule.co.in", officialLabel: "ganpatipule.co.in" },
      { id: "titwala", name: "Mahaganapati, Titwala", cityState: "Thane, Maharashtra", trustName: "Titwala Sansthan", bookingMode: "On-Site (Free)", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Vivaha / Sankalp Puja", majorSeva: "Tuesday / Sankashti Seva", notes: "1 hour from Mumbai via Central Railway local.", officialUrl: "https://thane.nic.in", officialLabel: "thane.nic.in" },
      { id: "chintaman_ujjain", name: "Chintaman Ganesh", cityState: "Ujjain, Madhya Pradesh", trustName: "Ujjain Mandir Samiti", bookingMode: "On-Site (Free)", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Chintaman Abhishek", majorSeva: "Wednesday Shringar Seva", notes: "7 km across Shipra from Mahakaleshwar.", officialUrl: "https://ujjain.nic.in", officialLabel: "ujjain.nic.in" },
      { id: "khajrana", name: "Khajrana Ganesh", cityState: "Indore, Madhya Pradesh", trustName: "Khajrana Prabandh Samiti", bookingMode: "Official Portal & Counter", modeKey: "online", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Shringar / Prasad", majorSeva: "Modak / Til Chaturthi Seva", notes: "Official webcast & prasadalaya info on khajranaganesh.in.", officialUrl: "https://khajranaganesh.in", officialLabel: "khajranaganesh.in" },
      { id: "ranthambore", name: "Trinetra Ganesh", cityState: "Sawai Madhopur, Rajasthan", trustName: "Ranthambore Fort Samiti", bookingMode: "On-Site (Free Fort Entry)", modeKey: "onsite", darshanEntry: "₹0 Temple Free", specialPuja: "₹101 – ₹501 Archana / Lagan Patrika", majorSeva: "5 Daily Aarti Sponsorships", notes: "Inside UNESCO fort; watch wildlife road dawn–dusk timings.", officialUrl: "https://sawaimadhopur.rajasthan.gov.in", officialLabel: "sawaimadhopur.rajasthan.gov.in" },
      { id: "moti_dungri", name: "Moti Dungri Ganesh", cityState: "Jaipur, Rajasthan", trustName: "Moti Dungri Trust", bookingMode: "Official Portal & Counter", modeKey: "online", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹101 – ₹501 Wednesday / Vehicle Puja", majorSeva: "Pushya Nakshatra Abhishek", notes: "Observe afternoon closure 1:30–4:30 PM.", officialUrl: "https://motidungri.com", officialLabel: "motidungri.com" },
      { id: "kanipakam", name: "Varasiddhi Vinayaka", cityState: "Kanipakam, Andhra Pradesh", trustName: "AP Endowments Dept", bookingMode: "AP Govt e-Seva & Counter", modeKey: "online", darshanEntry: "₹0 Free Sarva Darshan • ₹100 Special Queue", specialPuja: "₹150 – ₹500 Abhishekam", majorSeva: "Sankashta Hara Chaturthi Seva", notes: "68 km from Tirupati; Swayambhu rests inside sacred water well.", officialUrl: "https://aptemples.ap.gov.in", officialLabel: "aptemples.ap.gov.in" },
      { id: "pillayarpatti", name: "Karpaga Vinayagar", cityState: "Pillayarpatti, Tamil Nadu", trustName: "Nagarathar Hereditary Trust", bookingMode: "On-Site Counter", modeKey: "onsite", darshanEntry: "₹0 Free Cave Entry • ₹50 Quick Line", specialPuja: "₹50 – ₹300 Archana / Abhishekam", majorSeva: "Golden Chariot Seva (festive)", notes: "1,500-year-old two-armed granite cave icon.", officialUrl: "https://hrce.tn.gov.in", officialLabel: "hrce.tn.gov.in" },
      { id: "ucchi_pillayar", name: "Ucchi Pillayar Rockfort", cityState: "Tiruchirappalli, TN", trustName: "TN HRCE Trichy", bookingMode: "On-Site Base Counter", modeKey: "onsite", darshanEntry: "₹0 – ₹20 nominal heritage step entry", specialPuja: "₹50 – ₹250 Archana", majorSeva: "Pournami Abhishekam", notes: "Climb 417 covered stone stairs early morning or sunset.", officialUrl: "https://hrce.tn.gov.in", officialLabel: "hrce.tn.gov.in" },
      { id: "manakula", name: "Manakula Vinayagar", cityState: "Puducherry", trustName: "Puducherry HRCE", bookingMode: "On-Site Govt Counter", modeKey: "onsite", darshanEntry: "₹0 Free Entry", specialPuja: "₹50 – ₹300 Archana / Vehicle Puja", majorSeva: "Golden Chariot Pulling ~₹1,500", notes: "Look up inside hall for 16 painted Shodasha Ganapati forms.", officialUrl: "https://manakulavinayagar.py.gov.in", officialLabel: "manakulavinayagar.py.gov.in" },
      { id: "idagunji", name: "Idagunji Maha Ganapati", cityState: "Honnavar, Karnataka", trustName: "Idagunji Temple Trust", bookingMode: "On-Site (Free + Meals)", modeKey: "onsite", darshanEntry: "₹0 Free Entry + Free Annaprasadam", specialPuja: "₹100 – ₹500 Panchakajjaya / Ranga", majorSeva: "Gana Homa (trust receipt)", notes: "1,500-year standing two-armed Balaganapati.", officialUrl: "https://idagunjitemple.org", officialLabel: "idagunjitemple.org" },
      { id: "dodda_ganapathi", name: "Dodda Ganapathi", cityState: "Bengaluru, Karnataka", trustName: "Karnataka Muzrai Dept", bookingMode: "On-Site Counter", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹50 – ₹300 Archana / Panchamrit", majorSeva: "Benne (Butter) Alankara Seva", notes: "18-ft Kempegowda monolith beside Big Bull Temple.", officialUrl: "https://itms.kar.nic.in", officialLabel: "itms.kar.nic.in" },
      { id: "kurudumale", name: "Kurudumale Maha Ganapati", cityState: "Kolar, Karnataka", trustName: "Karnataka Muzrai Dept", bookingMode: "On-Site (Free)", modeKey: "onsite", darshanEntry: "₹0 Completely Free Entry", specialPuja: "₹100 – ₹500 Archana / Abhisheka", majorSeva: "Gana Homam Seva", notes: "13.5-ft monolith en route Bengaluru–Tirupati.", officialUrl: "https://itms.kar.nic.in", officialLabel: "itms.kar.nic.in" },
      { id: "madhur", name: "Madhur Vinayaka", cityState: "Kasaragod, Kerala", trustName: "Malabar Devaswom Board", bookingMode: "On-Site Counter", modeKey: "onsite", darshanEntry: "₹0 Free Entry + Noon Prasad Meal", specialPuja: "₹50 – ₹500 Appam / Udayasthamana", majorSeva: "Moodappa Seva (special festival)", notes: "Traditional Kerala attire rules inside Nalambalam.", officialUrl: "https://kasargod.nic.in", officialLabel: "kasargod.nic.in" },
      { id: "ganesh_tok", name: "Ganesh Tok, Gangtok", cityState: "Gangtok, Sikkim", trustName: "Open Highland Shrine", bookingMode: "Completely Free Entry", modeKey: "onsite", darshanEntry: "₹0 Free Public Entry", specialPuja: "Personal incense & prayer offerings", majorSeva: "Dawn Kanchenjunga Viewing Balcony", notes: "Reach before 7:30 AM for clear Himalayan snow views.", officialUrl: "https://sikkimtourism.gov.in", officialLabel: "sikkimtourism.gov.in" }
    ]
  }
};
