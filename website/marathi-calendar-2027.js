(function () {
  "use strict";

  // Verified 2027 Maharashtra / Amanta Panchang (Kalnirnay-style) festival & vrat dataset.
  // Note: Local sunrise/moonrise can shift a vrat by a few minutes across cities; always confirm with local Panchang.
  const MONTHS = [
    { index: 0, en: "January", mr: "जानेवारी", panchangMr: "पौष – माघ", shaka: "शके १९४८" },
    { index: 1, en: "February", mr: "फेब्रुवारी", panchangMr: "माघ – फाल्गुन", shaka: "शके १९४८" },
    { index: 2, en: "March", mr: "मार्च", panchangMr: "फाल्गुन", shaka: "शके १९४८" },
    { index: 3, en: "April", mr: "एप्रिल", panchangMr: "चैत्र", shaka: "शके १९४९" },
    { index: 4, en: "May", mr: "मे", panchangMr: "वैशाख", shaka: "शके १९४९" },
    { index: 5, en: "June", mr: "जून", panchangMr: "ज्येष्ठ", shaka: "शके १९४९" },
    { index: 6, en: "July", mr: "जुलै", panchangMr: "आषाढ", shaka: "शके १९४९" },
    { index: 7, en: "August", mr: "ऑगस्ट", panchangMr: "श्रावण", shaka: "शके १९४९" },
    { index: 8, en: "September", mr: "सप्टेंबर", panchangMr: "भाद्रपद", shaka: "शके १९४९" },
    { index: 9, en: "October", mr: "ऑक्टोबर", panchangMr: "आश्विन", shaka: "शके १९४९" },
    { index: 10, en: "November", mr: "नोव्हेंबर", panchangMr: "कार्तिक", shaka: "शके १९४९" },
    { index: 11, en: "December", mr: "डिसेंबर", panchangMr: "मार्गशीर्ष – पौष", shaka: "शके १९४९" }
  ];

  // Categories map directly to profile reminder checkboxes:
  // mahashivaratri | navratri | ganeshChaturthi | ekadashi | shravan | marathiMajor
  const EVENTS = [
    // January 2027
    { date: "2027-01-03", title: "Saphala Ekadashi", titleMr: "सफला एकादशी", tithi: "Margashirsha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Fasting & Vishnu Sahasranama recitation." },
    { date: "2027-01-15", title: "Makar Sankranti", titleMr: "मकर संक्रांत", tithi: "Uttarayan Punya Kaal", category: "marathiMajor", importance: "major", desc: "Til-gul exchange, Surya worship & sacred snan." },
    { date: "2027-01-18", title: "Pausha Putrada Ekadashi", titleMr: "पौष पुत्रदा एकादशी", tithi: "Pausha Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred Vaishnava Ekadashi fast (Smarta date)." },
    { date: "2027-01-25", title: "Lambodara Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (लंबोदर)", tithi: "Pausha Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Fast from sunrise until moonrise; recite Atharvashirsha." },

    // February 2027
    { date: "2027-02-02", title: "Shattila Ekadashi", titleMr: "षटतिला एकादशी", tithi: "Pausha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Offering sesame (til) and devotion to Lord Vishnu." },
    { date: "2027-02-17", title: "Jaya Ekadashi", titleMr: "जया एकादशी", tithi: "Magha Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Magha Shukla Ekadashi vrata & prayers." },
    { date: "2027-02-19", title: "Chhatrapati Shivaji Maharaj Jayanti", titleMr: "छत्रपती शिवाजी महाराज जयंती", tithi: "Official State Date", category: "marathiMajor", importance: "major", desc: "Celebrating the birth anniversary of Hindavi Swarajya founder." },
    { date: "2027-02-24", title: "Dwijapriya Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (द्विजप्रिय)", tithi: "Magha Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Ganapati fast concluding with moonrise darshan." },

    // March 2027
    { date: "2027-03-04", title: "Vijaya Ekadashi", titleMr: "विजया एकादशी", tithi: "Magha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Fasting dedicated to Sri Rama and Lord Vishnu." },
    { date: "2027-03-06", title: "Maha Shivaratri", titleMr: "महाशिवरात्री", tithi: "Magha Krishna Chaturdashi", category: "mahashivaratri", importance: "major", desc: "Great Night of Lord Shiva — fasting, night vigil & Rudrabhishek." },
    { date: "2027-03-18", title: "Amalaki Ekadashi", titleMr: "आमलकी एकादशी", tithi: "Phalguna Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Worship of Amla tree and Lord Vishnu before Holi." },
    { date: "2027-03-21", title: "Holika Dahan (Shimga)", titleMr: "होलिका दहन (शिमगा)", tithi: "Phalguna Purnima", category: "marathiMajor", importance: "major", desc: "Sacred bonfire celebrating victory of devotion and goodness." },
    { date: "2027-03-22", title: "Dhulivandan (Holi)", titleMr: "धुलीवंदन / होळी", tithi: "Phalguna Krishna Pratipada", category: "marathiMajor", importance: "major", desc: "Joyful festival of spring colors and togetherness." },
    { date: "2027-03-25", title: "Sankashti Chaturthi & Shiv Jayanti (Tithi)", titleMr: "संकष्टी चतुर्थी व शिवजयंती (तिथी)", tithi: "Phalguna Krishna Tritiya/Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Sankashti fast; Phalgun Vadya Tritiya marks Shiv Jayanti by Tithi." },

    // April 2027
    { date: "2027-04-02", title: "Papamochani Ekadashi", titleMr: "पापमोचनी एकादशी", tithi: "Phalguna Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Ekadashi fasting & Vishnu bhakti." },
    { date: "2027-04-07", title: "Gudi Padwa (Marathi New Year) & Chaitra Navratri", titleMr: "गुढीपाडवा व चैत्र नवरात्र प्रारंभ", tithi: "Chaitra Shukla Pratipada (शके १९४९)", category: "marathiMajor", importance: "major", desc: "Marathi New Year — raising the Gudi & beginning of Chaitra Navratri." },
    { date: "2027-04-07", title: "Chaitra Navratri Begins", titleMr: "चैत्र नवरात्र घटस्थापना", tithi: "Chaitra Shukla Pratipada", category: "navratri", importance: "major", desc: "Nine sacred days of Adi Parashakti worship culminating in Ram Navami." },
    { date: "2027-04-15", title: "Ram Navami", titleMr: "श्रीराम नवमी", tithi: "Chaitra Shukla Navami", category: "marathiMajor", importance: "major", desc: "Birth anniversary of Bhagwan Shri Ram; conclusion of Chaitra Navratri." },
    { date: "2027-04-17", title: "Kamada Ekadashi", titleMr: "कामदा एकादशी", tithi: "Chaitra Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "First Shukla Ekadashi of the Marathi New Year." },
    { date: "2027-04-20", title: "Hanuman Jayanti", titleMr: "हनुमान जयंती", tithi: "Chaitra Purnima", category: "marathiMajor", importance: "major", desc: "Birth celebration of Lord Hanuman — recite Hanuman Chalisa." },
    { date: "2027-04-24", title: "Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी", tithi: "Chaitra Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Ganapati fast concluding after moonrise." },

    // May 2027
    { date: "2027-05-02", title: "Varuthini Ekadashi", titleMr: "वरुथिनी एकादशी", tithi: "Chaitra Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Vaishnava fast dedicated to Lord Varaha / Vishnu." },
    { date: "2027-05-09", title: "Akshaya Tritiya", titleMr: "अक्षय्य तृतीया", tithi: "Vaishakha Shukla Tritiya", category: "marathiMajor", importance: "major", desc: "One of the Sade Teen Muhurtas — auspicious day for charity & devotion." },
    { date: "2027-05-16", title: "Mohini Ekadashi", titleMr: "मोहिनी एकादशी", tithi: "Vaishakha Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Vaishakha Shukla Ekadashi vrata." },
    { date: "2027-05-23", title: "Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी", tithi: "Vaishakha Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Evening moonrise puja & Sankashti fast." },

    // June 2027
    { date: "2027-06-01", title: "Apara Ekadashi", titleMr: "अपरा एकादशी", tithi: "Vaishakha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Ekadashi fasting & bhajan." },
    { date: "2027-06-14", title: "Nirjala Ekadashi", titleMr: "निर्जला एकादशी", tithi: "Jyeshtha Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Most sacred annual Ekadashi (Smarta date; Vaishnava June 15)." },
    { date: "2027-06-18", title: "Vat Purnima", titleMr: "वटपौर्णिमा", tithi: "Jyeshtha Purnima", category: "marathiMajor", importance: "major", desc: "Sacred Maharashtra vrata worshipping the Banyan tree (Savitri-Satyavan)." },
    { date: "2027-06-22", title: "Angarki Sankashti Chaturthi ★", titleMr: "अंगारकी संकष्टी चतुर्थी ★", tithi: "Jyeshtha Krishna Chaturthi (Tuesday)", category: "ganeshChaturthi", importance: "major", desc: "Highly auspicious Tuesday Sankashti Chaturthi — special Ganapati darshan." },
    { date: "2027-06-30", title: "Yogini Ekadashi", titleMr: "योगिनी एकादशी", tithi: "Jyeshtha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred Ekadashi vrata before Ashadhi." },

    // July 2027
    { date: "2027-07-14", title: "Ashadhi Ekadashi (Devshayani)", titleMr: "आषाढी एकादशी (देवशयनी)", tithi: "Ashadha Shukla Ekadashi", category: "ekadashi", importance: "major", desc: "Grand Pandharpur Wari conclusion & beginning of Chaturmas." },
    { date: "2027-07-18", title: "Guru Purnima", titleMr: "गुरुपौर्णिमा", tithi: "Ashadha Purnima", category: "marathiMajor", importance: "major", desc: "Vyasa Purnima — honoring spiritual gurus and teachers." },
    { date: "2027-07-22", title: "Gajanana Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (गजानन)", tithi: "Ashadha Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Ganapati fast concluding after moonrise." },
    { date: "2027-07-29", title: "Kamika Ekadashi", titleMr: "कामिका एकादशी", tithi: "Ashadha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Smarta Kamika Ekadashi (Vaishnava July 30)." },

    // August 2027 (Sacred Maharashtra Shravan Maas!)
    { date: "2027-08-03", title: "Shravan Maas Begins (Maharashtra)", titleMr: "श्रावण मास प्रारंभ", tithi: "Shravana Shukla Pratipada (Amanta)", category: "shravan", importance: "major", desc: "Most sacred month for Lord Shiva worship, Abhishek & fasting." },
    { date: "2027-08-06", title: "Nag Panchami", titleMr: "नागपंचमी", tithi: "Shravana Shukla Panchami", category: "marathiMajor", importance: "major", desc: "Traditional reverence for serpent deities and nature." },
    { date: "2027-08-09", title: "1st Shravan Somwar", titleMr: "पहिला श्रावण सोमवार", tithi: "Shravana Shukla Ashtami", category: "shravan", importance: "major", desc: "Shiva Abhishek, Shivamuth & Jyotirlinga stotra chanting." },
    { date: "2027-08-12", title: "Shravana Putrada Ekadashi", titleMr: "श्रावण पुत्रदा एकादशी", tithi: "Shravana Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred Shravan Ekadashi fast dedicated to Lord Vishnu." },
    { date: "2027-08-16", title: "2nd Shravan Somwar", titleMr: "दुसरा श्रावण सोमवार", tithi: "Shravana Shukla Chaturdashi", category: "shravan", importance: "major", desc: "Second Monday fast & Rudrabhishek of Lord Shiva." },
    { date: "2027-08-17", title: "Narali Purnima & Raksha Bandhan", titleMr: "नारळी पौर्णिमा व रक्षाबंधन", tithi: "Shravana Purnima", category: "marathiMajor", importance: "major", desc: "Coastal offering of coconuts to Varuna & celebration of sibling bond." },
    { date: "2027-08-20", title: "Heramba Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (हेरंब)", tithi: "Shravana Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Sacred Shravan Sankashti fast." },
    { date: "2027-08-23", title: "3rd Shravan Somwar", titleMr: "तिसरा श्रावण सोमवार", tithi: "Shravana Krishna Shashthi", category: "shravan", importance: "major", desc: "Third Shravan Monday fasting & Bilva offering." },
    { date: "2027-08-25", title: "Gokulashtami (Krishna Janmashtami)", titleMr: "गोकुळाष्टमी (श्रीकृष्ण जन्माष्टमी)", tithi: "Shravana Krishna Ashtami", category: "marathiMajor", importance: "major", desc: "Birth celebration of Bhagwan Shri Krishna & Dahi Handi." },
    { date: "2027-08-28", title: "Aja Ekadashi", titleMr: "अजा एकादशी", tithi: "Shravana Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Ekadashi fasting in Shravan Krishna paksha." },
    { date: "2027-08-30", title: "4th Shravan Somwar", titleMr: "चौथा श्रावण सोमवार", tithi: "Shravana Krishna Trayodashi", category: "shravan", importance: "major", desc: "Final Shravan Monday fast & Shiva archana." },

    // September 2027
    { date: "2027-09-04", title: "Ganesh Chaturthi (Vinayaka)", titleMr: "श्री गणेश चतुर्थी", tithi: "Bhadrapada Shukla Chaturthi", category: "ganeshChaturthi", importance: "major", desc: "Grand arrival of Bappa — Pranapratishtha, Modak & Atharvashirsha." },
    { date: "2027-09-11", title: "Parivartini Ekadashi", titleMr: "परिवर्तिनी एकादशी", tithi: "Bhadrapada Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Vaishnava fast marking Lord Vishnu's turning posture." },
    { date: "2027-09-14", title: "Anant Chaturdashi (Ganpati Visarjan)", titleMr: "अनंत चतुर्दशी (गणेश विसर्जन)", tithi: "Bhadrapada Shukla Chaturdashi", category: "ganeshChaturthi", importance: "major", desc: "Conclusion of 10-day Ganeshotsav — Ganpati Bappa Morya!" },
    { date: "2027-09-19", title: "Vighnaraja Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (विघ्नराज)", tithi: "Bhadrapada Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Sankashti Chaturthi fast." },
    { date: "2027-09-26", title: "Indira Ekadashi", titleMr: "इंदिरा एकादशी", tithi: "Bhadrapada Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred Pitrupaksha Ekadashi for ancestors and peace." },
    { date: "2027-09-30", title: "Sharad Navratri Begins (Ghatasthapana)", titleMr: "शारदीय नवरात्र प्रारंभ (घटस्थापना)", tithi: "Ashwin Shukla Pratipada", category: "navratri", importance: "major", desc: "Nine sacred nights of Devi Durga, Mahalakshmi, Tulja Bhavani & Renuka Mata." },

    // October 2027
    { date: "2027-10-09", title: "Dasara (Vijayadashami)", titleMr: "दसरा (विजयादशमी)", tithi: "Ashwin Shukla Dashami", category: "marathiMajor", importance: "major", desc: "One of the Sade Teen Muhurtas — exchanging Apta leaves ('sona')." },
    { date: "2027-10-09", title: "Vijayadashami — Navratri Culmination", titleMr: "विजयादशमी (नवरात्र समाप्ती)", tithi: "Ashwin Shukla Dashami", category: "navratri", importance: "major", desc: "Simollanghan and triumph of Adi Shakti." },
    { date: "2027-10-11", title: "Papankusha Ekadashi", titleMr: "पापांकुशा एकादशी", tithi: "Ashwin Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Ekadashi fasting & Vishnu Sahasranama." },
    { date: "2027-10-14", title: "Kojagiri Purnima", titleMr: "कोजागिरी पौर्णिमा", tithi: "Ashwin Shukla Purnima", category: "marathiMajor", importance: "major", desc: "Sharad Purnima — moonlit prayers to Devi Lakshmi & spiced milk." },
    { date: "2027-10-18", title: "Vakratunda Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (वक्रतुंड)", tithi: "Ashwin Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Ganapati fast concluding after moonrise." },
    { date: "2027-10-26", title: "Rama Ekadashi", titleMr: "रमा एकादशी", tithi: "Ashwin Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred Ekadashi just before Diwali." },
    { date: "2027-10-27", title: "Dhanteras (Dhantrayodashi)", titleMr: "धनत्रयोदशी (धनतेरस)", tithi: "Ashwin Krishna Trayodashi", category: "marathiMajor", importance: "major", desc: "Beginning of Deepotsav — prayers to Lord Dhanvantari & Lakshmi." },
    { date: "2027-10-28", title: "Naraka Chaturdashi", titleMr: "नरक चतुर्दशी (अभ्यंगस्नान)", tithi: "Ashwin Krishna Chaturdashi", category: "marathiMajor", importance: "major", desc: "Traditional pre-dawn Abhyanga Snan & lighting of lamps." },
    { date: "2027-10-29", title: "Diwali — Lakshmi Puja", titleMr: "दिवाळी — लक्ष्मीपूजन", tithi: "Ashwin Amavasya", category: "marathiMajor", importance: "major", desc: "Festival of Lights — welcoming Devi Mahalakshmi with diyas & devotion." },
    { date: "2027-10-30", title: "Diwali Padwa (Bali Pratipada)", titleMr: "दिवाळी पाडवा (बलिप्रतिपदा)", tithi: "Kartik Shukla Pratipada", category: "marathiMajor", importance: "major", desc: "One of the Sade Teen Muhurtas — celebrating auspicious new beginnings." },
    { date: "2027-10-31", title: "Bhau Beej (Yamadvitiya)", titleMr: "भाऊबीज", tithi: "Kartik Shukla Dwitiya", category: "marathiMajor", importance: "major", desc: "Celebration of love and protection between brothers and sisters." },

    // November 2027
    { date: "2027-11-10", title: "Kartiki Ekadashi (Prabodhini)", titleMr: "कार्तिकी एकादशी (प्रबोधिनी)", tithi: "Kartik Shukla Ekadashi", category: "ekadashi", importance: "major", desc: "Grand Kartiki Wari in Pandharpur & end of Chaturmas." },
    { date: "2027-11-11", title: "Tulsi Vivah", titleMr: "तुळशी विवाह", tithi: "Kartik Shukla Dwadashi", category: "marathiMajor", importance: "major", desc: "Sacred ceremonial wedding of Tulsi Devi with Lord Shaligram / Vishnu." },
    { date: "2027-11-17", title: "Ganadhipa Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (गणाधिप)", tithi: "Kartik Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Monthly Ganapati fast concluding after moonrise." },
    { date: "2027-11-24", title: "Utpanna Ekadashi", titleMr: "उत्पन्ना एकादशी", tithi: "Kartik Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Commemorating the manifestation of Ekadashi Devi." },

    // December 2027
    { date: "2027-12-09", title: "Mokshada Ekadashi (Gita Jayanti)", titleMr: "मोक्षदा एकादशी (गीता जयंती)", tithi: "Margashirsha Shukla Ekadashi", category: "ekadashi", importance: "vrat", desc: "Sacred day of the Bhagavad Gita's revelation." },
    { date: "2027-12-13", title: "Datta Jayanti", titleMr: "श्री दत्त जयंती", tithi: "Margashirsha Purnima", category: "marathiMajor", importance: "major", desc: "Birth celebration of Bhagwan Dattatreya across Maharashtra." },
    { date: "2027-12-16", title: "Akhuratha Sankashti Chaturthi", titleMr: "संकष्टी चतुर्थी (अखुरथ)", tithi: "Margashirsha Krishna Chaturthi", category: "ganeshChaturthi", importance: "sankashti", desc: "Final Sankashti Chaturthi of 2027." },
    { date: "2027-12-23", title: "Saphala Ekadashi", titleMr: "सफला एकादशी", tithi: "Margashirsha Krishna Ekadashi", category: "ekadashi", importance: "vrat", desc: "Final Ekadashi of 2027 — Vishnu bhakti & fasting." }
  ];

  window.MARATHI_CALENDAR_2027 = {
    year: 2027,
    label: "Kalnirnay-style Marathi Panchang 2027 (Amanta • Maharashtra)",
    months: MONTHS,
    events: EVENTS
  };
})();
