/* Verified catalog of 12 iconic Maha Vishnu, Rama & Krishna shrines across India */
window.MAHAVISHNU_DATA = {
  stotramInvocation:
    "मूकं करोति वाचालं पङ्गुं लङ्घयते गिरिम् ।\nयत्कृपा तमहं वन्दे परमानन्द माधवम् ॥",

  presets: [
    {
      id: "brij_avadh",
      title: "Avadh & Braj Bhakti Trail",
      subtitle: "Ayodhya • Mathura & Vrindavan",
      durationLabel: "5 Days • ~560 km",
      templeIds: ["ayodhya", "vrindavan"],
      bestFor: "Heartland pilgrimage uniting Shri Ram Janmabhoomi and Krishna's Braj"
    },
    {
      id: "west_krishna",
      title: "Dwarka – Nathdwara – Pandharpur",
      subtitle: "Dwarkadhish • Shrinathji • Vitthal Rukmini",
      durationLabel: "7 Days • ~1,750 km",
      templeIds: ["dwarkadhish", "nathdwara", "pandharpur"],
      bestFor: "Western bhakti trail across Gujarat, Mewar & Maharashtra"
    },
    {
      id: "char_dham_vaishnava",
      title: "Vaishnava Four-Directions Loop",
      subtitle: "Badrinath → Puri → Srirangam → Dwarkadhish",
      durationLabel: "16 Days • Pan-India",
      templeIds: ["badrinath", "jagannath", "srirangam", "dwarkadhish"],
      bestFor: "Revered traditional Char Dham & Kaveri–Arabian Sea sacred compass"
    },
    {
      id: "south_divya",
      title: "South Divya & Krishna Circuit",
      subtitle: "Tirupati → Srirangam → Padmanabhaswamy → Guruvayur → Udupi",
      durationLabel: "10 Days • ~1,650 km",
      templeIds: ["tirupati", "srirangam", "padmanabhaswamy", "guruvayur", "udupi"],
      bestFor: "Grand Dravidian & Coastal Kerala–Karnataka temple journey"
    },
    {
      id: "full_mahavishnu",
      title: "All 12 Mahavishnu Shrines",
      subtitle: "Complete pan-India pilgrimage circuit across 9 states",
      durationLabel: "28–32 Days • Grand Yatra",
      templeIds: [
        "tirupati", "srirangam", "padmanabhaswamy", "guruvayur",
        "udupi", "pandharpur", "dwarkadhish", "nathdwara",
        "vrindavan", "ayodhya", "badrinath", "jagannath"
      ],
      bestFor: "Lifetime pan-India Maha Vishnu, Rama & Krishna pilgrimage"
    }
  ],

  temples: [
    {
      id: "tirupati",
      order: 1,
      name: "Tirupati Balaji",
      subtitle: "Sri Venkateswara Swamy • Tirumala Hills",
      city: "Tirumala",
      state: "Andhra Pradesh",
      region: "South",
      lat: 13.6833,
      lon: 79.3472,
      labelOffset: [11, 4],
      stotramLine: "Śrī Śrīnivāsāya Namaḥ",
      architectureStyle: "Dravidian & Vijayanagara (Ananda Nilayam)",
      presidingDeityNote: "Self-manifested (Swayambhu) Lord Venkateswara of the Seven Hills (Saptagiri), Kaliyuga Pratyaksha Daivam.",
      tagline: "The golden-vimana sanctuary atop the Seven Hills welcoming millions of pilgrims.",
      historySummary: "Nestled in the Seshachalam hills of Andhra Pradesh at 853 meters elevation, Tirumala is among the most visited sacred places in the world. Mentioned in Sangam literature, the Alvars' Divya Prabandham, and the Varaha & Bhavishyottara Puranas, the temple received major patronage from the Pallavas, Cholas, Pandyas, and Vijayanagara Emperor Sri Krishnadevaraya, who adorned the Ananda Nilayam vimana in gold.",
      legendStory: "As narrated in the Venkatachala Mahatmya, when Sage Bhrigu tested the Trimurti, Goddess Lakshmi departed for Kolhapur in gentle displeasure. Lord Vishnu descended to Earth to seek Her, residing inside an anthill atop Venkatachala Hills where a cow nourished Him. Later wedded to Princess Padmavati in a celestial ceremony financed with a loan from Kubera, Lord Srinivasa vowed to remain on the Seven Hills to uplift devotees throughout Kaliyuga.",
      historicalHighlights: [
        "106th of the 108 Sri Vaishnava Divya Desams celebrated by the Alvars.",
        "The golden Ananda Nilayam tower crowns the main sanctum.",
        "Vijayanagara inscriptions inside record centuries of royal grants and music by Tallapaka Annamacharya.",
        "Famous Tirupati Laddu prasadam carries protected Geographical Indication heritage."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "TTD Official Portal Only",
      abhishekRituals: [
        "Suprabhatam Seva (e-Dip lottery)",
        "Kalyanotsavam & Unjal Seva",
        "Sahasra Deepalankara Seva",
        "Special Entry Darshan (SED ₹300)"
      ],
      abhishekBookingUrl: "https://ttdevasthanams.ap.gov.in",
      abhishekNotice: "TTD releases darshan and accommodation quotas strictly online 3 months ahead on ttdevasthanams.ap.gov.in. Beware of touts and fake portals.",
      extraPortals: [
        { label: "TTD Official Seva & Darshan", url: "https://ttdevasthanams.ap.gov.in", description: "Official booking portal for SED, Arjita Sevas & rooms", isOfficialTrust: true },
        { label: "Tirumala Tirupati Devasthanams", url: "https://www.tirumala.org", description: "Official news, daily timings & TTD information", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Vast TTD pilgrim guest houses, cottages, and free PAC dormitory complexes on Tirumala Hill and in Tirupati town.",
        properties: [
          "Sannidhanam, Narayanagiri & Saptagiri Rest Houses (Tirumala)",
          "Nandakam, Panchajanyam & Kaundinya Guest Houses",
          "Vishnu Nivasam & Srinivasam Complexes (Tirupati Railway/Bus Hub)"
        ],
        bookingPortalUrl: "https://ttdevasthanams.ap.gov.in",
        bookingLabel: "Book TTD Accommodation",
        approxTariff: "Free (PAC halls) • ₹100 – ₹1,500 / night (TTD cottages)",
        checkInTips: "Aadhaar/passport required at Tirumala allotment counters; reach Tirumala via Alipiri or Srivari Mettu footpath or APSRTC buses."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Live SVBC",
        streamUrl: "https://www.tirumala.org",
        timingNote: "Daily devotional broadcasts, Kalyanotsavam & Vahanam live telecasts via SVBC",
        channelNote: "Official Sri Venkateswara Bhakti Channel (SVBC) operated by TTD."
      },
      travelGuide: {
        nearestAirport: "Tirupati Airport, Renigunta (40 km to Tirumala)",
        nearestRailway: "Tirupati Main (TPTY, 22 km to hill)",
        roadAccess: "Dedicated APSRTC ghat buses ascend from Tirupati every few minutes along two one-way hill roads.",
        bestSeason: "September to February (pleasant hill weather; Brahmotsavam draws massive crowds)",
        darshanTimings: "2:30 AM – 1:30 AM (nearly continuous except brief seva cleansings)",
        aartiSchedule: "3:00 AM (Suprabhatam) • Thomala & Archana • 7:00 PM (Sahasra Deepalankara) • 1:00 AM (Ekanta Seva)",
        dressCode: "Mandatory traditional attire (dhoti/kurta or pyjama; saree/salwar/churidhar with dupatta) for Arjita Sevas & SED.",
        recommendedStayDays: "2 Days",
        nearbyPlaces: ["Sri Padmavathi Ammavari Temple, Tiruchanoor", "Akasha Ganga", "Silathoranam Rock Arch", "Sri Kapileswara Swamy"],
        pilgrimTips: [
          "Free Sarva Darshan tokens (SSD) are issued at designated Tirupati town counters — carry original Aadhaar.",
          "Leave phones and cameras at free luggage counters before entering Vaikuntam Queue Complex.",
          "Walk the ancient stone Alipiri steps (3,550 steps) early morning for cooler shade."
        ]
      },
      heroImage: "assets/vishnu/tirupati_2.jpg",
      gallery: [
        { src: "assets/vishnu/tirupati_2.jpg", title: "Tirumala Temple Entrance", caption: "Pillared courtyard and white gopuram of Sri Venkateswara Swamy Temple, Tirumala.", "tag": "Sanctuary", credit: "Nikhilb239", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tirumala_Venkateswara_temple_entrance_09062015.JPG" },
        { src: "assets/vishnu/tirupati_1.jpg", title: "Seven Hills Panorama", caption: "Overview of the Tirumala temple towers nestled against the green Seshachalam hills.", tag: "Hills", credit: "Adityamadhav83", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_View_of_Tirumala_Venkateswara_Temple.JPG" },
        { src: "assets/vishnu/tirupati_3.jpg", title: "Swami Pushkarini", caption: "Sacred temple tank adjacent to Sri Varahaswamy and Tirumala main complex.", tag: "Pushkarini", credit: "Kavali Chandrakanth KCK", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:SriVari_Pushkarini_at_Tirumala_Tirupati.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Lord of the Seven Hills",
          duration: "2 min",
          script: "High above the plains of Rayalaseema rise the sacred Seshachalam hills, honored as the physical body of Adisesha. Here stands Tirumala, where Lord Venkateswara appeared in Kaliyuga to shelter seekers through devotion. For over two millennia, Tamil Alvars, Sanskrit poets, and Telugus alike have sung before the golden Ananda Nilayam tower.",
          hi: { title: "सप्तगिरि के स्वामी श्रीनिवास", script: "रायलसीमा की वादियों के ऊपर शेषाचल पर्वत की सात पवित्र चोटियां उठती हैं। यहाँ भगवान वेंकटेश्वर कलियुग में भक्तों के उद्धार हेतु स्वयंभू रूप में विराजमान हैं। सहस्र वर्षों से आलवार संतों और अन्नमाचार्य के कीर्तन इस पावन शिखर पर गूंजते रहे हैं।" },
          mr: { title: "सप्तगिरीचे स्वामी व्यंकटेश", script: "आंध्र प्रदेशातील पवित्र शेषाचल पर्वताच्या सात शिखरांवर भगवान श्री व्यंकटेश्वरांचे भव्य मंदिर विराजमान आहे. कलियुगातील भक्तांच्या कल्याणासाठी येथे प्रभू स्वयंभू रूपात प्रकटले. सुवर्ण आनंद निलयम विमानासमोर शतकानुशतके संतांची भक्तीगीते अखंड गुंजत आहेत." }
        },
        {
          number: 2,
          title: "Royal Gold & Annamacharya",
          duration: "2 min",
          script: "Inside the fortified stone walls, Vijayanagara emperor Krishnadevaraya donated priceless gold and installed bronze statues depicting himself with his queens in eternal namaskara. Just outside the sanctum steps, 15th-century saint-poet Annamacharya composed thirty-two thousand Telugu kirtans celebrating Sri Venkateswara's compassion.",
          hi: { title: "विजयनगर वैभव और अन्नमाचार्य", script: "प्राकार के भीतर सम्राट कृष्णदेवराय ने स्वर्ण दान दिया और अपनी कांस्य प्रतिमा हाथ जोड़े स्थापित करवाई। पंद्रहवीं सदी के संत कवि अन्नमाचार्य ने यहीं भगवान की स्तुति में बत्तीस हजार संकीर्तनों की रचना की।" },
          mr: { title: "विजयनगर वैभव आणि अन्नमाचार्य", script: "मंदिराच्या प्राकारात सम्राट कृष्णदेवरायांनी सुवर्ण अर्पण केले आणि प्रभूंसमोर हात जोडून उभे असलेले स्वतःचे शिल्प बसवले. पंधराव्या शतकातील संत अन्नमाचार्यांनी येथे प्रभूंच्या स्तुतीसाठी बत्तीस हजार कीर्तनांची रचना केली." }
        },
        {
          number: 3,
          title: "Darshan & Hill Discipline",
          duration: "1 min",
          script: "Whether climbing the stone Alipiri steps before dawn or arriving via the hillside ghat road, every pilgrim begins by taking a sacred dip or sprinkle from Swami Pushkarini and offering prayers at the Varahaswamy shrine before entering the main temple queue.",
          hi: { title: "यात्रा नियम और दर्शन क्रम", script: "अलीपिरी की सीढ़ियों से पदयात्रा हो या बस मार्ग, परंपरा के अनुसार पहले स्वामी पुष्करिणी और श्री वराहस्वामी के दर्शन के बाद मुख्य मंदिर में प्रवेश किया जाता है। सभी पास केवल आधिकारिक टीटीडी पोर्टल से ही प्राप्त करें।" },
          mr: { title: "यात्रा नियम व दर्शन क्रम", script: "अलिपिरीच्या पायऱ्या चढून येणे असो वा घाट मार्ग, परंपरेनुसार प्रथम स्वामी पुष्करिणी आणि श्री वराहस्वामींचे दर्शन घेऊन नंतर मुख्य रांगेत प्रवेश केला जातो. दर्शनाचे सर्व पास फक्त अधिकृत टीटीडी पोर्टलवरूनच घ्यावेत." }
        }
      ]
    },
    {
      id: "srirangam",
      order: 2,
      name: "Sri Ranganathaswamy",
      subtitle: "Bhuloka Vaikuntha • 1st Divya Desam",
      city: "Srirangam, Tiruchirappalli",
      state: "Tamil Nadu",
      region: "South",
      lat: 10.8625,
      lon: 78.6897,
      labelOffset: [12, 6],
      stotramLine: "Śrī Raṅganāthāya Namaḥ",
      architectureStyle: "Dravidian Temple City (7 Prakarams, 21 Gopurams)",
      presidingDeityNote: "Lord Ranganatha reclining on Adisesha upon the Kaveri river island, foremost of all 108 Divya Desams.",
      tagline: "The vast living temple city on the Kaveri island crowned by India's tallest Rajagopuram.",
      historySummary: "Occupying 156 acres between two branches of the sacred Kaveri river in Tiruchirappalli, Srirangam is the largest functioning Hindu temple complex on Earth. Revered in the Naalayira Divya Prabandham and Sangam works, its 7 concentric walled enclosures and 21 towering gopurams reflect centuries of Chola, Pandya, Hoysala, and Nayaka architecture.",
      legendStory: "Lord Brahma worshipped the sacred Ranga Vimana emerged from the Cosmic Ocean until it passed to the Ikshvaku dynasty of Ayodhya, and Lord Rama gifted it to Vibhishana as a token of friendship. En route to Lanka, Vibhishana rested it beside the Kaveri; when he tried to lift it again, Lord Ranganatha willed to stay permanently facing south toward Vibhishana.",
      historicalHighlights: [
        "No. 1 among the 108 Divya Desams — simply called 'Koil' (The Temple) in Sri Vaishnavism.",
        "Features the 73-meter (239-ft) polychrome Rajagopuram, among Asia's tallest temple towers.",
        "Contains the iconic Sesharaya Mandapam with rearing stone horsemen and Garuda Mandapam.",
        "Here Ramanujacharya lived and shaped the Vishishtadvaita philosophy."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "TN HR&CE Portal / Counter",
      abhishekRituals: [
        "Viswaroopa Seva (6:00 AM)",
        "Special Paid Darshan (₹50 / ₹250)",
        "Thayar Sannidhi Seva",
        "Vaikunta Ekadashi / Garuda Sevai"
      ],
      abhishekBookingUrl: "https://srirangamranganathar.hrce.tn.gov.in",
      abhishekNotice: "General entry is free; Special Darshan (₹50) and Viswaroopa Seva (₹200) tickets are managed by Tamil Nadu HR&CE officially.",
      extraPortals: [
        { label: "TN HR&CE Srirangam Portal", url: "https://srirangamranganathar.hrce.tn.gov.in", description: "Official sevas, e-tickets, rooms & festival schedule", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "HR&CE Yatri Nivas at Panchakarai Road alongside traditional mutt guest houses inside Srirangam island.",
        properties: [
          "Srirangam Temple Yatri Nivas (Panchakarai Road)",
          "Ahobila Mutt & Andavan Ashram Pilgrim Rooms",
          "TTDC Hotel Tamil Nadu (Tiruchirappalli)"
        ],
        bookingPortalUrl: "https://srirangamranganathar.hrce.tn.gov.in",
        bookingLabel: "View Temple Yatri Nivas",
        approxTariff: "₹450 – ₹2,400 / night",
        checkInTips: "Reserve early during the 21-day Vaikunta Ekadashi festival (Dec–Jan) when Paramapada Vasal opens."
      },
      liveDarshan: {
        status: "FESTIVAL_ONLY",
        label: "Festival Telecasts",
        streamUrl: "https://srirangamranganathar.hrce.tn.gov.in",
        timingNote: "Open 6:00 AM – 9:00 PM IST (specific sannidhi closing slots midday)",
        channelNote: "No continuous 24×7 webcam stream; official updates & festival broadcasts published on TN HR&CE."
      },
      travelGuide: {
        nearestAirport: "Tiruchirappalli International Airport (TRZ, 15 km)",
        nearestRailway: "Srirangam (SRGM, 1 km) • Tiruchirappalli Jn (TPJ, 10 km)",
        roadAccess: "Connected across the Kaveri & Kollidam bridges right off NH-38 & NH-81.",
        bestSeason: "November to February (cooler Tamil Nadu winters & Vaikunta Ekadashi celebrations)",
        darshanTimings: "6:00 AM – 7:15 AM (Viswaroopam) • 9:00 AM – 12:00 PM • 1:15 PM – 5:45 PM • 6:45 PM – 9:00 PM",
        aartiSchedule: "6:00 AM Viswaroopa • 8:00 AM Kalasandhi • 12:00 PM Uchikalam • 6:45 PM Sayarakshai • 9:00 PM Ardhajamam",
        dressCode: "Modest traditional Indian attire; outer prakarams open to all, innermost sanctum governed by temple norms.",
        recommendedStayDays: "1.5 Days",
        nearbyPlaces: ["Jambukeswarar Akhilandeswari Temple (Thiruvanaikaval)", "Kallanai (Grand Anicut)", "Rockfort Ucchi Pillayar", "Samayapuram"],
        pilgrimTips: [
          "Arrive at 5:45 AM for tranquil Viswaroopa Seva before daytime crowds build.",
          "Do not miss the Chitra Prakaram and the sculpted Sesharaya Mandapam pillars.",
          "Walk up the terrace viewpoint inside the complex (ticketed) to see all gopurams lined up."
        ]
      },
      heroImage: "assets/vishnu/srirangam_3.jpg",
      gallery: [
        { src: "assets/vishnu/srirangam_3.jpg", title: "Coloured Gopurams of Srirangam", caption: "Intricately sculpted multi-tiered gopurams rising inside the Srirangam temple city.", tag: "Gopuram", credit: "RUPESH MAURYA", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ranganathaswamy_temple_tiruchirappalli.jpg" },
        { src: "assets/vishnu/srirangam_1.jpg", title: "Temple Island from Above", caption: "Aerial vista across the Kaveri river showing Srirangam's concentric walled gopurams.", tag: "Aerial", credit: "IM3847", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Sri_Rangam_temple_near_Tiruchirapalli_2.jpg" },
        { src: "assets/vishnu/srirangam_2.jpg", title: "Vijayanagara Stone Hall", caption: "Carved granite pillars inside the Srirangam mandapams.", tag: "Mandapam", credit: "Surabhi Vijayaraghavan", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Magnificent_stone_pillars_of_the_Srirangam_temple,_South_India.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Bhuloka Vaikuntha on the Kaveri",
          duration: "2 min",
          script: "Framed by the twin streams of the Kaveri and Kollidam rivers, Srirangam is not merely a temple—it is an entire sacred city nested inside seven concentric enclosures. Here Lord Ranganatha reclines gracefully upon Adisesha, facing south in eternal blessing toward Vibhishana and Lanka.",
          hi: { title: "कावेरी द्वीप पर भूलोक वैकुंठ", script: "कावेरी और कोल्लिडम की दो पावन धाराओं के बीच बसा श्रीरंगम केवल एक मंदिर नहीं, सात परकोटे वाला जीवंत तीर्थ नगर है। यहाँ भगवान रंगनाथ शेषनाग पर शयन मुद्रा में दक्षिण दिशा की ओर कृपा बरसाते हैं।" },
          mr: { title: "कावेरीच्या बेटावरील भूलोक वैकुंठ", script: "कावेरी नदीच्या दोन प्रवाहांच्या कुशीत वसलेले श्रीरंगम हे सात भव्य प्राकारांचे अद्वितीय मंदिर-नगर आहे. येथे भगवान श्री रंगनाथ शेषनागावर पहुडलेले असून आपल्या भक्तांना अखंड आशीर्वाद देतात." }
        },
        {
          number: 2,
          title: "Twenty-One Gopurams & Alvars",
          duration: "2 min",
          script: "Walking inward through the twenty-one gopurams feels like stepping back across eras of Chola, Pandya, and Vijayanagara stone art. Outside the inner sanctum stands the historic mandapam where philosopher Ramanujacharya taught, and every corner echoes with Tamil Divya Prabandham verses.",
          hi: { title: "इक्कीस गोपुरम और आलवार परंपरा", script: "इक्कीस गगनचुंबी गोपुरमों से भीतर प्रवेश करते ही चोल, पांड्य और विजयनगर की पाषाण कला जीवंत हो उठती है। यहीं आचार्य रामानुज ने विशिष्टाद्वैत का दिव्य संदेश जन-जन तक पहुंचाया।" },
          mr: { title: "एकवीस गोपुरे आणि आळवार परंपरा", script: "एकवीस भव्य गोपुरांतून आत जाताना चोळ, पांड्य आणि विजयनगर शिल्पकलेचे दर्शन घडते. याच पावन स्थानी रामानुजाचार्यांनी भक्ती आणि विशिष्टाद्वैताचा संदेश दिला." }
        }
      ]
    },
    {
      id: "padmanabhaswamy",
      order: 3,
      name: "Sree Padmanabhaswamy",
      subtitle: "Anantha Sayana • Thiruvananthapuram",
      city: "Thiruvananthapuram",
      state: "Kerala",
      region: "South",
      lat: 8.4828,
      lon: 76.9436,
      labelOffset: [-10, 12],
      stotramLine: "Śrī Padmanābhāya Namaḥ",
      architectureStyle: "Kerala-Dravidian & Chera-Pandya Fusion",
      presidingDeityNote: "18-foot reclining Vishnu upon five-hooded Anantha seen through three carved sanctum doors.",
      tagline: "Kerala's royal sanctuary where the reclining Mahavishnu is beheld in three tranquil frames.",
      historySummary: "Towering above the East Fort precinct of Thiruvananthapuram, Sree Padmanabhaswamy Temple unites Kerala's sloping terracotta roofs with a 100-foot seven-tiered Dravidian gopuram reflected in the Padmatheertham pond. Celebrated by Nammalvar in the 8th century CE, the shrine flourished under Travancore King Marthanda Varma, who dedicated his entire kingdom to Lord Padmanabha in 1750 CE (Thrippadidanam).",
      legendStory: "Divakara Muni, an ardent sage, prayed for a direct vision of Vishnu, who playfully appeared as a radiant child before vanishing toward Anantankaadu forest. Tracing His footprints, the sage saw Mahavishnu stretching eight miles on five-hooded Anantha and implored Him to shrink to thrice his staff's length so devotees could view the head, navel-lotus Brahma, and sacred feet.",
      historicalHighlights: [
        "Unique 18-foot deity crafted from 12,008 sacred Shaligram stones sealed in Katu-Sarkara-Yogam mortar.",
        "Worshippers view the Lord sequentially through three sanctum doorways (Ottakkal Mandapam).",
        "Site of the historic Thrippadidanam (1750) declaring kings as 'Padmanabha Dasa'.",
        "Home to the Ottakkal Mandapam carved from a single massive 2.5-ft-thick granite slab."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Online Pass + Counter",
      abhishekRituals: [
        "Suvarna Darshan / Special Pass",
        "Pushpanjali & Archana",
        "Nirmalyam to Usha Pooja",
        "Udayastamana Pooja"
      ],
      abhishekBookingUrl: "https://spst.in",
      abhishekNotice: "Strict traditional dress code applies to every visitor (men: mundu/dhoti bare-chested or angavastram; women: saree or long skirt & blouse; dhotis rentable at gate). Book officially only at spst.in.",
      extraPortals: [
        { label: "Sree Padmanabhaswamy Trust", url: "https://spst.in", description: "Official online darshan pass, timings & seva details", isOfficialTrust: true },
        { label: "Official Temple Information", url: "https://sreepadmanabhaswamytemple.org", description: "History, heritage guidelines & festivals", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Official temple pilgrim guest facilities plus abundant KTDC and heritage lodges around East Fort.",
        properties: [
          "Temple Pilgrim Rest Rooms near Padmatheertham",
          "KTDC Mascot & Chaithram Hotels (Thampanoor, 1.5 km)",
          "Traditional Math & East Fort Pilgrim Lodges"
        ],
        bookingPortalUrl: "https://spst.in",
        bookingLabel: "Check Official Portal",
        approxTariff: "₹600 – ₹3,200 / night",
        checkInTips: "Stay near East Fort or Thampanoor to walk easily to early morning Nirmalya Darshan at 3:30 AM."
      },
      liveDarshan: {
        status: "UNAVAILABLE",
        label: "No Live Webcam",
        streamUrl: "https://spst.in",
        timingNote: "Morning: 3:30–4:45, 6:30–7:00, 8:30–10:00, 10:30–11:10, 11:45–12:00 AM • Evening: 5:00–6:15 & 6:45–7:20 PM",
        channelNote: "By strict sanctum tradition, cameras, phones & live video streams are prohibited inside the temple."
      },
      travelGuide: {
        nearestAirport: "Thiruvananthapuram International Airport (TRV, 5 km)",
        nearestRailway: "Thiruvananthapuram Central (TVC, 1.2 km)",
        roadAccess: "Located inside historic East Fort right in the heart of Thiruvananthapuram.",
        bestSeason: "October to March (plus Alpassi & Painkuni Arattu processions in Oct/Nov & Mar/Apr)",
        darshanTimings: "Multiple regulated sessions 3:30 AM – 12:00 PM & 5:00 PM – 7:20 PM",
        aartiSchedule: "3:30 AM Nirmalya Darshan • 6:30 AM Usha • 10:00 AM Pantheeradi • 11:30 AM Uchcha • 6:30 PM Deeparadhana",
        dressCode: "Mandatory traditional Kerala attire: Men must wear mundu/dhoti with no shirt (upper body bare or light towel); women must wear saree, mundum neriyathum, or pavadai/skirt + blouse (churidhar requires wearing a mundu wrap over it).",
        recommendedStayDays: "1.5 Days",
        nearbyPlaces: ["Padmatheertham Pond", "Kuthira Malika Palace Museum", "Attukal Bhagavathy Temple", "Kovalam Beach (14 km)"],
        pilgrimTips: [
          "Time your visit carefully around the discrete 30–90 minute darshan windows.",
          "Dhotis and wrap skirts are available cleanly right near the Eastern Gopuram entrance for a nominal fee.",
          "Deposit phones, cameras, smartwatches, and belts at official cloakrooms before joining the queue."
        ]
      },
      heroImage: "assets/vishnu/padmanabhaswamy_1.jpg",
      gallery: [
        { src: "assets/vishnu/padmanabhaswamy_1.jpg", title: "East Gopuram & Padmatheertham", caption: "The towering seven-tiered Eastern Gopuram reflected across Padmatheertham pond.", tag: "Gopuram", credit: "Shishirdasika", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Padmanabhaswamy_Temple_Gopuram.jpg" },
        { src: "assets/vishnu/padmanabhaswamy_2.jpg", title: "East Fort Promenade", caption: "Stone gateway and granite fortifications around Sree Padmanabhaswamy Temple.", tag: "Architecture", credit: "Prasanth Prakash", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Thiruvananthapuram_Padmanabhaswamy_Temple.jpg" },
        { src: "assets/vishnu/padmanabhaswamy_3.jpg", title: "Evening Reflection", caption: "Warm twilight lights illuminating the carved East Gopuram.", tag: "Twilight", credit: "arijitdas.x", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Padmanabhaswamy_Temple_in_Trivandrum_India.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Three Doors of Eternal Rest",
          duration: "2 min",
          script: "Inside Thiruvananthapuram's East Fort stands one of India's most awe-inspiring sanctuaries. Across the Padmatheertham pond rises a seven-tiered stone gopuram guarding an eighteen-foot image of Lord Mahavishnu made from twelve thousand Shaligram stones. Devotees stand atop the single-slab Ottakkal Mandapam and behold the Lord through three separate sanctum doors: head and chest, navel-lotus Brahma, and sacred feet.",
          hi: { title: "तीन द्वारों से अनंत शयन दर्शन", script: "तिरुवनंतपुरम के ईस्ट फोर्ट में स्थित श्री पद्मनाभस्वामी मंदिर में बारह हजार शालिग्राम शिलाओं से निर्मित अठारह फुट लंबी शयन मूर्ति विराजमान है। भक्त तीन गर्भगृह द्वारों से प्रभु के मुख, नाभि-कमल ब्रह्मा और श्रीचरणों के दिव्य दर्शन करते हैं।" },
          mr: { title: "तीन दारांतून अनंतशयन दर्शन", script: "तिरुवनंतपुरम येथील श्री पद्मनाभस्वामी मंदिरात बारा हजार शाळिग्राम शिळांपासून घडवलेली अठरा फूट लांब अनंतशयन मूर्ती आहे. भाविक तीन स्वतंत्र गाभाऱ्याच्या दारांतून प्रभूंचे मुख, नाभीकमल आणि श्रीचरणांचे दर्शन घेतात." }
        },
        {
          number: 2,
          title: "Padmanabha Dasa & Dress Tradition",
          duration: "1 min",
          script: "In 1750, Maharaja Marthanda Varma symbolically laid his royal sword at the sanctum steps, dedicating Travancore to Sree Padmanabha and ruling thereafter as His humble servant, Padmanabha Dasa. Today the temple continues preserving strict traditional Kerala attire and sacred silence inside its stone corridors.",
          hi: { title: "पद्मनाभ दास की परंपरा", script: "सन 1750 में राजा मार्तंड वर्मा ने अपना राज्य श्री पद्मनाभ के चरणों में समर्पित कर स्वयं को उनका सेवक घोषित किया। आज भी यहाँ पारंपरिक केरल वेशभूषा और शांत वैदिक आराधना की परंपरा अक्षुण्ण है।" },
          mr: { title: "पद्मनाभ दास परंपरा", script: "१७५० साली महाराजा मार्तंड वर्मा यांनी आपले राज्य श्री पद्मनाभाच्या चरणी अर्पण करून स्वतःला प्रभूंचा सेवक मानले. आजही या मंदिरात पारंपरिक केरळी वेशभूषा आणि पवित्र शांतता काटेकोरपणे जपली जाते." }
        }
      ]
    },
    {
      id: "guruvayur",
      order: 4,
      name: "Guruvayur Sree Krishna",
      subtitle: "Bhuloka Vaikuntha • Guruvayoorappan",
      city: "Guruvayur",
      state: "Kerala",
      region: "South",
      lat: 10.5942,
      lon: 76.0391,
      labelOffset: [-12, 6],
      stotramLine: "Śrī Guruvāyūrapuraṁ Bhaje",
      architectureStyle: "Classic Kerala Nalambalam & Copper Roofs",
      presidingDeityNote: "Four-armed Bala Krishna carved from rare Patala Anjana stone, adorned in royal silk & jasmine.",
      tagline: "Kerala's glowing oil-lamp sanctuary celebrated in Narayaneeyam and classical Kathakali.",
      historySummary: "Located in Thrissur district of Kerala, Guruvayur Sree Krishna Temple is revered as 'Dwarka of the South'. Inside its circular granite Sreekovil, wrapped in brass oil lamps and fragrant sandalwood smoke, sits the serene Patala Anjana murti of Lord Krishna worshipped daily since ancient times. Scholar Melpathur Narayana Bhattathiri composed the immortal Sanskrit poem Narayaneeyam right inside this Nalambalam in 1587 CE.",
      legendStory: "As cosmic waters began submerging ancient Dwarka, Lord Krishna entrusted His personal worship idol—first worshipped by Brahma and Vasudeva—to Brihaspati (Guru) and Vayu (the Wind God). Carrying it southward to a serene lotus lake in Kerala where Shiva and Parvati consented, Guru and Vayu consecrated the image, giving the town the name Guruvayupura.",
      historicalHighlights: [
        "Birthplace of Melpathur Narayana Bhattathiri's 1,036-verse masterpiece 'Narayaneeyam'.",
        "Iconic Punnathur Kotta elephant sanctuary houses dozens of temple elephants nearby.",
        "Famous for thousands of brass vilakku lamps glowing along the exterior Chuttambalam.",
        "Preserves uninterrupted Sopana Sangeetham, Krishnanattam dance-drama, and Udayasthamana Pooja."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Devaswom Virtual Queue",
      abhishekRituals: [
        "Virtual Queue Darshan (Free)",
        "Neyvilakku Special Pass (₹1,000)",
        "Choroonu (First Rice Ceremony)",
        "Tulabharam & Palpayasam"
      ],
      abhishekBookingUrl: "https://guruvayurdevaswom.in",
      abhishekNotice: "Book virtual queue darshan and official vazhipadu receipts directly on guruvayurdevaswom.in. Strict traditional dress code applies.",
      extraPortals: [
        { label: "Guruvayur Devaswom Official", url: "https://guruvayurdevaswom.in", description: "Virtual queue, Vazhipadu fees & Devaswom guest houses", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Clean Devaswom guest houses right beside the East and West Nadas plus plentiful Thrissur–Guruvayur stays.",
        properties: [
          "Sreevalsam Guest House (Devaswom East Nada)",
          "Panchajanyam & Kausthubham Rest Houses",
          "KTDC Mangalya & Yatri Nivas"
        ],
        bookingPortalUrl: "https://guruvayurdevaswom.in",
        bookingLabel: "Book Devaswom Rooms",
        approxTariff: "₹500 – ₹2,500 / night",
        checkInTips: "Reserve well ahead for Ekadashi, Vishu, Ashtami Rohini, and peak auspicious wedding weekends."
      },
      liveDarshan: {
        status: "UNAVAILABLE",
        label: "Festival Streams",
        streamUrl: "https://guruvayurdevaswom.in",
        timingNote: "3:00 AM – 12:30 PM & 4:30 PM – 9:15 PM IST",
        channelNote: "By custom, sanctum live video is not broadcast continuously; Devaswom shares official updates & festival events."
      },
      travelGuide: {
        nearestAirport: "Cochin International Airport (COK, 78 km) • Calicut (CCJ, 98 km)",
        nearestRailway: "Guruvayur (GUV, 800 m) • Thrissur (TCR, 29 km)",
        roadAccess: "Easy 45-minute drive west from Thrissur city along smooth state highways.",
        bestSeason: "October to March (Ulsavam in Feb–Mar & Guruvayur Ekadashi in Nov–Dec)",
        darshanTimings: "3:00 AM – 12:30 PM • 4:30 PM – 9:15 PM",
        aartiSchedule: "3:00 AM Nirmalyam • 3:20 AM Tailabhishekam • 9:00 PM Deeparadhana • 9:15 PM Athazha Sheeveli",
        dressCode: "Strict Kerala traditional wear inside Nalambalam (mundu/dhoti for men; saree, mundu, or skirt/churidhar per temple notice).",
        recommendedStayDays: "1.5 – 2 Days",
        nearbyPlaces: ["Mammiyoor Mahadeva Temple (must-visit pairing)", "Punnathur Kotta Elephant Sanctuary", "Chavakkad Beach (5 km)"],
        pilgrimTips: [
          "By long-standing local tradition, devotees visit neighboring Mammiyoor Shiva Temple after Guruvayur darshan.",
          "Try the warm Palpayasam (sweet milk-rice prasad) prepared at the Devaswom counter.",
          "Book the free Devaswom Virtual Queue pass online a few days prior for shorter wait times."
        ]
      },
      heroImage: "assets/vishnu/guruvayur_1.jpg",
      gallery: [
        { src: "assets/vishnu/guruvayur_1.jpg", title: "Guruvayur Main Sanctuary", caption: "Copper-roofed Kerala architecture and golden Dwajasthambam at Guruvayur.", tag: "Sanctuary", credit: "Vinayaraj", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Guruvayur_Sree_Krishna_Temple_(1).jpg" },
        { src: "assets/vishnu/guruvayur_2.jpg", title: "East Nada Courtyard", caption: "Traditional tiled eaves and red-white temple walls welcoming devotees.", tag: "Architecture", credit: "Ms Sarah Welch", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:009392022_Guruvayur_temple,_Kerala_024.jpg" },
        { src: "assets/vishnu/guruvayur_3.jpg", title: "Vadakke Nada View", caption: "Northern approach to Guruvayur Sree Krishna Temple.", tag: "Entrance", credit: "Ramesh NG from Bangalore, INDIA", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Guruvayur_Temple_-_view_from_Vadakke_Nada_(21209139446).jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Dwarka's Treasure Carried by Guru & Vayu",
          duration: "2 min",
          script: "When ancient Dwarka prepared to slip beneath the Arabian Sea, Krishna bade Brihaspati—Guru of the gods—and Vayu, the Wind God, carry His cherished four-armed image southward. Beside a lotus-filled lake in Kerala, Lord Shiva Himself welcomed them, bestowing the enduring name Guruvayupura—Guruvayur.",
          hi: { title: "गुरु और वायु द्वारा स्थापित दक्षिण द्वारका", script: "जब प्राचीन द्वारका समुद्र में विलीन होने को थी, तब भगवान कृष्ण के निर्देश पर देवगुरु बृहस्पति और वायुदेव पावन विग्रह को केरल की कमल झील के तट पर लाए। इसी कारण यह पावन धाम गुरुवायूर कहलाया।" },
          mr: { title: "गुरू आणि वायू यांनी स्थापन केलेली दक्षिण द्वारका", script: "प्राचीन द्वारका समुद्रात विलीन होण्यापूर्वी भगवान श्रीकृष्णांच्या आज्ञेने देवगुरू बृहस्पती आणि वायुदेव ही पावन मूर्ती केरळमध्ये घेऊन आले. शिव-पार्वतीच्या संमतीने या तीर्थाला गुरुवायूर नाव मिळाले." }
        },
        {
          number: 2,
          title: "Lamp-Lit Nalambalam & Narayaneeyam",
          duration: "1 min",
          script: "In the late sixteenth century, crippled scholar Melpathur Narayana Bhattathiri stayed inside this wooden courtyard for one hundred days, composing a decad of Sanskrit verses daily directly from the Bhagavata Purana until he stood healed on day one hundred. Even today, hundreds of golden oil lamps glow along the temple walls while Sopana music fills the dusk.",
          hi: { title: "नारायणीयम और दीपों की आभा", script: "सोलहवीं सदी में मेलपुत्तूर नारायण भट्टतिरि ने यहीं सौ दिनों तक रहकर 'नारायणीयम' महाकाव्य की रचना की और अद्भुत स्वास्थ्य प्राप्त किया। संध्या समय हजारों दीपों की रोशनी में मंदिर जगमगा उठता है।" },
          mr: { title: "नारायणीयम आणि दीपमाळांची आभा", script: "सोळाव्या शतकात मेलपुत्तूर नारायण भट्टतिरी यांनी याच मंदिरात शंभर दिवस राहून 'नारायणीयम' ग्रंथाची रचना केली. संध्याकाळी हजारो तेलदिव्यांच्या प्रकाशात सोपान संगीताचे स्वर येथे घुमतात." }
        }
      ]
    },
    {
      id: "badrinath",
      order: 5,
      name: "Badrinath Dham",
      subtitle: "Badri Vishal • Char Dham & 106th Divya Desam",
      city: "Badrinath",
      state: "Uttarakhand",
      region: "North",
      lat: 30.7448,
      lon: 79.4912,
      labelOffset: [-10, -10],
      stotramLine: "Śrī Badarīnāthāya Namaḥ",
      architectureStyle: "Himalayan Garhwali Pagoda Facade (16th-c. Colorful Portal)",
      presidingDeityNote: "Self-manifested black Shaligram Badrinarayana seated in meditative Padmasana between Nar and Narayana peaks.",
      tagline: "High Himalayan sanctuary beside the icy Alaknanda and steaming Tapt Kund springs.",
      historySummary: "Towering at 3,133 meters in Chamoli district between the Nar and Narayana mountain ranges, Badrinath is the supreme northern Char Dham and one of the 108 Divya Desams. According to tradition, Adi Shankaracharya retrieved the black stone Badrinarayana image from the Alaknanda river (Narad Kund) in the 8th century CE and restored the shrine.",
      legendStory: "When Lord Vishnu sat in deep penance amid biting Himalayan blizzards, Goddess Lakshmi transformed Herself into a Badari (jujube/berry) tree to shelter Him with sprawling shade. Touched by Her devotion, Vishnu honored the grove as Badarikashrama and remains worshipped here beside Nara-Narayana.",
      historicalHighlights: [
        "Only shrine among Char Dham sacred to both Adi Shankaracharya's Advaita tradition and the 108 Divya Desams.",
        "Natural geothermal sulfur springs (Tapt Kund) flow right below the temple steps.",
        "Worship is traditionally led by the Rawal—a Namboodiri Vedic scholar from Kerala since Adi Shankara's time.",
        "Adjacent Mana village is steeped in Mahabharata heritage (Vyas Gufa & Saraswati origin)."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "BKTC Official + Yatra Reg",
      abhishekRituals: [
        "Maha Abhishek Pooja (₹5,500)",
        "Abhishek Pooja (₹5,300)",
        "Vishnu Sahasranama Path (₹1,001)",
        "Kapoor & Shayan Aarti (₹501 – ₹5,001)"
      ],
      abhishekBookingUrl: "https://badrinath-kedarnath.gov.in",
      abhishekNotice: "Temple opens seasonally (~May to Nov). Mandatory free Uttarakhand Yatra Registration at registrationandtouristcare.uk.gov.in is checked en route.",
      extraPortals: [
        { label: "BKTC Official Portal", url: "https://badrinath-kedarnath.gov.in", description: "Official puja booking, opening dates & live updates", isOfficialTrust: true },
        { label: "Uttarakhand Yatra Registration", url: "https://registrationandtouristcare.uk.gov.in", description: "Mandatory free government pilgrim registration", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "BKTC Dharmashalas, GMVN Tourist Rest Houses, and community bhavans across Badrinath and Joshimath.",
        properties: [
          "BKTC Yatrika & Dharmashala Guest Houses",
          "GMVN Devlok Tourist Rest House (Badrinath)",
          "Joshimath Pilgrim Lodges (winter seat & transit base)"
        ],
        bookingPortalUrl: "https://badrinath-kedarnath.gov.in",
        bookingLabel: "View BKTC & GMVN Info",
        approxTariff: "₹600 – ₹3,500 / night (seasonal May–Nov)",
        checkInTips: "Night temperatures drop near freezing even in May and October—reserve heated rooms early and acclimatize via Rishikesh/Joshimath."
      },
      liveDarshan: {
        status: "SEASONAL",
        label: "Seasonal (May–Nov)",
        streamUrl: "https://badrinath-kedarnath.gov.in",
        timingNote: "Open May–November only: 4:30 AM – 1:00 PM & 4:00 PM – 9:00 PM IST",
        channelNote: "Closes for deep winter snow (~Nov to Apr), when worship shifts to Narsingh Temple in Joshimath."
      },
      travelGuide: {
        nearestAirport: "Jolly Grant Airport, Dehradun (315 km)",
        nearestRailway: "Rishikesh (RKSH, 295 km) • Haridwar (318 km)",
        roadAccess: "All-weather mountain highway (NH-7) via Devprayag, Rudraprayag, Karnaprayag & Joshimath (10–12 hrs from Rishikesh).",
        bestSeason: "May–June & September–October (avoid peak monsoon July–August landslides)",
        darshanTimings: "4:30 AM – 1:00 PM & 4:00 PM – 9:00 PM (Kapat open ~May to Nov)",
        aartiSchedule: "4:30 AM Maha Abhishek • 6:30 AM Abhishek • 8:00 PM Shayan Aarti",
        dressCode: "Heavy woolens, down jacket, rain shell & waterproof walking shoes essential.",
        recommendedStayDays: "2 Days (plus 1 transit day each way)",
        nearbyPlaces: ["Tapt Kund Hot Springs", "Mana Village & Bhim Pul", "Vasudhara Falls Trek", "Brahma Kapal Ghat"],
        pilgrimTips: [
          "Complete mandatory Uttarakhand Char Dham Yatra Registration free before leaving Rishikesh.",
          "Bathe in warm Tapt Kund before entering the temple in crisp morning air.",
          "During winter closure (Nov–Apr), visit Lord Badri's winter seat at Joshimath."
        ]
      },
      heroImage: "assets/vishnu/badrinath_1.jpg",
      gallery: [
        { src: "assets/vishnu/badrinath_1.jpg", title: "Colorful Badrinath Facade", caption: "Front view of Sri Badrinath Temple crowned by the golden kalash and Himalayan slopes.", tag: "Facade", credit: "Neilsatyam", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Badrinath_Temple_(front_view).JPG" },
        { src: "assets/vishnu/badrinath_2.jpg", title: "Nar–Narayana Backdrop", caption: "Badrinath shrine framed against steep green Garhwal ridges.", tag: "Himalayas", credit: "AaS", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Badrinath_shrine.jpg" },
        { src: "assets/vishnu/badrinath_3.jpg", title: "Badrinath at Night", caption: "Illuminated Singhadwara archway of Badrinath Dham under mountain dusk.", tag: "Night", credit: "Heavren", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Badrinath_at_night.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Shade of the Badari Tree",
          duration: "2 min",
          script: "Framed between the snow-dusted Nar and Narayana peaks beside the roaring Alaknanda, Badrinath rises like a jewel in the Garhwal Himalayas. As the Purana tells, when Vishnu sat immersed in meditation through mountain storms, Goddess Lakshmi became a protective jujube—Badari—tree to shield Him, forever naming this sanctuary Badarikashrama.",
          hi: { title: "बदरी वृक्ष और नारायण तपस्या", script: "अलकनंदा के तट और नर-नारायण पर्वतों के बीच तीन हजार मीटर से अधिक ऊंचाई पर श्री बद्रीनाथ धाम विराजमान है। कथा है कि हिमपात में ध्यानमग्न भगवान की रक्षा के लिए माता लक्ष्मी ने स्वयं बदरी वृक्ष का रूप धारण किया था।" },
          mr: { title: "बदरी वृक्षाची छाया व नारायण तपश्चर्या", script: "अलकनंदा नदीच्या तीरावर नर आणि नारायण पर्वतांच्या मधोमध श्री बद्रीनाथ धाम उभे आहे. हिमवर्षावात तपश्चर्या करणाऱ्या विष्णूंना सावली देण्यासाठी लक्ष्मीमातेने बदरी वृक्षाचे रूप घेतले, अशी पवित्र कथा आहे." }
        },
        {
          number: 2,
          title: "Shankara's Revival & Tapt Kund",
          duration: "1 min",
          script: "In the eighth century, Adi Shankaracharya recovered the black Shaligram murti from the icy waters of Narad Kund and established the temple tradition still led today by Kerala's Namboodiri Rawal priests. Moments before stepping through the painted Singhadwara gate, pilgrims soak in the natural steaming sulfur waters of Tapt Kund.",
          hi: { title: "आदि शंकराचार्य और तप्त कुंड", script: "आठवीं सदी में आदि शंकराचार्य ने नारद कुंड से भगवान बद्रीविशाल की शालिग्राम मूर्ति को पुनः स्थापित किया। मंदिर की सीढ़ियों के नीचे प्राकृतिक गर्म जल का तप्त कुंड यात्रियों को हिमालयी ठंड में स्फूर्ति देता है।" },
          mr: { title: "आदि शंकराचार्य आणि तप्त कुंड", script: "आठव्या शतकात आद्य शंकराचार्यांनी नारद कुंडातून शाळिग्राम मूर्ती काढून पुन्हा स्थापन केली. आजही केरळमधील नंबुदिरी रावळ येथील पूजा करतात. दर्शनापूर्वी भाविक खालील गरम पाण्याच्या तप्त कुंडात स्नान करतात." }
        }
      ]
    },
    {
      id: "ayodhya",
      order: 6,
      name: "Shri Ram Janmabhoomi",
      subtitle: "Ayodhya Dham • Birthplace of Maryada Purushottam",
      city: "Ayodhya",
      state: "Uttar Pradesh",
      region: "North",
      lat: 26.7956,
      lon: 82.1944,
      labelOffset: [11, 2],
      stotramLine: "Śrī Rāmacandrāya Namaḥ",
      architectureStyle: "Traditional Nagara Style (Bansi Paharpur Pink Sandstone)",
      presidingDeityNote: "Five-year-old Balak Ram Lalla sculpted from black Krishna Shila by Arun Yogiraj, in the grand Nagara sanctum.",
      tagline: "The monumental pink sandstone Nagara temple along the Sarayu river celebrating Maryada Purushottam Shri Ram.",
      historySummary: "Built in classical Nagara style using interlocking pink Bansi Paharpur sandstone from Rajasthan without steel or iron, the Shri Ram Janmabhoomi Mandir stands in the ancient Ikshvaku capital of Ayodhya beside the serene Sarayu River. Inaugurated in January 2024 with Pran Pratishtha of five-year-old Ram Lalla, its three-story complex includes five mandapams and 392 carved pillars.",
      legendStory: "In the Treta Yuga, Lord Vishnu incarnated in Ayodhya as Shri Rama, eldest son of King Dasharatha and Queen Kaushalya, to uphold dharma and model ideal kingship, duty, and grace. Celebrated across the Valmiki Ramayana and Goswami Tulsidas's Ramcharitmanas, Ayodhya stands among Hinduism's seven foremost sacred cities (Sapta Puri).",
      historicalHighlights: [
        "No. 1 of the Sapta Puri (seven sacred liberation cities) revered since Vedic and Epic eras.",
        "Three-story Nagara shikhara constructed cleanly using interlocking stone without iron joints.",
        "Unique Surya Tilak optical mechanism channels sunbeams onto Ram Lalla's forehead every Ram Navami noon.",
        "Surrounded by sacred heritage sites including Hanuman Garhi, Kanak Bhawan, and Ram Ki Paidi."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Free Trust Pass Only",
      abhishekRituals: [
        "General Walk-In Darshan (Free)",
        "Sugam Darshan Pass (Free online)",
        "Shringar & Shayan Aarti Pass (Free)",
        "Never pay touts — all Trust passes ₹0"
      ],
      abhishekBookingUrl: "https://online.srjbtkshetra.org",
      abhishekNotice: "Shri Ram Janmabhoomi Teerth Kshetra Trust charges ZERO fee for Sugam Darshan and Aarti passes via online.srjbtkshetra.org. Never buy paid passes from unofficial agents.",
      extraPortals: [
        { label: "SRJBTK Official Booking", url: "https://online.srjbtkshetra.org", description: "Free Sugam Darshan & Aarti booking slots", isOfficialTrust: true },
        { label: "Teerth Kshetra Portal", url: "https://srjbtkshetra.org", description: "Official trust announcements, timings & temple info", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Trust Pilgrim Facilitation Centres, UP Tourism Niwas complexes, dharamshalas, and hotels across Ayodhya Dham.",
        properties: [
          "Yatri Suvidha Kendra (Ram Janmabhoomi Approach)",
          "Birla Dharamshala & Janaki Mahal Trust",
          "UPSTDC Rahi Yatri Niwas & Tent City Complexes"
        ],
        bookingPortalUrl: "https://srjbtkshetra.org",
        bookingLabel: "Check Official Trust Info",
        approxTariff: "₹400 – ₹3,500 / night (private & trust stays)",
        checkInTips: "Reserve well ahead for Ram Navami, Deepotsav (Diwali), and weekend peak seasons."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Festival / Aarti Live",
        streamUrl: "https://srjbtkshetra.org",
        timingNote: "Morning–Night Darshan 7:00 AM – 9:30 PM IST (brief midday bhog rest)",
        channelNote: "Official daily Shringar & Sandhya Aarti broadcasts shared via Trust & Doordarshan channels."
      },
      travelGuide: {
        nearestAirport: "Maharishi Valmiki International Airport, Ayodhya (AYJ, 10 km)",
        nearestRailway: "Ayodhya Dham Jn (AY, 2 km) • Ayodhya Cantt (AYC, 9 km)",
        roadAccess: "Connected by modern expressways from Lucknow (135 km), Varanasi (220 km), and Prayagraj (165 km).",
        bestSeason: "October to March (pleasant winters; Ram Navami in spring & Deepotsav along Sarayu in autumn)",
        darshanTimings: "7:00 AM – 11:30 AM • 2:00 PM – 7:00 PM • 7:30 PM – 9:30 PM (approx. seasonal hours)",
        aartiSchedule: "4:30 AM Mangala • 6:30 AM Shringar • 12:00 PM Bhog • 7:30 PM Sandhya • 9:30/10:00 PM Shayan",
        dressCode: "Modest respectful attire. Electronics, phones, wallets, and leather belts must be kept in complimentary lockers outside.",
        recommendedStayDays: "2 Days",
        nearbyPlaces: ["Hanuman Garhi", "Kanak Bhawan", "Ram Ki Paidi (Sarayu Ghat)", "Guptar Ghat"],
        pilgrimTips: [
          "By traditional custom, begin Ayodhya darshan at Hanuman Garhi before proceeding down Ram Path to the main temple.",
          "Free wheelchairs and locker tokens are provided neatly inside the Yatri Suvidha Kendra.",
          "Evening Sarayu Aarti at Ram Ki Paidi offers glowing lamps along the steps."
        ]
      },
      heroImage: "assets/vishnu/ayodhya_1.jpg",
      gallery: [
        { src: "assets/vishnu/ayodhya_1.jpg", title: "Shri Ram Janmabhoomi Mandir", caption: "Front plaza view of the newly consecrated pink sandstone Nagara temple in Ayodhya.", tag: "Complex", credit: "Prime Minister's Office", license: "GODL-India", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir,_Ayodhya.jpg" },
        { src: "assets/vishnu/ayodhya_2.jpg", title: "Mandapam & Shikhara", caption: "Carved tiered mandapams rising toward the central Nagara tower.", tag: "Architecture", credit: "Prime Minister's Office", license: "GODL-India", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir.jpg" },
        { src: "assets/vishnu/ayodhya_3.jpg", title: "Side Elevation", caption: "Interlocking Bansi Paharpur sandstone galleries along the temple facade.", tag: "Side View", credit: "Prime Minister's Office", license: "GODL-India", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shri_Ram_Janambhoomi_Mandir_side_view.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Capital of the Ikshvaku Lineage",
          duration: "2 min",
          script: "Beside the shimmering waters of the Sarayu stands Ayodhya, counted first among India's seven sacred liberation cities. At its spiritual heart rises the monumental Nagara temple crafted completely from interlocking pink sandstone without a single ounce of steel, housing five-year-old Balak Ram Lalla carved in luminous black stone.",
          hi: { title: "सरयू तट की पावन अयोध्या", script: "सरयू नदी के किनारे बसी अयोध्या सप्तपुरियों में प्रथम मानी जाती है। राजस्थान के गुलाबी बलुआ पत्थर से बिना लोहे के नागर शैली में निर्मित भव्य मंदिर में बालक रामलला विराजमान हैं।" },
          mr: { title: "सरयू तीरावरील पावन अयोध्या", script: "सरयू नदीच्या काठी वसलेली अयोध्या ही सप्तपुऱ्यांपैकी प्रथम तीर्थनगरी मानली जाते. राजस्थानातील गुलाबी दगडातून लोखंडाचा वापर न करता नागर शैलीत उभारलेल्या भव्य मंदिरात बालक रामलला विराजमान आहेत." }
        },
        {
          number: 2,
          title: "Hanuman Garhi to Ram Path",
          duration: "1 min",
          script: "Pilgrims traditionally climb the seventy-six steps of Hanuman Garhi first to seek Lord Hanuman's permission before walking the lantern-lined Ram Path into the Birthplace Sanctuary. Free lockers, wheelchairs, and Sugam passes ensure every family experiences peaceful darshan.",
          hi: { title: "हनुमान गढ़ी से राम पथ तक", script: "परंपरा के अनुसार यात्री पहले हनुमानगढ़ी के दर्शन कर आज्ञा लेते हैं और फिर राम पथ से होते हुए मुख्य जन्मभूमि मंदिर पहुंचते हैं। ट्रस्ट के सभी सुगम दर्शन और आरती पास पूर्णतः निःशुल्क हैं।" },
          mr: { title: "हनुमान गढी ते राम पथ", script: "परंपरेनुसार भाविक प्रथम हनुमान गढीचे दर्शन घेऊन नंतर राम पथावरून मुख्य जन्मभूमी मंदिरात प्रवेश करतात. ट्रस्टचे सुगम दर्शन आणि आरती पास पूर्णपणे मोफत आहेत." }
        }
      ]
    },
    {
      id: "dwarkadhish",
      order: 7,
      name: "Dwarkadhish Jagat Mandir",
      subtitle: "Dwarka • Mokshapuri & Char Dham of the West",
      city: "Dwarka",
      state: "Gujarat",
      region: "West",
      lat: 22.2376,
      lon: 68.9674,
      labelOffset: [-12, 6],
      stotramLine: "Śrī Dwārakādhīśāya Namaḥ",
      architectureStyle: "Chaulukya / Maru-Gurjara 5-Story Limestone",
      presidingDeityNote: "Four-armed black-stone Trivikrama form of Lord Krishna, King of Golden Dwarka, standing under a 52-yard tricolor flag.",
      tagline: "The five-storied limestone spire soaring above Gomti Sangam where Krishna ruled as King.",
      historySummary: "Overlooking the confluence of the Gomti river and the Arabian Sea at India's westernmost Char Dham, Dwarkadhish Jagat Mandir stands five stories tall supported by 72 carved limestone pillars and crowned by a 78-meter Shikhara. Built in the Maru-Gurjara Chalukya style and housing a shrine over two millennia old, it also hosts one of Adi Shankaracharya's four cardinal Peethas.",
      legendStory: "After Mathura, Lord Krishna established His fortified coastal capital in golden Dwarka, where His great-grandson Vajranabha later built the main sanctuary over Krishna's residential palace (Hari-Griha). Devotees enter via the southern Swarga Dwara (56 steps from Gomti Ghat) and exit via the northern Moksha Dwara.",
      historicalHighlights: [
        "Only pilgrimage site honored both as a Western Char Dham and one of the seven Sapta Puris.",
        "Famous 52-yard (Bawan Gaj) sacred flag changed five times daily amid chants.",
        "Adi Shankaracharya established the western Sharada Peetha directly adjacent.",
        "Linked closely with nearby Beyt Dwarka island and Nageshwar Jyotirlinga."
      ],
      abhishekAvailability: "COUNTER_ONLY",
      abhishekAvailabilityLabel: "Free Walk-In • Flag Seva Trust",
      abhishekRituals: [
        "General Walk-In Darshan (Free)",
        "52-Gaj Dhwaja (Flag) Manorath (Queue)",
        "Mangala & Shringar Aarti",
        "Annadaan & Chappan Bhog"
      ],
      abhishekBookingUrl: "https://dwarkadhishtemple.org",
      abhishekNotice: "Darshan at Dwarkadhish is completely free with no paid VIP online ticket portal. Flag sponsorship (Dhwaja Manorath) is coordinated through the official Devasthan Committee queue.",
      extraPortals: [
        { label: "Official Dwarkadhish Portal", url: "https://dwarkadhishtemple.org", description: "Live darshan link, Aarti timings & official updates", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Community dharamshalas, Gujarat Tourism Toran lodges, and coastal guest houses within walking distance of Gomti Ghat.",
        properties: [
          "Dwarkadhish Guest House & Birla Atithi Grih",
          "Gujarat Tourism Toran Tourist Bungalow",
          "Gomti Ghat Community Dharamshalas"
        ],
        bookingPortalUrl: "https://dwarkadhishtemple.org",
        bookingLabel: "View Temple Information",
        approxTariff: "₹500 – ₹2,600 / night",
        checkInTips: "Stay near Bhadrakali Chowk or Gomti Ghat to hear early Mangala Aarti conch shells around 6:30 AM."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Live Portal",
        streamUrl: "https://dwarkadhishtemple.org",
        timingNote: "6:30 AM – 1:00 PM & 5:00 PM – 9:30 PM IST",
        channelNote: "Official live darshan link provided by Dwarkadhish Temple Committee."
      },
      travelGuide: {
        nearestAirport: "Jamnagar Airport (JGA, 130 km) • Rajkot Hirasar (225 km)",
        nearestRailway: "Dwarka (DWK, 2 km)",
        roadAccess: "Smooth coastal highway (NH-51) linking Somnath (235 km), Porbandar (105 km) & Jamnagar (130 km).",
        bestSeason: "October to March (cool Arabian Sea breeze; Janmashtami is vibrant)",
        darshanTimings: "6:30 AM – 1:00 PM • 5:00 PM – 9:30 PM",
        aartiSchedule: "6:30 AM Mangala • 10:30 AM Shringar • 5:30 PM Utthapan • 7:30 PM Sandhya • 8:30 PM Shayan",
        dressCode: "Modest traditional attire; deposit footwear and electronics at free counters before Swarga Dwara steps.",
        recommendedStayDays: "2 Days (including Beyt Dwarka & Nageshwar)",
        nearbyPlaces: ["Beyt Dwarka Island", "Rukmini Devi Temple", "Nageshwar Jyotirlinga (17 km)", "Gomti Sangam Ghat"],
        pilgrimTips: [
          "Pause on Gomti Ghat at sunset to see the towering five-story temple reflected on the river.",
          "Plan a morning ferry or Sudama Setu bridge trip to Beyt Dwarka island and Rukmini Devi Temple.",
          "Watch the sacred 52-yard flag ceremony atop the Shikhara."
        ]
      },
      heroImage: "assets/vishnu/dwarkadhish_3.jpg",
      gallery: [
        { src: "assets/vishnu/dwarkadhish_3.jpg", title: "Jagat Mandir Towering Spire", caption: "Carved five-story Chaulukya limestone facade and 52-yard temple flag at Dwarka.", tag: "Shikhara", credit: "Vishnupranay.k", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dwarakadheesh_Temple,_2014.jpg" },
        { src: "assets/vishnu/dwarkadhish_2.jpg", title: "Gomti Ghat Riverfront", caption: "Jagat Mandir rising over the Gomti river confluence with the Arabian Sea.", tag: "Coastline", credit: "Kridha20", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dwarkadhish_Temple_20.jpg" },
        { src: "assets/vishnu/dwarkadhish_1.jpg", title: "Sculpted Stone Frieze", caption: "Intricate carved reliefs adorning the outer limestone walls of Dwarkadhish.", tag: "Craft", credit: "Emmanuel DYAN from Paris, France", license: "CC BY 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dwarakadheesh_temple_in_Dwarka_-_Gujarat,_India_(5933598087).jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Kingdom Beside the Western Sea",
          duration: "2 min",
          script: "At the edge of Saurashtra where the Gomti meets the Arabian Sea rises Dwarkadhish Jagat Mandir, five tiers of pale gold limestone resting upon seventy-two pillars. Ascend the fifty-six steps of Swarga Dwara to behold Krishna as Dwarakadhisha—Sovereign of Golden Dwarka—under a giant flag billowing across the ocean wind.",
          hi: { title: "गोमती संगम और जगत मंदिर", script: "सौराष्ट्र के पश्चिमी तट पर जहाँ गोमती नदी अरब सागर से मिलती है, वहाँ बहत्तर स्तंभों पर टिका पांच मंजिला जगत मंदिर खड़ा है। स्वर्ग द्वार की छप्पन सीढ़ियां चढ़कर भक्त द्वारकाधीश भगवान के दर्शन करते हैं।" },
          mr: { title: "गोमती संगम आणि द्वारकाधीश जगत मंदिर", script: "अरबी समुद्र आणि गोमती नदीच्या संगमावर बहात्तर खांबांवर आधारलेले पाच मजली द्वारकाधीश जगत मंदिर उभे आहे. स्वर्गद्वाराच्या छप्पन पायऱ्या चढून भाविक द्वारकाधीशांचे दर्शन घेतात." }
        },
        {
          number: 2,
          title: "Fifty-Two Yards of Faith",
          duration: "1 min",
          script: "Five times every day, devotees joyfully escort a new fifty-two-yard flag through the temple lanes with drums and conch shells before climbers hoist it atop the spire. Pair your Dwarkadhish pilgrimage with nearby Rukmini Mandir, Beyt Dwarka, and Nageshwar Jyotirlinga.",
          hi: { title: "बावन गज की ध्वजा परंपरा", script: "प्रतिदिन पाँच बार भक्त ढोल-नगाड़ों के साथ बावन गज की पावन ध्वजा लेकर मंदिर पहुंचते हैं। द्वारका यात्रा के साथ रुक्मिणी मंदिर, बेट द्वारका और नागेश्वर ज्योतिर्लिंग के दर्शन अवश्य करें।" },
          mr: { title: "बावन गज ध्वजाची परंपरा", script: "दररोज पाच वेळा भक्त ढोल-ताशांच्या गजरात बावन गजांचा ध्वज मंदिराकडे आणतात आणि शिखरावर चढवतात. द्वारका यात्रेत रुक्मिणी मंदिर, बेट द्वारका आणि नागेश्वर ज्योतिर्लिंग यांचाही समावेश करा." }
        }
      ]
    },
    {
      id: "vrindavan",
      order: 8,
      name: "Mathura & Vrindavan",
      subtitle: "Shri Krishna Janmabhoomi & Banke Bihari",
      city: "Mathura–Vrindavan",
      state: "Uttar Pradesh",
      region: "North",
      lat: 27.5800,
      lon: 77.6970,
      labelOffset: [-12, -10],
      stotramLine: "Śrī Kṛṣṇāya Vāsudevāya Namaḥ",
      architectureStyle: "Braj Temple Haveli, Rajput & White Marble",
      presidingDeityNote: "Sacred birthplace of Shri Krishna in Mathura paired with the enchanting Banke Bihari and Yamuna groves of Vrindavan.",
      tagline: "The cradle of Krishna's childhood leelas spanning Yamuna ghats, temples, and Vrindavan groves.",
      historySummary: "Linked across just 12 km along the Yamuna River, Mathura (Shri Krishna Janmasthan) and Vrindavan preserve the living heartbeat of Krishna bhakti. From Keshav Dev Mandir marking Krishna's birthplace to Swami Haridas's Banke Bihari sanctuary, Radha Raman, Prem Mandir, and ISKCON Krishna Balaram Mandir, the twin towns radiate eternal devotional song.",
      legendStory: "Born at midnight inside King Kansa's prison cell in Mathura, infant Krishna was carried across the flooded Yamuna by Vasudeva to Gokul and raised in the pastures of Braj. In Vrindavan's sacred Nidhivan grove, 16th-century musician-saint Swami Haridas manifested the dark tribhanga form of Banke Bihari—so captivating that curtains open and close softly every few moments (Jhaanki).",
      historicalHighlights: [
        "Mathura ranks among India's Sapta Puri (seven sacred liberation cities).",
        "Banke Bihari uses no morning Mangala Aarti on ordinary days so the child-Lord rests gently; curtains part in brief jhaankis.",
        "Famous Phool Bangla floral pavilions and Latthmar/Banke Bihari Holi attract pilgrims worldwide.",
        "Yamuna Vishram Ghat, Govardhan Hill (22 km), and Barsana complete the classic Braj Mandala."
      ],
      abhishekAvailability: "COUNTER_ONLY",
      abhishekAvailabilityLabel: "Free Entry • No Paid VIP Portal",
      abhishekRituals: [
        "General Walk-In Darshan (Free)",
        "Jhaanki Darshan at Banke Bihari",
        "Yamuna Sandhya Aarti (Vishram Ghat)",
        "Govardhan Parikrama"
      ],
      abhishekBookingUrl: "https://www.bihariji.org",
      abhishekNotice: "Banke Bihari Mandir Trust issues NO online VIP tickets; general darshan is free. Avoid unauthorized paid agents around narrow Vrindavan lanes.",
      extraPortals: [
        { label: "Shri Banke Bihari Official", url: "https://www.bihariji.org", description: "Official seasonal summer/winter timings & festival calendar", isOfficialTrust: true },
        { label: "ISKCON Vrindavan Live", url: "https://iskconvrindavan.com", description: "Official 24×7-style Vrindavan temple broadcasts & guest rooms", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Mvt & ISKCON guest houses, Birla/Gita Mandir bhavans, and ashram rooms in Mathura & Vrindavan.",
        properties: [
          "ISKCON Krishna Balaram Guest House (Raman Reti)",
          "MVT Guesthouse & Ashram Stays (Vrindavan)",
          "Shri Krishna Janmasthan Guest Houses (Mathura)"
        ],
        bookingPortalUrl: "https://iskconvrindavan.com",
        bookingLabel: "View Vrindavan Stay Portal",
        approxTariff: "₹600 – ₹3,500 / night",
        checkInTips: "Reserve well ahead for Janmashtami, Radhashtami, Holi, and Kartik Ekadashi months."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Live ISKCON Stream",
        streamUrl: "https://iskconvrindavan.com",
        timingNote: "Banke Bihari Summer: 7:45–12:00 & 5:30–9:30 • Winter: 8:45–1:00 & 4:30–8:30 IST",
        channelNote: "Live Krishna-Balaram broadcasts via iskconvrindavan.com; bihariji.org lists seasonal Banke Bihari darshan hours."
      },
      travelGuide: {
        nearestAirport: "Agra (AGR, 65 km) • Delhi IGI (DEL, 165 km via Yamuna Expressway)",
        nearestRailway: "Mathura Junction (MTJ, major rail hub)",
        roadAccess: "2.5-hour expressway drive south of Delhi via the Yamuna Expressway.",
        bestSeason: "October to March (Kartik month, Sharad Purnima & spring Phoolon Ki Holi)",
        darshanTimings: "Seasonal Summer/Winter schedules across Janmasthan, Dwarkadhish Mathura & Banke Bihari",
        aartiSchedule: "7:45/8:45 AM Shringar (Banke Bihari) • 12:00 PM Rajbhog • 8:30/9:30 PM Shayan",
        dressCode: "Modest respectful attire. Keep spectacles, phones, and small items tucked carefully in crowded Vrindavan lanes.",
        recommendedStayDays: "2 – 3 Days",
        nearbyPlaces: ["Prem Mandir", "Vishram Ghat (Mathura)", "Govardhan Parikrama (22 km)", "Barsana & Nandgaon"],
        pilgrimTips: [
          "Check Summer vs. Winter timings on bihariji.org before walking into Old Vrindavan lanes.",
          "E-rickshaws navigate narrow Vrindavan streets far better than large cars.",
          "Do not miss sunset evening illumination at white-marble Prem Mandir and evening Yamuna Aarti at Keshi Ghat."
        ]
      },
      heroImage: "assets/vishnu/vrindavan_1.jpg",
      gallery: [
        { src: "assets/vishnu/vrindavan_1.jpg", title: "Prem Mandir, Vrindavan", caption: "Hand-carved Italian white marble shrine set amidst lush Vrindavan gardens.", tag: "Vrindavan", credit: "KuwarOnline", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:PremMandirSideViewFromCanteen.jpg" },
        { src: "assets/vishnu/vrindavan_2.jpg", title: "Keshav Dev Sanctum, Mathura", caption: "Sacred shrine inside the Mathura Krishna Janmabhoomi complex.", tag: "Mathura", credit: "Raghvendra Sharma (S raghu20)", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:God_Keshav_Dev_at_Keshav_Dev_Temple.JPG" },
        { src: "assets/vishnu/vrindavan_3.jpg", title: "Gateway Architecture, Mathura", caption: "Traditional pink sandstone facade rising inside Mathura's temple precinct.", tag: "Architecture", credit: "Diego Delso", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Mathura_Temple-Mathura-India0001.JPG" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Cradle of Krishna Along the Yamuna",
          duration: "2 min",
          script: "No landscape in India rings louder with Krishna's flute than Braj Mandal. Beginning at Keshav Dev and Shri Krishna Janmasthan in Mathura—where Krishna took midnight birth—the pilgrimage crosses twelve short kilometers to Vrindavan's winding lanes, ancient temples, and river ghats.",
          hi: { title: "मथुरा जन्मभूमि से वृंदावन कुंज", script: "ब्रज मंडल की धरती भगवान श्रीकृष्ण की बाल लीलाओं से स्पंदित है। मथुरा में केशवदेव व जन्मस्थान के दर्शन से आरंभ होकर यह यात्रा यमुना तीरे वृंदावन के मंदिरों और कुंजों तक पहुंचती है।" },
          mr: { title: "मथुरा जन्मभूमी ते वृंदावन कुंज", script: "यमुनेच्या तीरावर पसरलेली मथुरा आणि वृंदावन ही श्रीकृष्णांच्या बाललीलांची पावन भूमी आहे. मथुरेतील श्रीकृष्ण जन्मस्थान आणि वृंदावनातील प्राचीन मंदिरे भक्तांना भक्तीरसात न्हाऊ घालतात." }
        },
        {
          number: 2,
          title: "The Living Gaze of Banke Bihari",
          duration: "1 min",
          script: "Unlike grand royal darbars, Swami Haridas's Banke Bihari sanctuary treats the Lord as an endearing child. There is no harsh dawn bell, and priests draw a gentle silk curtain at intervals so the sweetness of Bihariji's glance rests playfully with devotees.",
          hi: { title: "बांके बिहारी की झांकी परंपरा", script: "स्वामी हरिदास के आराध्य श्री बांके बिहारी मंदिर में प्रभु को नन्हे बालक के समान लाड़ लड़ाया जाता है। यहाँ नियमित झांकी में परदा खुलता और बंद होता है, ताकि भक्त भाव-विभोर होकर दर्शन कर सकें।" },
          mr: { title: "बांके बिहारीची झांकी परंपरा", script: "स्वामी हरिदासांच्या बांके बिहारी मंदिरात प्रभूंची सेवा लाडक्या बालकाप्रमाणे केली जाते. येथे झांकीच्या रूपात काही क्षणांनी पडदा उघडला व बंद केला जातो, हा अनुभव अत्यंत अनोखा आहे." }
        }
      ]
    },
    {
      id: "jagannath",
      order: 9,
      name: "Shree Jagannath",
      subtitle: "Purushottama Kshetra • Puri Char Dham",
      city: "Puri",
      state: "Odisha",
      region: "East",
      lat: 19.8047,
      lon: 85.8180,
      labelOffset: [11, 4],
      stotramLine: "Śrī Jagannāthāya Namaḥ",
      architectureStyle: "Kalinga Rekha Deula & Pidha Deula (12th Century)",
      presidingDeityNote: "Wooden triadic forms of Lord Jagannath, Balabhadra & Subhadra on the Ratna Simhasana along the Bay of Bengal.",
      tagline: "The 65-meter Kalinga temple of the 'Lord of the Universe' famed for Mahaprasad and Rath Yatra.",
      historySummary: "Rising 65 meters above Puri in Odisha as the eastern Char Dham, Shree Jagannath Mandir was commissioned in its towering Kalinga form by King Anantavarman Chodaganga Deva in the 12th century CE. Inside the Singhadwara (Lion Gate) sits a miniature world of sacred kitchens, ancient festivals, and the unique neem-wood forms of Jagannath, Balabhadra, and Subhadra.",
      legendStory: "King Indradyumna of Avanti sought the blue sapphire Nilamadhava form of Vishnu, which vanished into the coastal sands before a divine voice guided the carving of the sacred Daru (neem-wood) murtis. Periodically during Nabakalebara (every 12–19 years), new murtis are crafted secretly from auspicious neem trees—symbolizing renewal and eternity.",
      historicalHighlights: [
        "Eastern anchor of India's Char Dham alongside Badrinath, Dwarka & Rameswaram.",
        "Ananda Bazaar hosts the world's largest traditional temple kitchen preparing earthen-pot Mahaprasad.",
        "Daily Chuna / Patitapabana flag atop the Nilachakra appears to flutter opposite wind currents.",
        "Annual Ashadha Shukla Dwitiya Rath Yatra draws immense devotion along Grand Road (Bada Danda)."
      ],
      abhishekAvailability: "COUNTER_ONLY",
      abhishekAvailabilityLabel: "Free Entry • Administered Trust",
      abhishekRituals: [
        "General Walk-In Darshan (Free)",
        "Ananda Bazaar Mahaprasad",
        "Hundi & Trust Seva Donations",
        "Seasonal Rath Yatra & Chandan Yatra"
      ],
      abhishekBookingUrl: "https://www.jagannath.in",
      abhishekNotice: "Darshan at Shree Jagannath Mandir is free. By long-standing traditional temple custom observed at Puri, non-Hindus may view the Nilachakra & Patitapabana from Singhadwara or the opposite Raghunandan Library terrace.",
      extraPortals: [
        { label: "Shree Jagannath Temple Admin", url: "https://www.jagannath.in", description: "Official rituals, flag timings, calendar & Bhakta Niwas info", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Official SJTA Bhakta Niwas complexes along Grand Road alongside Puri's sea-beach lodges.",
        properties: [
          "Nilachal & Gundicha Bhakta Niwas (SJTA)",
          "Niladri & Purushottam Bhakta Niwas",
          "OTDC Panthanivas (Marine Drive Seafront)"
        ],
        bookingPortalUrl: "https://www.jagannath.in",
        bookingLabel: "View SJTA Bhakta Niwas",
        approxTariff: "₹500 – ₹2,200 / night",
        checkInTips: "Apply early via SJTA portal for Bhakta Niwas; carry original ID and verify seasonal Rath Yatra closures."
      },
      liveDarshan: {
        status: "FESTIVAL_ONLY",
        label: "Rath Yatra Broadcasts",
        streamUrl: "https://www.jagannath.in",
        timingNote: "5:00 AM – 11:30 PM IST (specific Pahuda & Bhoga doors close temporarily)",
        channelNote: "No permanent sanctum live stream; Rath Yatra and Snana Purnima broadcast on Doordarshan & official channels."
      },
      travelGuide: {
        nearestAirport: "Biju Patnaik International Airport, Bhubaneswar (BBI, 60 km)",
        nearestRailway: "Puri (PURI, 2.5 km)",
        roadAccess: "1.5-hour coastal drive from Bhubaneswar via NH-316 passing Pipili & Konark turnoff.",
        bestSeason: "October to March (pleasant Bay of Bengal breeze; June–July for historic Rath Yatra)",
        darshanTimings: "5:00 AM – 11:30 PM (varies around Bhog & Sandhya Dhupa rituals)",
        aartiSchedule: "5:00 AM Mangala Alati • 11:00 AM Sakala Dhupa • 7:00 PM Sandhya Alati • 11:15 PM Bada Singhara",
        dressCode: "Modest traditional attire strongly advised (strictly enforced since recent temple reforms; no shorts/torn jeans). Phones, cameras, leather belts not permitted inside.",
        recommendedStayDays: "2 Days",
        nearbyPlaces: ["Gundicha Temple", "Puri Golden Beach", "Konark Sun Temple (35 km)", "Chilika Lake (Satapada, 50 km)"],
        pilgrimTips: [
          "Dine peacefully on clay-pot Mahaprasad inside Ananda Bazaar after darshan.",
          "Watch the daring climbing ritual each evening as servitors change the Patitapabana banner atop the Nilachakra.",
          "Note the traditional inner-shrine entry restriction applies strictly at Singhadwara."
        ]
      },
      heroImage: "assets/vishnu/jagannath_1.jpg",
      gallery: [
        { src: "assets/vishnu/jagannath_1.jpg", title: "Kalinga Shikhara & Nilachakra", caption: "Towering 65-meter Rekha Deula shikhara and crimson banners against the Puri sky.", tag: "Shikhara", credit: "Amartyabag", license: "CC BY-SA 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jagannath_Temple,_Puri.jpg" },
        { src: "assets/vishnu/jagannath_2.jpg", title: "Singhadwara Approach", caption: "Approach view of Shree Jagannath Temple complex in Puri.", tag: "Entrance", credit: "Omkar Avirup Mishra", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jagannath_Temple,Puri.jpg" },
        { src: "assets/vishnu/jagannath_3.jpg", title: "Meghnad Pacheri Wall", caption: "Historic Chahani Mandap along the outer stone perimeter of Shrimandir.", tag: "Wall", credit: "Prachites", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chahani_Mandap.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Lord of the Universe by the Eastern Sea",
          duration: "2 min",
          script: "Beside the golden sands of the Bay of Bengal stands Puri's towering twelfth-century Shrimandir, eastern pillar of India's Char Dham. Unlike stone icons elsewhere, Lord Jagannath, elder brother Balabhadra, and sister Subhadra shine in sacred painted neem wood—embracing devotees with wide, all-compassionate eyes.",
          hi: { title: "समुद्र तट पर महाप्रभु श्री जगन्नाथ", script: "बंगाल की खाड़ी के तट पर पुरी का बारहवीं सदी का श्रीमंदिर भारत के चार धामों का पूर्वी स्तंभ है। यहाँ नीम की पवित्र दारु लकड़ी से निर्मित भगवान जगन्नाथ, बलभद्र और सुभद्रा की त्रिमूर्ति करुणा से निहारती है।" },
          mr: { title: "पूर्व किनाऱ्यावरील श्री जगन्नाथ धाम", script: "बंगालच्या उपसागराकाठी पुरी येथील बाराव्या शतकातील श्रीमंदिर हे चारधामांपैकी पूर्व दिशेचे पवित्र स्थान आहे. येथे कडुनिंबाच्या लाकडापासून घडवलेल्या श्री जगन्नाथ, बलभद्र आणि सुभद्रा यांच्या मूर्ती अद्वितीय आहेत." }
        },
        {
          number: 2,
          title: "Ananda Bazaar & Patitapabana Flag",
          duration: "1 min",
          script: "Every afternoon inside Ananda Bazaar, thousands of earthen pots stacked one atop another over wood fires cook Mahaprasad blessed first for Goddess Vimala before sharing equally among pilgrims of every background. Overhead at sunset, temple servitors scale the soaring spire barefoot to unfurl a fresh Patitapabana flag.",
          hi: { title: "आनंद बाजार और महाप्रसाद परंपरा", script: "आनंद बाजार में लकड़ी के चूल्हों पर मिट्टी की हांडियों में महाप्रसाद पकाया जाता है और समभाव से सबमें बंटता है। सूर्यास्त के समय सेवक ऊंचे नीलचक्र पर चढ़कर नई ध्वजा फहराते हैं।" },
          mr: { title: "आनंद बाजार आणि महाप्रसाद परंपरा", script: "मंदिरातील आनंद बाजारात मातीच्या भांड्यांमध्ये बनवलेला महाप्रसाद सर्व भाविकांना समभावाने मिळतो. रोज संध्याकाळी मंदिर सेवक उंच नीलचक्रावर चढून नवीन ध्वज फडकावतात." }
        }
      ]
    },
    {
      id: "pandharpur",
      order: 10,
      name: "Shri Vitthal Rukmini",
      subtitle: "Pandhari • Soul of the Warkari Bhakti Tradition",
      city: "Pandharpur",
      state: "Maharashtra",
      region: "West",
      lat: 17.6740,
      lon: 75.3310,
      labelOffset: [12, 0],
      stotramLine: "Śrī Viṭṭhala Rukmiṇībhyaṁ Namaḥ",
      architectureStyle: "Yadava-Maratha Temple Stone Complex",
      presidingDeityNote: "Lord Panduranga standing with hands upon His waist atop a brick beside the Chandrabhaga river.",
      tagline: "The beloved Maharashtra riverside sanctuary of Warkari saints Dnyaneshwar, Namdev, and Tukaram.",
      historySummary: "Set beside the crescent-shaped Chandrabhaga (Bhima) river in Solapur district, Shri Vitthal Rukmini Mandir is the beating heart of Maharashtra's egalitarian Warkari movement. Rebuilt and expanded across the Yadava and Maratha eras, it uniquely allows every devotee—during non-rush regular hours—to bow directly at the sacred feet (Padsparsha Darshan) or behold Mukh Darshan.",
      legendStory: "Pleased by the selfless filial devotion of saint Pundalik toward his aging parents, Lord Vishnu arrived at his doorstep. Busy serving his parents, Pundalik pushed out a brick (Vita) and asked the Lord to wait standing upon it. Touched beyond measure, Vitthal ('One standing on a brick') stood patiently with hands resting on His hips—and still waits lovingly for every seeker today.",
      historicalHighlights: [
        "Center of Ashadhi & Kartiki Ekadashi Wari—one of the world's largest peaceful walking pilgrimages.",
        "Saints Sant Dnyaneshwar, Sant Namdev, Sant Eknath, Sant Tukaram & Sant Chokhamela sang their abhangas here.",
        "Separate shrine for Goddess Rakhumai (Rukmini) stands within the same historic precinct.",
        "Offers Padsparsha (feet-touching) and fast Mukh Darshan queues regulated by the state temple committee."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Online Free Pass + Paid Sevas",
      abhishekRituals: [
        "Mukh & Padsparsha Darshan (Free)",
        "Tulsi Archana Seva (₹700)",
        "Padya Pooja (₹5,000)",
        "Daily Vitthal / Rukmini Pooja (₹10k–₹25k)"
      ],
      abhishekBookingUrl: "https://online.vitthalrukminimandir.org.in",
      abhishekNotice: "General online darshan slots and Padsparsha passes are free; official sevas & rooms are booked solely at vitthalrukminimandir.org.",
      extraPortals: [
        { label: "Temple Samiti Official", url: "https://www.vitthalrukminimandir.org", description: "Live darshan stream, daily rituals, history & announcements", isOfficialTrust: true },
        { label: "Online Seva & Room Portal", url: "https://online.vitthalrukminimandir.org.in", description: "Free darshan slot, Bhakta Niwas & Tulsi Archana booking", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Official Bhakta Niwas complexes operated by Shri Vitthal Rukmini Mandir Samiti plus traditional Phad & Math stays.",
        properties: [
          "Shri Vitthal Rukmini Mandir Samiti Bhakta Niwas",
          "Sant Gajanan Maharaj Sansthan Bhakta Niwas (Pandharpur)",
          "MTDC Chandrabhaga Pilgrim Suites"
        ],
        bookingPortalUrl: "https://online.vitthalrukminimandir.org.in",
        bookingLabel: "Book Samiti Bhakta Niwas",
        approxTariff: "₹350 – ₹2,000 / night",
        checkInTips: "During Ashadhi & Kartiki Ekadashi, city roads turn pedestrian-only for Dindis; book rooms weeks prior."
      },
      liveDarshan: {
        status: "LIVE_24X7",
        label: "Live 24×7",
        streamUrl: "https://www.vitthalrukminimandir.org",
        timingNote: "24-hour festival cycles; regular darshan ~4:00 AM – 11:30 PM IST",
        channelNote: "Official live darshan stream embedded directly on vitthalrukminimandir.org."
      },
      travelGuide: {
        nearestAirport: "Pune Airport (PNQ, 210 km) • Kolhapur (KLH, 175 km)",
        nearestRailway: "Pandharpur (PVR, 2 km) • Kurduwadi Jn (KWV, 52 km)",
        roadAccess: "Smooth state highways from Pune (210 km), Solapur (75 km), and Tuljapur (115 km).",
        bestSeason: "October to February (Ashadhi in July & Kartiki in Oct–Nov feature unforgettable Wari spirit)",
        darshanTimings: "4:00 AM (Kakad Aarti) – 11:30 PM (Shejarati)",
        aartiSchedule: "4:30 AM Kakad • 11:00 AM Mahanivedya • 4:30 PM Poshakh • 7:00 PM Dhuparati • 11:15 PM Shejarati",
        dressCode: "Modest traditional or neat casual wear; avoid bulky bags in the Padsparsha queue.",
        recommendedStayDays: "1.5 Days",
        nearbyPlaces: ["Chandrabhaga Ghat & Pundalik Samadhi", "Sant Gajanan Maharaj Math", "Kaikadi Maharaj Math", "Vishnupad (seasonal)"],
        pilgrimTips: [
          "Pause near Sant Namdev Payari (the lowest entrance step) in tribute to Sant Namdev's deep humility.",
          "If short on time during peak weekends, use Mukh Darshan queue before visiting the Rukmini shrine.",
          "Cross gently to Chandrabhaga sands at sunrise when abhanga chants drift over the river."
        ]
      },
      heroImage: "assets/vishnu/pandharpur_3.jpg",
      gallery: [
        { src: "assets/vishnu/pandharpur_3.jpg", title: "Vithoba Temple Shikhara", caption: "Carved entrance and temple tower crowded joyfully with Warkari pilgrims.", tag: "Sanctuary", credit: "Udaykumar PR", license: "CC BY 3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pandharpur_2013_Aashad_-_panoramio_(9).jpg" },
        { src: "assets/vishnu/pandharpur_1.jpg", title: "Namdev Mahadwar Gate", caption: "Historic entrance pavilion leading into the Pandharpur temple complex.", tag: "Entrance", credit: "Parag Mahalley", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pandharpur_Vithoba_temple.jpg" },
        { src: "assets/vishnu/pandharpur_2.jpg", title: "Mandapam & Pilgrims", caption: "Devotees gathering near the temple precincts during Pandharpur yatra.", tag: "Yatra", credit: "A.Murali", license: "CC0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pandurang_vitthal_Temple,_Pandharpur,_Maharashtra_02.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Waiting on a Brick for Pundalik",
          duration: "2 min",
          script: "Beside the gentle curve of the Chandrabhaga river stands the spiritual capital of Maharashtra: Pandharpur. Here Lord Vitthal is not an unreachable emperor, but a loving mother-and-friend—'Vithu Mauli'—still standing atop a humble brick with hands resting on His waist ever since young Pundalik asked Him to wait while he served his aging parents.",
          hi: { title: "भक्त पुंडलिक और ईंट पर खड़े विठ्ठल", script: "चंद्रभागा नदी के पावन तट पर पंढरपुर में भगवान विठ्ठल एक प्रेमी माता 'विठू माऊली' के रूप में पूजे जाते हैं। माता-पिता की सेवा में लीन पुंडलिक द्वारा फेंकी गई ईंट पर भगवान आज भी कमर पर हाथ रखे प्रतीक्षा कर रहे हैं।" },
          mr: { title: "पुंडलिकाची वीट आणि विठू माऊली", script: "चंद्रभागा नदीच्या तीरावरील पंढरपूर हे महाराष्ट्राचे आध्यात्मिक माहेरघर आहे. आपल्या आई-वडिलांच्या सेवेत मग्न असलेल्या पुंडलिकाने दिलेली वीट स्वीकारून प्रभू कमरेवर हात ठेवून आजही भक्तांची वाट पाहत उभे आहेत." }
        },
        {
          number: 2,
          title: "The Warkari Footsteps",
          duration: "1 min",
          script: "Every Ashadhi and Kartiki Ekadashi, hundreds of thousands walk weeks across Maharashtra singing Dnyaneshwar's and Tukaram's abhangas with saffron flags and clashing tal cymbals. At Namdev Payari, the very first step of the main gate, pilgrims touch their foreheads where saint Namdev prayed to become the dust beneath devotees' feet.",
          hi: { title: "वारकरी संतों की पावन वारी", script: "आषाढ़ी और कार्तिकी एकादशी पर लाखों वारकरी ज्ञानदेव और तुकाराम के अभंग गाते हुए पैदल पंढरपुर आते हैं। मुख्य द्वार की नामदेव पायरी पर संत नामदेव ने भक्तों के चरणों की धूल बनने की प्रार्थना की थी।" },
          mr: { title: "संत नामदेव पायरी आणि पावन वारी", script: "आषाढी आणि कार्तिकी एकादशीला लाखो वारकरी ज्ञानोबा-तुकारामांचा गजर करत पंढरीला येतात. महाद्वारातील नामदेव पायरीवर मस्तक टेकवूनच प्रत्येक भाविक विठुरायाच्या दर्शनासाठी आत पाऊल ठेवतो." }
        }
      ]
    },
    {
      id: "udupi",
      order: 11,
      name: "Udupi Sri Krishna Matha",
      subtitle: "Kanakana Kindi • Seat of Dvaita Philosophy",
      city: "Udupi",
      state: "Karnataka",
      region: "South",
      lat: 13.3409,
      lon: 74.7525,
      labelOffset: [-12, 0],
      stotramLine: "Śrī Uḍupi Kṛṣṇāya Namaḥ",
      architectureStyle: "Tuluva Wooden Slope-Roofed Matha & Car Street",
      presidingDeityNote: "Enchanting Bala Krishna holding churning rod & rope, uniquely beheld through the nine-holed silver Kanakana Kindi window.",
      tagline: "Coastal Karnataka's Dvaita shrine where pilgrims peer through Kanakana Kindi's golden nine-holed window.",
      historySummary: "Founded in the 13th century CE by philosopher-saint Sri Madhvacharya along Karnataka's Konkan-Tuluva coast, Udupi Sri Krishna Matha is renowned globally for its living Paryaya system—where eight surrounding Ashta Mathas rotate temple stewardship every two years. Inside stands Madhvacharya's churning-stick-wielding Krishna, famously turning westward for ardent devotee Kanakadasa.",
      legendStory: "Madhvacharya rescued a sunken merchant ship off Malpe beach and refused gold, choosing only three lumps of sacred Gopi Chandan clay—one of which broke open to reveal an exquisite Saligrama image of infant Krishna sculpted by Vishwakarma. Centuries later, barred by social orthodoxy from entering, saint Kanakadasa sang outside the rear wall until the idol miraculously turned round to grant him darshan through a small crack—today's Kanakana Kindi.",
      historicalHighlights: [
        "Sacred locus of Sri Madhvacharya's Dvaita Vedanta philosophy and Haridasa saints like Purandaradasa & Kanakadasa.",
        "Iconic silver-plated Navagraha / Kanakana Kindi nine-holed viewing window.",
        "Famous noon Anna Prasada serves thousands of free wholesome meals daily on banana leaves.",
        "Car Street (Ratha Beedi) hosts evening golden & silver chariot festivals."
      ],
      abhishekAvailability: "COUNTER_ONLY",
      abhishekAvailabilityLabel: "Free Darshan • Ashta Matha Office",
      abhishekRituals: [
        "Kanakana Kindi & General Darshan (Free)",
        "Noon Anna Prasada Bhojana (Free)",
        "Annadanam & Tulabharam Sevas",
        "Evening Chariot Seva (Ratha Beedi)"
      ],
      abhishekBookingUrl: "https://shrikrishnamatha.org",
      abhishekNotice: "General darshan and Annaprasada meals are completely free. Specific poojas and yatri accommodations are coordinated directly via the reigning Paryaya Matha office.",
      extraPortals: [
        { label: "Shri Krishna Matha Official", url: "https://shrikrishnamatha.org", description: "Official Paryaya info, timings, heritage & Matha links", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Vadiraja, Vasanta Mahal & Ashta Matha pilgrim choultry rooms around Car Street.",
        properties: [
          "Paryaya Matha Yatri Nivas & Geetha Mandir Stays",
          "Ashta Matha Guest Quarters (around Ratha Beedi)",
          "Udupi Town Lodges (walkable to Matha)"
        ],
        bookingPortalUrl: "https://shrikrishnamatha.org",
        bookingLabel: "View Official Matha Stays",
        approxTariff: "₹400 – ₹2,000 / night",
        checkInTips: "Stay near Car Street to attend early 5:00 AM Nirmalya & evening chariot processions effortlessly."
      },
      liveDarshan: {
        status: "SEASONAL",
        label: "Paryaya Streams",
        streamUrl: "https://shrikrishnamatha.org",
        timingNote: "5:00 AM – 9:30 PM IST (nearly continuous)",
        channelNote: "Festival & Paryaya streams announced on shrikrishnamatha.org and the reigning Paryaya Matha portal."
      },
      travelGuide: {
        nearestAirport: "Mangaluru International Airport (IXE, 58 km)",
        nearestRailway: "Udupi (UD, 4 km along Konkan Railway)",
        roadAccess: "1-hour scenic drive north of Mangaluru along NH-66 between Western Ghats and Arabian Sea.",
        bestSeason: "October to February (cool coastal climate; biennial Jan Paryaya & Krishna Janmashtami)",
        darshanTimings: "5:00 AM – 9:30 PM daily",
        aartiSchedule: "5:00 AM Nirmalya • 8:00 AM Mahapooja • 12:30 PM Anna Prasada • 7:00 PM Deepa & Chariot",
        dressCode: "Traditional modest attire (men enter inner sanctum zone shirtless / traditional upper cloth in certain zones).",
        recommendedStayDays: "1.5 Days",
        nearbyPlaces: ["Anantheshwara & Chandramouleshwara Temples", "Malpe Beach & St. Mary's Island (6 km)", "Kollur Mookambika (75 km)"],
        pilgrimTips: [
          "First glance through the nine-holed silver Kanakana Kindi from the exterior before entering inside.",
          "Experience the serene afternoon Anna Prasada dining hall serving warm Udupi sattvic cuisine.",
          "Visit ancient Anantheshwara Temple across the courtyard where Madhvacharya discoursed."
        ]
      },
      heroImage: "assets/vishnu/udupi_1.jpg",
      gallery: [
        { src: "assets/vishnu/udupi_1.jpg", title: "Udupi Sri Krishna Matha", caption: "Traditional tiled roof gopuram and Madhva Sarovara tank along Car Street.", tag: "Matha", credit: "Ashok Prabhakaran from Chennai, India", license: "CC BY-SA 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Udupi_Sri_Krishna_Matha_Temple.jpg" },
        { src: "assets/vishnu/udupi_2.jpg", title: "Car Street Courtyard", caption: "Pilgrims gathering beneath the carved entrance tower of Udupi Matha.", tag: "Courtyard", credit: "Arun k01", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shri_krishna_matha_udupi.jpg" },
        { src: "assets/vishnu/udupi_3.jpg", title: "Ratha Beedi Chariot", caption: "Ceremonial wooden temple chariot parked beside the Udupi Matha facade.", tag: "Chariot", credit: "Starstuffseyyon", license: "CC BY-SA 4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Udupi_Krishna_Temple_with_Chariot.jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "Kanakana Kindi & the Turned Idol",
          duration: "2 min",
          script: "In peaceful Udupi near the Karnataka coast, pilgrims first approach not the front door—but a small nine-holed golden window in the western wall called Kanakana Kindi. Centuries ago, when poet-saint Kanakadasa stood outside singing in longing, Lord Krishna miraculously turned inside the sanctum to face west through this very window, proving devotion knows no barriers.",
          hi: { title: "कनकन किंडी और करुणामय उडुपी कृष्ण", script: "कर्नाटक के उडुपी में माधवाचार्य द्वारा स्थापित श्रीकृष्ण मठ में भक्त पहले बाहर बनी नौ छिद्रों वाली 'कनकन किंडी' खिड़की से दर्शन करते हैं। संत कनकदास की अनन्य भक्ति पर प्रभु की मूर्ति स्वयं पश्चिम की ओर घूम गई थी।" },
          mr: { title: "कनकन किंडी आणि उडुपी श्रीकृष्ण मठ", script: "कर्नाटकच्या उडुपी येथील मध्वाचार्य स्थापित श्रीकृष्ण मठात भाविक प्रथम 'कनकन किंडी' या नऊ छिद्रांच्या खिडकीतून दर्शन घेतात. संत कनकदासांच्या निस्सीम भक्तीमुळे प्रत्यक्ष श्रीकृष्णांची मूर्ती पश्चिमेकडे वळली होती." }
        },
        {
          number: 2,
          title: "Ashta Mathas & Afternoon Bhojana",
          duration: "1 min",
          script: "Around Car Street, eight historic monasteries trade stewardship every two years in the grand Paryaya ceremony. Every afternoon, visitors share warm sattvic Udupi dishes served serenely on banana leaves inside the Matha's vast Anna Prasada hall.",
          hi: { title: "अष्ट मठ पर्याय और अन्न प्रसाद", script: "रथ मार्ग के चारों ओर स्थित आठ मठ हर दो वर्ष में पर्याय उत्सव के साथ सेवा का दायित्व संभालते हैं। दोपहर में हजारों श्रद्धालु केले के पत्तों पर सात्विक अन्न प्रसाद ग्रहण करते हैं।" },
          mr: { title: "अष्टमठ पर्याय आणि अन्नप्रसाद", script: "येथील आठ मठ दर दोन वर्षांनी पर्याय महोत्सवात मंदिर सेवेची जबाबदारी स्वीकारतात. दुपारी हजारो भाविकांसाठी केळीच्या पानावर सात्विक अन्नप्रसाद दिला जातो." }
        }
      ]
    },
    {
      id: "nathdwara",
      order: 12,
      name: "Shrinathji Haveli",
      subtitle: "Govardhan Giridhari • Pushtimarg Peetha",
      city: "Nathdwara",
      state: "Rajasthan",
      region: "West",
      lat: 24.9277,
      lon: 73.8213,
      labelOffset: [-11, -6],
      stotramLine: "Śrī Govardhana Nāthāya Namaḥ",
      architectureStyle: "Mewar Haveli Sanctuary (Whitewashed Palace Shrine)",
      presidingDeityNote: "Black marble seven-year-old Shrinathji lifting Mount Govardhan with left arm raised, cared for in eight daily Jhaankis.",
      tagline: "Rajasthan's joyous white haveli where infant Krishna of Govardhan dwells in music, Pichwai art, and eight seasonal darshans.",
      historySummary: "Set amid the Aravalli hills beside the Banas river 48 km north of Udaipur, Nathdwara ('Gateway to the Lord') is the supreme seat of Vallabhacharya's Pushtimarg tradition. Rather than a soaring stone shikhara, the shrine takes the form of Nanda Maharaja's affectionate residential mansion—a living Haveli filled with classical haveli sangeet, silk shringar, and vibrant Pichwai cloth paintings.",
      legendStory: "Originally self-manifested atop Govardhan Hill in Braj as Krishna lifting the mountain with His little finger, the sacred murti journeyed westward during 1670–1672 CE under Goswami priests. When the royal chariot wheel sank firmly into the red earth of Sinhad village in Mewar, Maharana Raj Singh declared the Lord had chosen this valley, founding Nathdwara.",
      historicalHighlights: [
        "Built like a warm home (Haveli) rather than an austere fortress temple; Shrinathji is served as a living child.",
        "Daily worship unfolds across eight brief Jhaankis (Mangala through Shayan), each with unique music, attire & bhog.",
        "World capital of hand-painted Pichwai textiles and silver filigree artisan craft.",
        "Closest pairing with nearby Eklingji (Kailashpuri) and Haldighati in Mewar."
      ],
      abhishekAvailability: "ONLINE_OFFICIAL",
      abhishekAvailabilityLabel: "Temple Board Portal",
      abhishekRituals: [
        "Eight Daily Jhaanki Darshans (Free)",
        "Manorath & Gaushala Seva",
        "Haveli Bhog & Chhappan Bhog",
        "Annakut / Sharad Purnima Festivals"
      ],
      abhishekBookingUrl: "https://nathdwaratemple.org",
      abhishekNotice: "General Jhaanki darshans are free (strictly organized by queue intervals). Verify exact daily Jhaanki opening slots, Manorath & room booking strictly on nathdwaratemple.org.",
      extraPortals: [
        { label: "Nathdwara Temple Board Official", url: "https://nathdwaratemple.org", description: "Official daily 8-Jhanki timings, rooms & Manorath booking", isOfficialTrust: true }
      ],
      bhaktanivas: {
        summary: "Modern Temple Board guest houses (Dharamshalas & Suites) minutes from Lal Bagh and temple gates.",
        properties: [
          "New Cottage & Damodar Dham (Temple Board)",
          "Vithalesh Bhavan & Gokul Lodge",
          "Udaipur–Nathdwara Highway Heritage Resorts"
        ],
        bookingPortalUrl: "https://nathdwaratemple.org",
        bookingLabel: "Book Temple Board Rooms",
        approxTariff: "₹500 – ₹3,000 / night",
        checkInTips: "Stay near the temple market to walk easily to early Mangala and Shringar Jhaankis without traffic."
      },
      liveDarshan: {
        status: "FESTIVAL_ONLY",
        label: "Official Schedules Only",
        streamUrl: "https://nathdwaratemple.org",
        timingNote: "8 brief daily Jhaankis spanning ~5:30 AM – 7:30 PM IST (exact windows shift daily by season)",
        channelNote: "Sanctum photography & live cameras are prohibited inside the Haveli; official timings update daily on nathdwaratemple.org."
      },
      travelGuide: {
        nearestAirport: "Maharana Pratap Airport, Udaipur (UDR, 58 km)",
        nearestRailway: "Mavli Jn (MVJ, 28 km) • Udaipur City (UDZ, 48 km)",
        roadAccess: "1-hour four-lane highway drive north of Udaipur along NH-58.",
        bestSeason: "October to March (Diwali Annakut, Sharad Purnima & vibrant Holi)",
        darshanTimings: "8 seasonal Jhaankis (Mangala, Shringar, Gwal, Rajbhog, Utthapan, Bhog, Sandhya, Shayan) lasting 20–60 mins each",
        aartiSchedule: "~5:30 AM Mangala • ~7:15 AM Shringar • ~11:15 AM Rajbhog • ~5:15 PM Sandhya • ~6:30 PM Shayan (check daily board)",
        dressCode: "Modest traditional or clean respectful wear; men & women enter via separate inner queues during busy Jhaankis. No cameras/phones inside.",
        recommendedStayDays: "1.5 Days",
        nearbyPlaces: ["Eklingji Mahadev (24 km)", "Haldighati Museum (18 km)", "Statue of Belief (Vishwas Swaroopam)", "Kumbhalgarh Fort (50 km)"],
        pilgrimTips: [
          "Check exact daily Jhaanki opening minutes on the official nathdwaratemple.org board because each window closes promptly.",
          "Try traditional Nathdwara milk thandai, dry-fruit prasadam & Pichwai art studios in the bazaar.",
          "Arrive at least 30 minutes before Rajbhog or Sandhya Jhaanki gates open."
        ]
      },
      heroImage: "assets/vishnu/nathdwara_1.jpg",
      gallery: [
        { src: "assets/vishnu/nathdwara_1.jpg", title: "Sacred Shrinathji Tradition", caption: "Historic devotional artwork honoring Shrinathji lifting Mount Govardhan at Nathdwara.", tag: "Heritage", credit: "Wikimedia Commons Public Domain", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nathdwara_srinathji.jpg" },
        { src: "assets/vishnu/nathdwara_2.jpg", title: "Festive Shringar Pichwai", caption: "Classical Nathdwara school Pichwai depicting Shrinathji's celebratory Pushtimarg shringar.", tag: "Pichwai", credit: "Nathdwara Painter", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shrinathji_Vitthalanath_Birthday_Shringar.jpg" },
        { src: "assets/vishnu/nathdwara_3.jpg", title: "Classical Nathdwara Art", caption: "Museum-preserved Nathdwara painting celebrating Pushtimarg bhakti traditions.", tag: "Art", credit: "Jean-Pierre Dalbéra", license: "CC BY 2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Shrinathji_Nathdwara_Pushtimarg_Krishna_jouant_de_la_fl%C3%BBte_(Mus%C3%A9e_Guimet,_Paris).jpg" }
      ],
      audioChapters: [
        {
          number: 1,
          title: "A Chariot Wheel in Mewar's Red Earth",
          duration: "2 min",
          script: "Hidden behind whitewashed Mewar lanes north of Udaipur stands Nanda's House—the Shrinathji Haveli of Nathdwara. In 1672, when the sacred image of Govardhan Giridhari travelled from Braj to safety, the chariot wheel sank firmly into Sinhad village here, signaling that the Lord chose to dwell amid Rajasthan's Aravalli hills.",
          hi: { title: "मेवाड़ की हवेली में श्रीनाथजी का आगमन", script: "उदयपुर से उत्तर में बनास नदी के पास नाथद्वारा की श्वेत हवेली पुष्टिमार्ग का हृदय है। सन 1672 में ब्रज से पधारते समय जब रथ का पहिया सिंहाड़ गांव में थम गया, तब यहीं गिरिधर श्रीनाथजी विराजमान हो गए।" },
          mr: { title: "मेवाडच्या हवेलीत श्रीनाथजींचे वास्तव्य", script: "उदयपूरजवळील नाथद्वारा येथील श्रीनाथजी हवेली हे पुष्टिमार्गाचे प्रमुख केंद्र आहे. १६७२ मध्ये ब्रजमधून येताना रथाचे चाक येथे थांबले आणि प्रभूंनी अरावलीच्या या भूमीत वास केला." }
        },
        {
          number: 2,
          title: "Eight Jhaankis & Living Home Devotion",
          duration: "1 min",
          script: "Unlike temples ringing with continuous bells, Nathdwara follows the loving rhythm of a child's day across eight brief Jhaanki viewings—waking gently at Mangala, dressing at Shringar, mid-day Rajbhog, and cozy dusk Shayan—accompanied by classical Dhrupad Haveli music and priceless Pichwai paintings.",
          hi: { title: "आठ झांकियां और हवेली संगीत", script: "यहाँ मंगला, श्रृंगार, ग्वाल, राजभोग, उत्थापन, भोग, संध्या और शयन—इन आठ झांकियों के रूप में बालकृष्ण की स्नेहभरी सेवा होती है। पिछवाई कला और हवेली संगीत इस धाम की अनुपम पहचान हैं।" },
          mr: { title: "आठ झांकी आणि हवेली संगीत", script: "नाथद्वारात मंगला ते शयन अशा आठ झांक्यांच्या माध्यमातून बालकृष्णाची लाडकी सेवा केली जाते. पिछवाई चित्रकला आणि हवेली संगीत हे येथील जिवंत वैभव आहे." }
        }
      ]
    }
  ],

  sevaGuide: {
    sanskritHeading: "महाविष्णु सेवा — सुप्रभातम् • तिरुमञ्जनम् • सहस्रनाम • कल्याणोत्सवम्",
    invocationQuote: {
      sanskrit: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
      transliteration: "Patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati | Tad ahaṁ bhaktyupahṛtam aśnāmi prayatātmanaḥ ||",
      meaning: "Whosoever offers to Me with devotion a leaf (Tulasi), a flower, a fruit, or water — that offering of pure devotion I gladly accept.",
      source: "Śrīmad Bhagavad Gītā 9.26 (Mahābhārata, Bhīṣma Parva)"
    },
    sevas: [
      {
        id: "suprabhatam",
        badge: "Dawn Awakening • Āgamic Daily",
        name: "Suprabhatam & Nirmalya",
        sanskrit: "सुप्रभातम् एवं निर्माल्य",
        duration: "30 – 60 mins (Pre-dawn)",
        highlights: [
          "Gentle waking chant before the closed golden sanctum doors with flute or Veena accompaniment.",
          "First unadorned view of the Lord (Nirmalya / Viswaroopa) before elaborate silks and crowns.",
          "Famous Sri Venkateswara Suprabhatam composed by Prativadi Bhayankara Annangaracharya (15th c.)."
        ],
        reference: "Observed in Vaikhānasa & Pāñcarātra Āgama daily cycles across Tirumala, Srirangam, Guruvayur, Padmanabhaswamy & Udupi."
      },
      {
        id: "tirumanjanam",
        badge: "Sacred Snāna • Cleansing",
        name: "Tirumanjanam / Abhisheka",
        sanskrit: "तिरुमञ्जनम् / महाभिषेकः",
        duration: "45 – 90 mins",
        highlights: [
          "Vedic Purusha Sukta, Narayana Sukta & Sri Sukta chanted during consecrated liquid bathing.",
          "Offerings include Gangajal/river water, milk, curd, honey, saffron, sandal paste (Chandan) & turmeric.",
          "Celebrated as Maha Abhishek at Badrinath, Tailabhishekam at Guruvayur, and Friday Tirumanjanam at Tirumala."
        ],
        reference: "Purusha Sūkta (Ṛgveda 10.90) & Padma Purāṇa / Śrīmad Bhāgavatam 11.27 Arcanā Vidhi."
      },
      {
        id: "sahasranama",
        badge: "Nāma Saṅkīrtana • Tulasi",
        name: "Vishnu Sahasranama & Archana",
        sanskrit: "विष्णु सहस्रनाम एवं तुलसी अर्चना",
        duration: "30 – 60 mins",
        highlights: [
          "Chanting the 1,000 sacred names of Lord Vishnu while offering fresh green Tulasi leaves.",
          "Taught directly by Grandsire Bhishma to Yudhishthira on the battlefield of Kurukshetra.",
          "Paired regionally with Divya Prabandham Tamil verses or Marathi Haripath."
        ],
        reference: "Mahābhārata, Anuśāsana Parva, Chapter 149 (Viṣṇu Sahasranāma Stotra)."
      },
      {
        id: "kalyanotsavam",
        badge: "Celestial Marriage • Vrata",
        name: "Kalyanotsavam & Ekadashi",
        sanskrit: "कल्याणोत्सवम् एवं एकादशी व्रत",
        duration: "1 – 2 hours",
        highlights: [
          "Sacred celebration of Sri Devi, Bhu Devi & Lord Vishnu's celestial wedding symbolizing cosmic harmony.",
          "Performed for family harmony, gratitude, and collective welfare across South Indian & Vaishnava temples.",
          "Followed on Shukla & Krishna Ekadashi with fasting, vigil, and Harikatha chanting."
        ],
        reference: "Bhaviṣyottara Purāṇa (Śrīnivāsa Kalyāṇa), Skanda Purāṇa & Vaikunta Ekādaśī Mahātmya."
      }
    ],
    references: [
      {
        textName: "Ṛgveda & Yajurveda — Puruṣa & Nārāyaṇa Sūkta",
        citation: "Ṛgveda 10.90 • Taittirīya Āraṇyaka 10.13",
        category: "Vedic Śruti",
        detail: "Foundational Vedic hymns recited during sacred Tirumanjanam (Abhisheka) and morning temple worship across Vaishnava shrines."
      },
      {
        textName: "Mahābhārata — Śrī Viṣṇu Sahasranāma",
        citation: "Anuśāsana Parva, Ch. 149 (Bhīṣma–Yudhiṣṭhira)",
        category: "Itihāsa & Stotra",
        detail: "Declares contemplative chanting of the Thousand Names (Sahasranama) with pure devotion to be the highest, most accessible spiritual discipline."
      },
      {
        textName: "Śrīmad Bhāgavata Purāṇa",
        citation: "Skandha 11, Chapter 27 (Kriyā-Yoga / Arcanā Vidhi)",
        category: "Mahāpurāṇa",
        detail: "Lord Krishna personally explains to Uddhava the temple & household worship procedures, sacred substances (Tulasi, sandalwood), and inner humility."
      },
      {
        textName: "Vaikhānasa & Pāñcarātra Āgamas",
        citation: "Marīci Saṁhitā, Padma Saṁhitā & Nalayira Divya Prabandham",
        category: "Āgama & Bhakti",
        detail: "Governs temple architecture, sanctum orientation, six daily worship hours, and Tamil Alvar hymns chanted at Tirumala & Srirangam."
      }
    ],
    offerings: [
      { name: "Tulasi Dal & Mala", sanskrit: "तुलसी दल", symbol: "Sacred Botanical Leaf", benefit: "Dearest offering to Lord Vishnu & Krishna; symbolizes purity, surrender, and devotion." },
      { name: "Chandan & Kasturi", sanskrit: "चन्दन लेप", symbol: "Cooling Sandalwood", benefit: "Applied gently to the Lord's forehead and feet (Shringar), radiating peace and serenity." },
      { name: "Palpayasam & Makhan Mishri", sanskrit: "नैवेद्यम्", symbol: "Temple Naivedyam", benefit: "Sweet milk-rice pudding (Kerala/South) or fresh butter-sugar offered lovingly as bhog." },
      { name: "Ghee Nanda Deepam", sanskrit: "नन्द दीपम्", symbol: "Pure Cow Ghee Lamp", benefit: "Keeps oil lamps glowing around the sanctum (Neyvilakku at Guruvayur & Pandharpur)." }
    ],
    templeFees: [
      {
        id: "tirupati",
        name: "Tirupati Balaji (TTD)",
        cityState: "Tirumala, Andhra Pradesh",
        trustName: "Tirumala Tirupati Devasthanams",
        bookingMode: "Online Portal (e-Dip / SED)",
        modeKey: "online",
        darshanEntry: "Free (Sarva) • ₹300 (Special Entry SED)",
        specialPuja: "₹120 Suprabhatam (e-Dip) • ₹200 Sahasra Deepalankara",
        majorSeva: "₹1,000 Kalyanotsavam (couple) • ₹500 Archana/Thomala (e-Dip)",
        notes: "Book strictly on ttdevasthanams.ap.gov.in 3 months ahead. Free Sarva Darshan tokens issued on-site at Tirupati counters.",
        officialUrl: "https://ttdevasthanams.ap.gov.in",
        officialLabel: "TTD Official"
      },
      {
        id: "srirangam",
        name: "Sri Ranganathaswamy",
        cityState: "Srirangam, Tamil Nadu",
        trustName: "TN HR&CE Srirangam Devasthanam",
        bookingMode: "Online & Counter",
        modeKey: "online",
        darshanEntry: "Free General • ₹50 Special Entry (Thayar ₹10)",
        specialPuja: "₹200 Viswaroopa Seva (6:00 AM) • ₹250 Quick Darshan",
        majorSeva: "Festival & Vahana sponsorship via HR&CE office",
        notes: "Official tickets available on srirangamranganathar.hrce.tn.gov.in and at temple ticket booths inside the complex.",
        officialUrl: "https://srirangamranganathar.hrce.tn.gov.in",
        officialLabel: "TN HR&CE"
      },
      {
        id: "padmanabhaswamy",
        name: "Sree Padmanabhaswamy",
        cityState: "Thiruvananthapuram, Kerala",
        trustName: "Sree Padmanabhaswamy Temple Trust",
        bookingMode: "Online + Counter",
        modeKey: "online",
        darshanEntry: "Free General • ₹150–₹180 Special / Suvarna Pass",
        specialPuja: "₹20–₹30 Archana • ₹4,000 Nirmalyam–Usha Pooja",
        majorSeva: "₹25,000 Udayastamana Pooja (full-day ritual)",
        notes: "Traditional dress mandatory. Special passes and Vazhipadu booking available on spst.in and East Fort counter.",
        officialUrl: "https://spst.in",
        officialLabel: "SPST Official"
      },
      {
        id: "guruvayur",
        name: "Guruvayur Sree Krishna",
        cityState: "Guruvayur, Kerala",
        trustName: "Guruvayur Devaswom Board",
        bookingMode: "Online Virtual Queue + Vazhipadu",
        modeKey: "online",
        darshanEntry: "Free (Virtual Queue) • ₹1,000 Neyvilakku Special",
        specialPuja: "₹20–₹80 Pushpanjali • ₹60–₹120 Palpayasam • ₹100–₹300 Choroonu",
        majorSeva: "₹20,000–₹30,000 Udayasthamana Pooja (advance waitlist)",
        notes: "Book free Virtual Queue and official Vazhipadu offerings at guruvayurdevaswom.in.",
        officialUrl: "https://guruvayurdevaswom.in",
        officialLabel: "Devaswom"
      },
      {
        id: "badrinath",
        name: "Badrinath Dham",
        cityState: "Chamoli, Uttarakhand",
        trustName: "Badrinath-Kedarnath Temple Committee (BKTC)",
        bookingMode: "Online + Yatra Reg (Seasonal)",
        modeKey: "online",
        darshanEntry: "Free General (Mandatory free Yatra Registration)",
        specialPuja: "₹1,001 Vishnu Sahasranama • ₹501–₹901 Kapoor/Swaran Aarti",
        majorSeva: "₹5,500 Maha Abhishek • ₹5,300 Abhishek • ₹5,001 Shayan Aarti",
        notes: "Open ~May–November. Book pujas on badrinath-kedarnath.gov.in and register free on registrationandtouristcare.uk.gov.in.",
        officialUrl: "https://badrinath-kedarnath.gov.in",
        officialLabel: "BKTC Official"
      },
      {
        id: "ayodhya",
        name: "Shri Ram Janmabhoomi",
        cityState: "Ayodhya, Uttar Pradesh",
        trustName: "Shri Ram Janmabhoomi Teerth Kshetra",
        bookingMode: "100% Free Official Online",
        modeKey: "online",
        darshanEntry: "₹0 Free (General & Sugam Darshan both free)",
        specialPuja: "₹0 Free Shringar & Shayan Aarti Passes (Aadhaar slot)",
        majorSeva: "Trust accepts voluntary donations only — ZERO ticket cost",
        notes: "Never pay touts or commercial websites; Sugam Darshan and Aarti passes cost ₹0 strictly at online.srjbtkshetra.org.",
        officialUrl: "https://online.srjbtkshetra.org",
        officialLabel: "Free Trust Pass"
      },
      {
        id: "dwarkadhish",
        name: "Dwarkadhish Jagat Mandir",
        cityState: "Dwarka, Gujarat",
        trustName: "Dwarkadhish Temple Committee",
        bookingMode: "Free Walk-In • On-Site Queue",
        modeKey: "onsite",
        darshanEntry: "Free Walk-In (no VIP online pass)",
        specialPuja: "No online commercial puja portal — voluntary Bhog/Hundi",
        majorSeva: "52-Gaj Dhwaja (Flag) Manorath booked via official waiting list",
        notes: "Walk in directly via Swarga Dwara steps; consult the official temple office at Dwarka for Dhwaja Manorath waitlist.",
        officialUrl: "https://dwarkadhishtemple.org",
        officialLabel: "Temple Portal"
      },
      {
        id: "vrindavan",
        name: "Mathura & Vrindavan",
        cityState: "Mathura–Vrindavan, UP",
        trustName: "Banke Bihari Trust / Janmasthan / ISKCON",
        bookingMode: "Free Walk-In • On-Site",
        modeKey: "onsite",
        darshanEntry: "Free Walk-In (Zero official online VIP ticket)",
        specialPuja: "Seasonal Jhaanki & Phool Bangla offerings via temple office",
        majorSeva: "Chhappan Bhog & Anna Dana coordinated directly with temple offices",
        notes: "Beware unauthorized paid VIP tour offers around narrow Vrindavan streets; verify timings on bihariji.org.",
        officialUrl: "https://www.bihariji.org",
        officialLabel: "Bihariji Info"
      },
      {
        id: "jagannath",
        name: "Shree Jagannath",
        cityState: "Puri, Odisha",
        trustName: "Shree Jagannath Temple Administration (SJTA)",
        bookingMode: "Free Walk-In • SJTA",
        modeKey: "onsite",
        darshanEntry: "Free Walk-In (inner entry by traditional shrine custom)",
        specialPuja: "Ananda Bazaar Mahaprasad & Flag Seva arranged officially",
        majorSeva: "Bhitara Darshan & Hundi offerings governed by SJTA",
        notes: "No paid online VIP queues; abide strictly by Puri dress code and Singhadwara security norms.",
        officialUrl: "https://www.jagannath.in",
        officialLabel: "SJTA Official"
      },
      {
        id: "pandharpur",
        name: "Shri Vitthal Rukmini",
        cityState: "Pandharpur, Maharashtra",
        trustName: "Shri Vitthal Rukmini Mandir Samiti",
        bookingMode: "Online Portal + Free Slot",
        modeKey: "online",
        darshanEntry: "Free (Walk-In & Online e-Pass for Padsparsha)",
        specialPuja: "₹700 Tulsi Archana • ₹5,000 Padya Pooja",
        majorSeva: "₹10,000 Daily Rukmini Pooja • ₹25,000 Daily Vitthal Pooja",
        notes: "Online seva, room and free darshan bookings operate officially at online.vitthalrukminimandir.org.in.",
        officialUrl: "https://online.vitthalrukminimandir.org.in",
        officialLabel: "Samiti Portal"
      },
      {
        id: "udupi",
        name: "Udupi Sri Krishna Matha",
        cityState: "Udupi, Karnataka",
        trustName: "Reigning Paryaya Ashta Matha",
        bookingMode: "Free Walk-In • Matha Counter",
        modeKey: "onsite",
        darshanEntry: "Free Darshan & Noon Anna Prasada (Daily Meals)",
        specialPuja: "Customary Archana, Tulabharam & Annadanam receipts at counter",
        majorSeva: "Evening Ratha Seva / Utsava coordinated at reigning Matha office",
        notes: "Stewardship rotates among the eight Ashta Mathas every 2 years; inquire directly at Car Street office.",
        officialUrl: "https://shrikrishnamatha.org",
        officialLabel: "Matha Official"
      },
      {
        id: "nathdwara",
        name: "Shrinathji Haveli",
        cityState: "Nathdwara, Rajasthan",
        trustName: "Nathdwara Temple Board",
        bookingMode: "Official Board Portal + On-Site",
        modeKey: "online",
        darshanEntry: "Free 8 Daily Jhaankis (timed queue windows)",
        specialPuja: "Official Bhog, Gaushala & Manorath seva receipts via Board",
        majorSeva: "Manorath & Annakut sponsorships reserved via Nathdwara Board",
        notes: "Confirm shifting daily Jhaanki times and official room/Manorath bookings strictly on nathdwaratemple.org.",
        officialUrl: "https://nathdwaratemple.org",
        officialLabel: "Board Official"
      }
    ]
  }
};
