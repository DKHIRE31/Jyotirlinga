(function () {
  "use strict";

  const SITE_LANG_KEY = "adhyatma_site_lang_v1";
  const SUPPORTED = ["en", "hi", "mr"];

  const savedLang = (() => {
    try {
      const v = localStorage.getItem(SITE_LANG_KEY);
      return SUPPORTED.includes(v) ? v : "en";
    } catch {
      return "en";
    }
  })();

  let currentLang = savedLang;
  let gtLoaded = false;
  let gtLoading = false;
  let observer = null;
  let applyTimer = null;
  const originalTextMap = new WeakMap();
  const originalAttrMap = new WeakMap();

  // Exact handcrafted translations for UI chrome, landing page, navigation,
  // forms, hero banners, modal tabs, Courses, Account, and common labels.
  // Keys MUST match exact trimmed English source strings.
  const DICT = {
    hi: {
      // Brand & Primary Navigation
      "journey seeking Lord": "प्रभु की खोज की यात्रा",
      "Home": "होम",
      "About Us": "हमारे बारे में",
      "Temples": "मंदिर",
      "Ashtavinayak & 25 Vinayaka Shrines": "अष्टविनायक व 25 विनायक तीर्थ",
      "12 Dwadasha Jyotirlingas": "12 द्वादश ज्योतिर्लिंग",
      "26 Vaishnava Sanctuaries": "26 वैष्णव तीर्थ",
      "25 Shakti Pīṭhas & Devi Temples": "25 शक्तिपीठ व देवी मंदिर",
      "Ganapati": "गणपति",
      "Mahadev": "महादेव",
      "Mahavishnu": "महाविष्णु",
      "Shakti": "शक्ति",
      "Adhyatma": "अध्यात्म",
      "Courses": "पाठ्यक्रम",
      "Login": "लॉगिन",
      "Profile": "प्रोफ़ाइल",
      "Account": "खाता",

      // Subnavigations
      "Bhakti": "भक्ति",
      "Explore": "खोजें",
      "Map": "मानचित्र",
      "Rudrabhishek": "रुद्राभिषेक",
      "Astrology": "ज्योतिष",
      "Stotras": "स्तोत्र",
      "Live & Audio": "लाइव व ऑडियो",
      "Yatra Planner": "यात्रा योजना",
      "Seva & Darshan": "सेवा व दर्शन",
      "Seva & Puja": "सेवा व पूजा",
      "Shakti Puja": "शक्ति पूजा",
      "Live & Timings": "लाइव व समय",
      "Devi Puja": "देवी पूजा",
      "Ashtavinayak": "अष्टविनायक",
      "Ganesh Puja": "गणेश पूजा",
      "Live & Stories": "लाइव व कथाएँ",
      "English (IN)": "अंग्रेज़ी (IN)",
      "Speed: 1×": "गति: 1×",

      // Hero Banners
      "Mahadev • Dwadasha Jyotirlinga": "महादेव • द्वादश ज्योतिर्लिंग",
      "Twelve Pillars": "अनंत प्रकाश के",
      "of Eternal Light": "बारह पावन स्तंभ",
      "Complete history, travel guides, verified official Abhishek & Bhaktanivas booking portals, Live Darshan links, narrated audio guides, photo galleries, and interactive road trip planning across India.": "पूरा इतिहास, यात्रा मार्गदर्शिका, सत्यापित अधिकृत अभिषेक व भक्तनिवास बुकिंग पोर्टल, लाइव दर्शन लिंक, कथात्मक ऑडियो मार्गदर्शिका, फ़ोटो गैलरी और इंटरैक्टिव भारत यात्रा योजना।",
      "● Live Darshan & Audio": "● लाइव दर्शन व ऑडियो",
      "⌖ Interactive India Map": "⌖ इंटरैक्टिव भारत मानचित्र",
      "Mahavishnu • Pan-India Vaishnava Sanctuaries": "महाविष्णु • अखिल भारतीय वैष्णव तीर्थ",
      "Twenty-Six Sanctuaries": "दिव्य कृपा के",
      "of Divine Grace": "छब्बीस पावन तीर्थ",
      "Verified heritage guides across India — Tirupati Balaji, Ayodhya, Dwarka, Sree Padmanabhaswamy, Badrinath, Puri, Vrindavan, Srirangam, Kanchipuram, Kumbakonam, Ahobilam, Belur, Orchha, Gaya, Hajo & more — with trust portals, seva fees, maps & yatra planning.": "भारत भर के सत्यापित मंदिर मार्गदर्शन — तिरुपति बालाजी, अयोध्या, द्वारका, पद्मनाभस्वामी, बद्रीनाथ, पुरी, वृंदावन, श्रीरंगम, कांचीपुरम, कुंभकोणम, अहोबिलम, बेलूर, ओरछा, गया, हाजो व अन्य — ट्रस्ट पोर्टल, सेवा शुल्क, मानचित्र और यात्रा योजना सहित।",
      "● Live & Timings": "● लाइव व समय",
      "Shakti • Maha Shakti Pīṭhas & Devi Sanctuaries": "शक्ति • महाशक्तिपीठ व देवी मंदिर",
      "Twenty-Five Sanctuaries": "ब्रह्मांडीय शक्ति के",
      "of Cosmic Shakti": "पच्चीस पावन तीर्थ",
      "Comprehensive Devi guides across India — Kamakhya, Vaishno Devi, Kalighat, Dakshineswar, Vindhyachal, Himachal, Maharashtra 3½ Pīṭhas, Gujarat, MP & South India — with official portals, puja guides, maps & route planning.": "भारत भर के विस्तृत देवी मार्गदर्शन — कामाख्या, वैष्णो देवी, कालीघाट, दक्षिणेश्वर, विंध्याचल, हिमाचल, महाराष्ट्र साढ़े तीन शक्तिपीठ, गुजरात, मध्य प्रदेश व दक्षिण भारत — अधिकृत पोर्टल, पूजा विधि, मानचित्र और मार्ग योजना सहित।",
      "Ganapati • Ashtavinayak & Pan-India Vinayaka Tīrthas": "गणपति • अष्टविनायक व अखिल भारतीय विनायक तीर्थ",
      "of Prathama-Pūjya": "प्रथम-पूज्य के पच्चीस तीर्थ",
      "✦ Ashtavinayak Yatra": "✦ अष्टविनायक यात्रा",
      "Sacred Spiritual Atlas of India": "भारत का पवित्र आध्यात्मिक एटलस",
      "India’s sacred temples, stotras, spiritual wisdom, guided courses, and personal yatra planning — all in one peaceful place.": "भारत के पवित्र मंदिर, स्तोत्र, आध्यात्मिक ज्ञान, मार्गदर्शित पाठ्यक्रम और व्यक्तिगत यात्रा योजना — सब कुछ एक ही शांत स्थान पर।",
      "Explore Courses →": "पाठ्यक्रम देखें →",
      "Login & Yatra Dashboard →": "लॉगिन व यात्रा डैशबोर्ड →",
      "Ganapati →": "गणपति →",
      "Mahadev →": "महादेव →",
      "Mahavishnu →": "महाविष्णु →",
      "Shakti →": "शक्ति →",
      "Adhyatma →": "अध्यात्म →",

      "Twelve Sacred Shrines of Lord Shiva": "भगवान शिव के बारह पवित्र ज्योतिर्लिंग",
      "Explore the Dwadasha Jyotirlingas across India — heritage, timings, verified portals, Rudrabhishek, astrology, stotras, and calm Tanpura audio guides.": "भारत भर के द्वादश ज्योतिर्लिंगों का अन्वेषण करें — इतिहास, समय, अधिकृत पोर्टल, रुद्राभिषेक, ज्योतिष, स्तोत्र और शांत तानपुरा ऑडियो मार्गदर्शिकाएँ।",
      "Twenty-Six Sacred Vaishnava Shrines": "छब्बीस पवित्र वैष्णव तीर्थ",
      "Explore 26 revered temples of Lord Vishnu, Rama, Krishna & Narasimha across India with timings, official seva portals, stotras, and audio stories.": "भगवान विष्णु, राम, कृष्ण और नरसिंह के 26 पवित्र मंदिरों के समय, अधिकृत सेवा पोर्टल, स्तोत्र और ऑडियो कथाएँ जानें।",
      "Twenty-Five Sacred Shakti Pīṭhas & Devi Temples": "पच्चीस पवित्र शक्तिपीठ और देवी मंदिर",
      "Explore India’s revered shrines of Adi Parashakti — verified trust portals, Navratri traditions, stotras, maps, and serene audio guides.": "आदि पराशक्ति के पूजनीय मंदिरों को जानें — अधिकृत ट्रस्ट पोर्टल, नवरात्रि परंपराएँ, स्तोत्र, मानचित्र और शांत ऑडियो मार्गदर्शिकाएँ।",
      "Twenty-Five Sacred Ganapati Sanctuaries": "पच्चीस पवित्र गणपति मंदिर",
      "Complete Maharashtra Ashtavinayak Parikrama plus iconic pan-India Ganapati temples — Siddhivinayak Mumbai, Dagdusheth Pune, Ganpatipule, Ujjain, Khajrana, Ranthambore, Kanipakam, Pillayarpatti, Trichy Rockfort, Idagunji, Madhur & Gangtok Ganesh Tok.": "संपूर्ण महाराष्ट्र अष्टविनायक परिक्रमा एवं भारत के प्रसिद्ध गणपति मंदिर — सिद्धिविनायक मुंबई, दगडूशेठ पुणे, गणपतिपुले, उज्जैन, खजराना, रणथंभौर, कानिपकम, पिल्लैयारपट्टी, त्रिची रॉकफोर्ट, इडागुंजी, मधुर व गंगटोक गणेश टोक।",

      // Landing page highlights & bento grid
      "Sacred Shrines": "पवित्र तीर्थ",
      "Four Traditions": "चार परंपराएँ",
      "Original Stotras": "मूल स्तोत्र",
      "Devanagari & English": "देवनागरी व अंग्रेज़ी",
      "Guided Courses": "मार्गदर्शित पाठ्यक्रम",
      "Chanting to Yatra": "मंत्रोच्चार से यात्रा तक",
      "Yatra Account": "यात्रा खाता",
      "Progress & Favorites": "प्रगति व पसंदीदा",
      "Everything on अध्यात्म": "अध्यात्म पर सब कुछ",
      "88 Shrines": "88 तीर्थ",
      "Sacred Temples": "पवित्र मंदिर",
      "Verified trust portals, timings, and travel guides across India.": "पूरे भारत के अधिकृत ट्रस्ट पोर्टल, दर्शन समय और यात्रा मार्गदर्शिकाएँ।",
      "Vishnu": "विष्णु",
      "Adhyatma & Bhakti": "अध्यात्म व भक्ति",
      "Inner wisdom and all nine forms of Nava Vidha Bhakti.": "आंतरिक ज्ञान और नवविधा भक्ति के सभी नौ स्वरूप।",
      "Sacred Stotras": "पवित्र स्तोत्र",
      "Original Sanskrit hymns with meanings, copy, and favorites.": "अर्थ, कॉपी और पसंदीदा सुविधा सहित मूल संस्कृत स्तोत्र।",
      "Learning Studio": "अध्ययन केंद्र",
      "Stotra chanting, Sanskrit, temple history, yatra prep & sadhana.": "स्तोत्र पठन, संस्कृत, मंदिर इतिहास, यात्रा तैयारी और साधना।",
      "View Courses →": "पाठ्यक्रम देखें →",
      "Atlas & Audio": "एटलस व ऑडियो",
      "Maps & Tanpura Audio": "मानचित्र व तानपुरा ऑडियो",
      "Clean India maps, Ashtavinayak route & trilingual audio stories.": "स्वच्छ भारत मानचित्र, अष्टविनायक मार्ग और त्रिभाषी ऑडियो कथाएँ।",
      "Maps": "मानचित्र",
      "Audio": "ऑडियो",
      "Personal Dashboard": "व्यक्तिगत डैशबोर्ड",
      "Account & Yatra Sync": "खाता व यात्रा सिंक",
      "Track visited shrines, saved stotras, audio resume & reminders.": "दर्शन किए तीर्थ, सहेजे गए स्तोत्र, ऑडियो रिज़्यूम और अनुस्मारक।",
      "Open Dashboard →": "डैशबोर्ड खोलें →",

      // Compact About & Contact
      "An Independent Spiritual Guide for India": "भारत के लिए एक स्वतंत्र आध्यात्मिक मार्गदर्शिका",
      "✓ Verified Official Trust Links": "✓ सत्यापित अधिकृत ट्रस्ट लिंक",
      "✦ Educational & Independent": "✦ शैक्षणिक व स्वतंत्र",
      "♪ English • हिन्दी • मराठी": "♪ अंग्रेज़ी • हिन्दी • मराठी",
      "Reach Out to Us": "हमसे संपर्क करें",
      "Questions, Corrections & Suggestions": "प्रश्न, सुधार एवं सुझाव",
      "Have a question about a temple guide, spotted an outdated timing or portal link, or want to suggest a sacred place to add? Send us a note and our team will get back to you.": "क्या आपके पास किसी मंदिर मार्गदर्शिका के बारे में प्रश्न है, कोई पुराना समय या लिंक मिला है, या कोई पवित्र स्थान सुझाना चाहते हैं? हमें संदेश भेजें, हमारी टीम शीघ्र उत्तर देगी।",
      "Your Name": "आपका नाम",
      "Your Email": "आपका ईमेल",
      "Topic": "विषय",
      "Message": "संदेश",
      "Send Message": "संदेश भेजें",
      "General Question": "सामान्य प्रश्न",
      "Temple Information Correction": "मंदिर जानकारी में सुधार",
      "Official Portal Link Update": "अधिकृत पोर्टल लिंक अपडेट",
      "Suggest a Sacred Place": "पवित्र स्थान सुझाएँ",
      "Feedback & Appreciation": "प्रतिक्रिया व सराहना",
      "Course Inquiry & Early Access": "पाठ्यक्रम पूछताछ व पूर्व पंजीकरण",

      // Filters, Cards & Modals
      "All": "सभी",
      "West": "पश्चिम",
      "Central": "मध्य",
      "North": "उत्तर",
      "Northeast": "पूर्वोत्तर",
      "South": "दक्षिण",
      "East": "पूर्व",
      "Overview": "परिचय",
      "Travel & Stay": "यात्रा व ठहरना",
      "Booking & Live": "बुकिंग व लाइव",
      "Audio & Gallery": "ऑडियो व गैलरी",
      "Navigate in Google Maps": "Google Maps में मार्ग देखें",
      "Add to Road Trip": "यात्रा योजना में जोड़ें",
      "☆ Save": "☆ सहेजें",
      "★ Saved": "★ सहेजा गया",
      "☆ Save Favorite": "☆ पसंदीदा में सहेजें",
      "Copy Stotra": "स्तोत्र कॉपी करें",
      "Both": "दोनों",
      "English": "अंग्रेज़ी",
      "Watch Official Live Darshan ↗": "अधिकृत लाइव दर्शन देखें ↗",
      "Open Official Live / Portal ↗": "अधिकृत लाइव / पोर्टल खोलें ↗",
      "← Prev": "← पिछला",
      "Next →": "अगला →",
      "The Twelve Sacred Shrines": "बारह पवित्र ज्योतिर्लिंग",
      "Twenty-Six Sacred Maha Vishnu Shrines": "छब्बीस पवित्र महाविष्णु तीर्थ",
      "Twenty-Five Sacred Shakti Sanctuaries": "पच्चीस पवित्र शक्तिपीठ व देवी तीर्थ",
      "Twenty-Five Sacred Ganapati Sanctuaries": "पच्चीस पवित्र गणपति मंदिर",
      "Dwadasha Jyotirlinga": "द्वादश ज्योतिर्लिंग",
      "Dwadasha Jyotirlinga Stotram": "द्वादश ज्योतिर्लिंग स्तोत्रम्",
      "Viṣṇu Prārthanā": "विष्णु प्रार्थना",
      "Devī Stuti": "देवी स्तुति",
      "All official booking portals and live darshan streams link to verified trust and government sources. Always avoid unverified third-party ticketing agents.": "सभी अधिकृत बुकिंग पोर्टल और लाइव दर्शन लिंक सत्यापित ट्रस्ट एवं सरकारी स्रोतों से जुड़े हैं। कृपया असत्यापित तृतीय-पक्ष एजेंटों से बचें।",
      "Cartographic Atlas": "मानचित्र एटलस",
      "India Yatra Map": "भारत यात्रा मानचित्र",
      "Mahavishnu India Map": "महाविष्णु भारत मानचित्र",
      "Shakti India Map": "शक्ति भारत मानचित्र",
      "Interactive India Map": "इंटरैक्टिव भारत मानचित्र",
      "Ganapati India Map": "गणपति भारत मानचित्र",
      "Selected": "चयनित",
      "In Active Route": "सक्रिय मार्ग में",
      "Visited": "दर्शन किया",
      "Jyotirlinga": "ज्योतिर्लिंग",
      "Mahavishnu Shrine": "महाविष्णु तीर्थ",
      "Shakti Sanctuary": "शक्तिपीठ",
      "Devotion & Listening": "भक्ति व श्रवण",
      "Live Darshan & Audio Guides": "लाइव दर्शन व ऑडियो मार्गदर्शिकाएँ",
      "Live Darshan": "लाइव दर्शन",
      "Audio Guides (EN • हिन्दी • मराठी)": "ऑडियो मार्गदर्शिका (EN • हिन्दी • मराठी)",
      "Devotion & Heritage": "भक्ति व परंपरा",
      "Live Darshan & Sacred Stories": "लाइव दर्शन व पावन कथाएँ",
      "Live & Official Timings": "लाइव व अधिकृत समय",
      "Narrated Stories (EN • हिन्दी • मराठी)": "कथात्मक ऑडियो (EN • हिन्दी • मराठी)",
      "Pilgrimage Companion": "तीर्थयात्रा साथी",
      "Road Trip Planner & Progress": "यात्रा योजना व प्रगति",
      "Mahavishnu Road Trip Planner": "महाविष्णु यात्रा योजना",
      "Shakti Road Trip Planner": "शक्ति यात्रा योजना",
      "Ganapati Road Trip Planner": "गणपति यात्रा योजना",
      "Active Road Trip": "सक्रिय यात्रा योजना",
      "Clear": "साफ़ करें",
      "Optimize Route": "मार्ग अनुकूलित करें",
      "Save Trip": "यात्रा सहेजें",
      "Open in Google Maps": "Google Maps में खोलें",
      "Copy / Share": "कॉपी / साझा करें",
      "Curated Yatra Circuits": "प्रमुख यात्रा मार्ग",
      "Curated Mahavishnu Circuits": "प्रमुख महाविष्णु यात्रा मार्ग",
      "Curated Shakti Circuits": "प्रमुख शक्तिपीठ यात्रा मार्ग",
      "Curated Ganapati Circuits": "प्रमुख गणपति यात्रा मार्ग",
      "Saved Road Trips": "सहेजी गई यात्राएँ",
      "12 Jyotirlinga Checklist": "12 ज्योतिर्लिंग सूची",
      "26 Mahavishnu Checklist": "26 महाविष्णु तीर्थ सूची",
      "25 Shakti Sanctuaries Checklist": "25 शक्तिपीठ सूची",
      "25 Ganapati Sanctuaries Checklist": "25 गणपति मंदिर सूची",

      // Courses Tab
      "अध्यात्म Learning Studio": "अध्यात्म अध्ययन केंद्र",
      "Sacred Courses & Guided Programs": "पवित्र पाठ्यक्रम एवं मार्गदर्शित कार्यक्रम",
      "Structured, approachable programs designed to help devotees chant stotras accurately, read Devanagari Sanskrit, deepen Bhakti and Adhyatma, explore temple heritage, plan stress-free pilgrimages, and build a calm daily sadhana.": "भक्तों को शुद्ध स्तोत्र पठन, देवनागरी संस्कृत, भक्ति व अध्यात्म, मंदिर इतिहास, सुगम तीर्थयात्रा योजना और शांत दैनिक साधना सिखाने के लिए सरल एवं सुव्यवस्थित कार्यक्रम।",
      "All Courses (6)": "सभी पाठ्यक्रम (6)",
      "Chanting & Sanskrit": "मंत्रोच्चार व संस्कृत",
      "Scripture & History": "शास्त्र व इतिहास",
      "Sadhana & Yatra": "साधना व यात्रा",
      "Flagship Course": "प्रमुख पाठ्यक्रम",
      "Beginner-Friendly": "शुरुआती के लिए उपयुक्त",
      "9-Module Series": "9-मॉड्यूल श्रृंखला",
      "Narrated Series": "कथात्मक श्रृंखला",
      "Practical Masterclass": "व्यावहारिक मास्टरक्लास",
      "15 / 21 / 40 Days": "15 / 21 / 40 दिन",
      "Stotra Pathan: Learn to Chant Correctly": "स्तोत्र पठन: शुद्ध उच्चारण सीखें",
      "Sanskrit for Devotees": "भक्तों के लिए संस्कृत",
      "Nava Vidha Bhakti & Adhyatma Foundations": "नवविधा भक्ति व अध्यात्म आधार",
      "Jyotirlinga & Shaktipeeth History Course": "ज्योतिर्लिंग व शक्तिपीठ इतिहास पाठ्यक्रम",
      "Pilgrimage Planning Masterclass": "तीर्थयात्रा योजना मास्टरक्लास",
      "Daily Sadhana Routine": "दैनिक साधना क्रम",
      "Register Interest →": "रुचि पंजीकृत करें →",
      "Preview Stotras Library →": "स्तोत्र संग्रह देखें →",
      "Read Devanagari Stotras →": "देवनागरी स्तोत्र पढ़ें →",
      "Read Adhyatma & Bhakti Guide →": "अध्यात्म व भक्ति मार्गदर्शिका पढ़ें →",
      "Explore 12 Jyotirlingas →": "12 ज्योतिर्लिंग देखें →",
      "See Ashtavinayak Route →": "अष्टविनायक मार्ग देखें →",
      "Open Adhyatma Guide →": "अध्यात्म मार्गदर्शिका खोलें →",
      "Format: ": "प्रारूप: ",
      "Why join: ": "क्यों जुड़ें: ",
      "Early Access: ": "पूर्व सूचना: ",

      // Account & Dashboard
      "Personal Yatra Account": "व्यक्तिगत यात्रा खाता",
      "Account & Yatra Sync": "खाता व यात्रा सिंक",
      "My Spiritual Dashboard": "मेरा आध्यात्मिक डैशबोर्ड",
      "Sign In or Create Your Account": "साइन इन करें या खाता बनाएँ",
      "Google Login": "Google लॉगिन",
      "Email Link (OTP)": "ईमेल लिंक (OTP)",
      "Continue with Google": "Google से जारी रखें",
      "Send Sign-In Link": "साइन-इन लिंक भेजें",
      "Quick On-Device Profile": "त्वरित ऑन-डिवाइस प्रोफ़ाइल",
      "Open My Yatra Dashboard →": "मेरा यात्रा डैशबोर्ड खोलें →",
      "Personal Yatra Dashboard": "व्यक्तिगत यात्रा डैशबोर्ड",
      "Saved Audio & Stotra Favorites": "सहेजे गए ऑडियो व पसंदीदा स्तोत्र",
      "Course Access & History": "पाठ्यक्रम पहुँच व इतिहास",
      "Festival Reminder Preferences": "त्योहार अनुस्मारक प्राथमिकताएँ",
      "Account Settings": "खाता सेटिंग्स",
      "Save Profile": "प्रोफ़ाइल सहेजें",
      "Sync Now": "अभी सिंक करें",
      "Sign Out": "साइन आउट",
      "Change Email": "ईमेल बदलें",
      "Update Email": "ईमेल अपडेट करें",
      "Export My Data": "मेरा डेटा एक्सपोर्ट करें",
      "Download JSON Backup": "JSON बैकअप डाउनलोड करें",
      "Delete Account / Clear My Data": "खाता हटाएँ / डेटा साफ़ करें",
      "Next Suggested Shrine": "अगला सुझाया गया तीर्थ",
      "Resume Audio Guide": "ऑडियो मार्गदर्शिका फिर सुनें",
      "Resume Playback ▶": "सुनना जारी रखें ▶",
      "View Shrine →": "तीर्थ देखें →",
      "Browse Courses →": "पाठ्यक्रम देखें →"
    },

    mr: {
      // Brand & Primary Navigation
      "journey seeking Lord": "प्रभूंच्या शोधाचा प्रवास",
      "Home": "मुख्यपृष्ठ",
      "About Us": "आमच्याबद्दल",
      "Temples": "मंदिरे",
      "Ashtavinayak & 25 Vinayaka Shrines": "अष्टविनायक व 25 विनायक तीर्थ",
      "12 Dwadasha Jyotirlingas": "12 द्वादश ज्योतिर्लिंगे",
      "26 Vaishnava Sanctuaries": "26 वैष्णव तीर्थे",
      "25 Shakti Pīṭhas & Devi Temples": "25 शक्तिपीठे व देवी मंदिरे",
      "Ganapati": "गणपती",
      "Mahadev": "महादेव",
      "Mahavishnu": "महाविष्णू",
      "Shakti": "शक्ती",
      "Adhyatma": "अध्यात्म",
      "Courses": "अभ्यासक्रम",
      "Login": "लॉगिन",
      "Profile": "प्रोफाइल",
      "Account": "खाते",

      // Subnavigations
      "Bhakti": "भक्ती",
      "Explore": "पाहा",
      "Map": "नकाशा",
      "Rudrabhishek": "रुद्राभिषेक",
      "Astrology": "ज्योतिष",
      "Stotras": "स्तोत्रे",
      "Live & Audio": "लाइव्ह व ऑडिओ",
      "Yatra Planner": "यात्रा नियोजन",
      "Seva & Darshan": "सेवा व दर्शन",
      "Seva & Puja": "सेवा व पूजा",
      "Shakti Puja": "शक्ती पूजा",
      "Live & Timings": "लाइव्ह व वेळा",
      "Devi Puja": "देवी पूजा",
      "Ashtavinayak": "अष्टविनायक",
      "Ganesh Puja": "गणेश पूजा",
      "Live & Stories": "लाइव्ह व कथा",
      "English (IN)": "इंग्रजी (IN)",
      "Speed: 1×": "वेग: 1×",

      // Hero Banners
      "Mahadev • Dwadasha Jyotirlinga": "महादेव • द्वादश ज्योतिर्लिंग",
      "Twelve Pillars": "अनंत प्रकाशाचे",
      "of Eternal Light": "बारा पावन स्तंभ",
      "Complete history, travel guides, verified official Abhishek & Bhaktanivas booking portals, Live Darshan links, narrated audio guides, photo galleries, and interactive road trip planning across India.": "संपूर्ण इतिहास, प्रवास मार्गदर्शन, सत्यापित अधिकृत अभिषेक व भक्तनिवास बुकिंग पोर्टल्स, लाइव्ह दर्शन दुवे, कथात्मक ऑडिओ मार्गदर्शिका, फोटो गॅलरी आणि भारतभरातील यात्रा नियोजन.",
      "● Live Darshan & Audio": "● लाइव्ह दर्शन व ऑडिओ",
      "⌖ Interactive India Map": "⌖ इंटरॅक्टिव्ह भारत नकाशा",
      "Mahavishnu • Pan-India Vaishnava Sanctuaries": "महाविष्णू • अखिल भारतीय वैष्णव तीर्थे",
      "Twenty-Six Sanctuaries": "दिव्य कृपेची",
      "of Divine Grace": "सव्वीस पावन तीर्थे",
      "Verified heritage guides across India — Tirupati Balaji, Ayodhya, Dwarka, Sree Padmanabhaswamy, Badrinath, Puri, Vrindavan, Srirangam, Kanchipuram, Kumbakonam, Ahobilam, Belur, Orchha, Gaya, Hajo & more — with trust portals, seva fees, maps & yatra planning.": "भारतभरातील सत्यापित मंदिर मार्गदर्शन — तिरुपती बालाजी, अयोध्या, द्वारका, पद्मनाभस्वामी, बद्रीनाथ, पुरी, वृंदावन, श्रीरंगम, कांचीपुरम, कुंभकोणम, अहोबिलम, बेलूर, ओरछा, गया, हाजो व इतर — ट्रस्ट पोर्टल्स, सेवा शुल्क, नकाशे व यात्रा नियोजनासह.",
      "● Live & Timings": "● लाइव्ह व वेळा",
      "Shakti • Maha Shakti Pīṭhas & Devi Sanctuaries": "शक्ती • महाशक्तिपीठे व देवी मंदिरे",
      "Twenty-Five Sanctuaries": "ब्रह्मांडीय शक्तीची",
      "of Cosmic Shakti": "पंचवीस पावन तीर्थे",
      "Comprehensive Devi guides across India — Kamakhya, Vaishno Devi, Kalighat, Dakshineswar, Vindhyachal, Himachal, Maharashtra 3½ Pīṭhas, Gujarat, MP & South India — with official portals, puja guides, maps & route planning.": "भारतभरातील सविस्तर देवी मार्गदर्शन — कामाख्या, वैष्णोदेवी, कालीघाट, दक्षिणेश्वर, विंध्याचल, हिमाचल, महाराष्ट्रातील साडेतीन शक्तिपीठे, गुजरात, मध्य प्रदेश व दक्षिण भारत — अधिकृत पोर्टल्स, पूजा मार्गदर्शन, नकाशे व मार्ग नियोजनासह.",
      "Ganapati • Ashtavinayak & Pan-India Vinayaka Tīrthas": "गणपती • अष्टविनायक व अखिल भारतीय विनायक तीर्थे",
      "of Prathama-Pūjya": "प्रथम-पूज्य गणपतीची तीर्थे",
      "✦ Ashtavinayak Yatra": "✦ अष्टविनायक यात्रा",
      "Sacred Spiritual Atlas of India": "भारताचा पवित्र आध्यात्मिक नकाशाकोश",
      "India’s sacred temples, stotras, spiritual wisdom, guided courses, and personal yatra planning — all in one peaceful place.": "भारतातील पवित्र मंदिरे, स्तोत्रे, आध्यात्मिक ज्ञान, मार्गदर्शित अभ्यासक्रम आणि वैयक्तिक यात्रा नियोजन — सर्व काही एकाच शांत ठिकाणी.",
      "Explore Courses →": "अभ्यासक्रम पाहा →",
      "Login & Yatra Dashboard →": "लॉगिन व यात्रा डॅशबोर्ड →",
      "Ganapati →": "गणपती →",
      "Mahadev →": "महादेव →",
      "Mahavishnu →": "महाविष्णू →",
      "Shakti →": "शक्ती →",
      "Adhyatma →": "अध्यात्म →",

      "Twelve Sacred Shrines of Lord Shiva": "भगवान शंकराची बारा पवित्र ज्योतिर्लिंगे",
      "Explore the Dwadasha Jyotirlingas across India — heritage, timings, verified portals, Rudrabhishek, astrology, stotras, and calm Tanpura audio guides.": "भारतभरातील द्वादश ज्योतिर्लिंगांचा इतिहास, दर्शनाच्या वेळा, अधिकृत पोर्टल्स, रुद्राभिषेक, ज्योतिष, स्तोत्रे आणि शांत तानपुरा ऑडिओ मार्गदर्शिका अनुभवा.",
      "Twenty-Six Sacred Vaishnava Shrines": "सव्वीस पवित्र वैष्णव तीर्थे",
      "Explore 26 revered temples of Lord Vishnu, Rama, Krishna & Narasimha across India with timings, official seva portals, stotras, and audio stories.": "भगवान विष्णू, राम, कृष्ण आणि नरसिंह यांच्या २६ पवित्र मंदिरांच्या वेळा, अधिकृत सेवा पोर्टल्स, स्तोत्रे आणि ऑडिओ कथा जाणून घ्या.",
      "Twenty-Five Sacred Shakti Pīṭhas & Devi Temples": "पंचवीस पवित्र शक्तिपीठे व देवी मंदिरे",
      "Explore India’s revered shrines of Adi Parashakti — verified trust portals, Navratri traditions, stotras, maps, and serene audio guides.": "आदि पराशक्तीची पूजनीय मंदिरे जाणून घ्या — अधिकृत ट्रस्ट पोर्टल्स, नवरात्री परंपरा, स्तोत्रे, नकाशे आणि शांत ऑडिओ मार्गदर्शिका.",
      "Twenty-Five Sacred Ganapati Sanctuaries": "पंचवीस पवित्र गणपती मंदिरे",
      "Complete Maharashtra Ashtavinayak Parikrama plus iconic pan-India Ganapati temples — Siddhivinayak Mumbai, Dagdusheth Pune, Ganpatipule, Ujjain, Khajrana, Ranthambore, Kanipakam, Pillayarpatti, Trichy Rockfort, Idagunji, Madhur & Gangtok Ganesh Tok.": "संपूर्ण महाराष्ट्र अष्टविनायक परिक्रमा तसेच भारतातील प्रसिद्ध गणपती मंदिरे — सिद्धिविनायक मुंबई, दगडूशेठ पुणे, गणपतीपुळे, उज्जैन, खजराना, रणथंभौर, कानिपकम, पिल्लैयारपट्टी, त्रिची रॉकफोर्ट, इडागुंजी, मधुर आणि गंगटोक गणेश टोक.",

      // Landing page highlights & bento grid
      "Sacred Shrines": "पवित्र तीर्थक्षेत्रे",
      "Four Traditions": "चार परंपरा",
      "Original Stotras": "मूळ स्तोत्रे",
      "Devanagari & English": "देवनागरी व इंग्रजी",
      "Guided Courses": "मार्गदर्शित अभ्यासक्रम",
      "Chanting to Yatra": "पठणापासून यात्रेपर्यंत",
      "Yatra Account": "यात्रा खाते",
      "Progress & Favorites": "प्रगती व आवडते",
      "Everything on अध्यात्म": "अध्यात्मवरील सर्व काही",
      "88 Shrines": "८८ तीर्थे",
      "Sacred Temples": "पवित्र मंदिरे",
      "Verified trust portals, timings, and travel guides across India.": "भारतभरातील अधिकृत ट्रस्ट पोर्टल्स, दर्शनाच्या वेळा आणि प्रवास मार्गदर्शन.",
      "Vishnu": "विष्णू",
      "Adhyatma & Bhakti": "अध्यात्म व भक्ती",
      "Inner wisdom and all nine forms of Nava Vidha Bhakti.": "आत्मिक ज्ञान आणि नवविधा भक्तीचे सर्व नऊ प्रकार.",
      "Sacred Stotras": "पवित्र स्तोत्रे",
      "Original Sanskrit hymns with meanings, copy, and favorites.": "अर्थ, कॉपी आणि आवडते सेव्ह सुविधेसह मूळ संस्कृत स्तोत्रे.",
      "Learning Studio": "अध्ययन केंद्र",
      "Stotra chanting, Sanskrit, temple history, yatra prep & sadhana.": "स्तोत्र पठण, संस्कृत, मंदिर इतिहास, यात्रा तयारी व साधना.",
      "View Courses →": "अभ्यासक्रम पाहा →",
      "Atlas & Audio": "नकाशे व ऑडिओ",
      "Maps & Tanpura Audio": "नकाशे व तानपुरा ऑडिओ",
      "Clean India maps, Ashtavinayak route & trilingual audio stories.": "स्वच्छ भारत नकाशे, अष्टविनायक मार्ग आणि त्रिभाषी ऑडिओ कथा.",
      "Maps": "नकाशे",
      "Audio": "ऑडिओ",
      "Personal Dashboard": "वैयक्तिक डॅशबोर्ड",
      "Account & Yatra Sync": "खाते व यात्रा सिंक",
      "Track visited shrines, saved stotras, audio resume & reminders.": "दर्शन घेतलेली तीर्थे, जतन स्तोत्रे, ऑडिओ रिझ्यूम आणि स्मरणपत्रे.",
      "Open Dashboard →": "डॅशबोर्ड उघडा →",

      // Compact About & Contact
      "An Independent Spiritual Guide for India": "भारतासाठी एक स्वतंत्र आध्यात्मिक मार्गदर्शिका",
      "✓ Verified Official Trust Links": "✓ सत्यापित अधिकृत ट्रस्ट दुवे",
      "✦ Educational & Independent": "✦ शैक्षणिक व स्वतंत्र",
      "♪ English • हिन्दी • मराठी": "♪ इंग्रजी • हिन्दी • मराठी",
      "Reach Out to Us": "आमच्याशी संपर्क साधा",
      "Questions, Corrections & Suggestions": "प्रश्न, दुरुस्त्या आणि सूचना",
      "Have a question about a temple guide, spotted an outdated timing or portal link, or want to suggest a sacred place to add? Send us a note and our team will get back to you.": "मंदिर मार्गदर्शिकेबद्दल काही प्रश्न आहे का, एखादी जुनी वेळ किंवा लिंक दिसली का, किंवा एखादे पवित्र स्थान सुचवायचे आहे का? आम्हाला संदेश पाठवा, आम्ही नक्की उत्तर देऊ.",
      "Your Name": "तुमचे नाव",
      "Your Email": "तुमचा ईमेल",
      "Topic": "विषय",
      "Message": "संदेश",
      "Send Message": "संदेश पाठवा",
      "General Question": "सामान्य प्रश्न",
      "Temple Information Correction": "मंदिर माहिती दुरुस्ती",
      "Official Portal Link Update": "अधिकृत पोर्टल लिंक अपडेट",
      "Suggest a Sacred Place": "पवित्र स्थान सुचवा",
      "Feedback & Appreciation": "अभिप्राय व कौतुक",
      "Course Inquiry & Early Access": "अभ्यासक्रम चौकशी व पूर्व नोंदणी",

      // Filters, Cards & Modals
      "All": "सर्व",
      "West": "पश्चिम",
      "Central": "मध्य",
      "North": "उत्तर",
      "Northeast": "ईशान्य",
      "South": "दक्षिण",
      "East": "पूर्व",
      "Overview": "माहिती",
      "Travel & Stay": "प्रवास व निवास",
      "Booking & Live": "बुकिंग व लाइव्ह",
      "Audio & Gallery": "ऑडिओ व गॅलरी",
      "Navigate in Google Maps": "Google Maps मध्ये मार्ग पाहा",
      "Add to Road Trip": "यात्रा नियोजनात जोडा",
      "☆ Save": "☆ जतन करा",
      "★ Saved": "★ जतन केले",
      "☆ Save Favorite": "☆ आवडत्यांमध्ये जोडा",
      "Copy Stotra": "स्तोत्र कॉपी करा",
      "Both": "दोन्ही",
      "English": "इंग्रजी",
      "Watch Official Live Darshan ↗": "अधिकृत लाइव्ह दर्शन पाहा ↗",
      "Open Official Live / Portal ↗": "अधिकृत लाइव्ह / पोर्टल उघडा ↗",
      "← Prev": "← मागील",
      "Next →": "पुढील →",
      "The Twelve Sacred Shrines": "बारा पवित्र ज्योतिर्लिंगे",
      "Twenty-Six Sacred Maha Vishnu Shrines": "सव्वीस पवित्र महाविष्णू तीर्थे",
      "Twenty-Five Sacred Shakti Sanctuaries": "पंचवीस पवित्र शक्तिपीठे व देवी तीर्थे",
      "Twenty-Five Sacred Ganapati Sanctuaries": "पंचवीस पवित्र गणपती मंदिरे",
      "Dwadasha Jyotirlinga": "द्वादश ज्योतिर्लिंग",
      "Dwadasha Jyotirlinga Stotram": "द्वादश ज्योतिर्लिंग स्तोत्रम्",
      "Viṣṇu Prārthanā": "विष्णू प्रार्थना",
      "Devī Stuti": "देवी स्तुती",
      "All official booking portals and live darshan streams link to verified trust and government sources. Always avoid unverified third-party ticketing agents.": "सर्व अधिकृत बुकिंग पोर्टल्स आणि लाइव्ह दर्शन दुवे सत्यापित ट्रस्ट व शासकीय स्रोतांशी जोडलेले आहेत. कृपया असत्यापित तृतीय-पक्ष एजंटांपासून सावध राहा.",
      "Cartographic Atlas": "नकाशाकोश",
      "India Yatra Map": "भारत यात्रा नकाशा",
      "Mahavishnu India Map": "महाविष्णू भारत नकाशा",
      "Shakti India Map": "शक्ती भारत नकाशा",
      "Interactive India Map": "इंटरॅक्टिव्ह भारत नकाशा",
      "Ganapati India Map": "गणपती भारत नकाशा",
      "Selected": "निवडलेले",
      "In Active Route": "सक्रिय मार्गावर",
      "Visited": "दर्शन झाले",
      "Jyotirlinga": "ज्योतिर्लिंग",
      "Mahavishnu Shrine": "महाविष्णू तीर्थ",
      "Shakti Sanctuary": "शक्तिपीठ",
      "Devotion & Listening": "भक्ती व श्रवण",
      "Live Darshan & Audio Guides": "लाइव्ह दर्शन व ऑडिओ मार्गदर्शिका",
      "Live Darshan": "लाइव्ह दर्शन",
      "Audio Guides (EN • हिन्दी • मराठी)": "ऑडिओ मार्गदर्शिका (EN • हिन्दी • मराठी)",
      "Devotion & Heritage": "भक्ती व परंपरा",
      "Live Darshan & Sacred Stories": "लाइव्ह दर्शन व पावन कथा",
      "Live & Official Timings": "लाइव्ह व अधिकृत वेळा",
      "Narrated Stories (EN • हिन्दी • मराठी)": "कथात्मक ऑडिओ (EN • हिन्दी • मराठी)",
      "Pilgrimage Companion": "तीर्थयात्रा सोबती",
      "Road Trip Planner & Progress": "यात्रा नियोजन व प्रगती",
      "Mahavishnu Road Trip Planner": "महाविष्णू यात्रा नियोजक",
      "Shakti Road Trip Planner": "शक्ती यात्रा नियोजक",
      "Ganapati Road Trip Planner": "गणपती यात्रा नियोजक",
      "Active Road Trip": "सक्रिय यात्रा",
      "Clear": "पुसा",
      "Optimize Route": "मार्ग सुकर करा",
      "Save Trip": "यात्रा जतन करा",
      "Open in Google Maps": "Google Maps मध्ये उघडा",
      "Copy / Share": "कॉपी / शेअर करा",
      "Curated Yatra Circuits": "निवडक यात्रा मार्ग",
      "Curated Mahavishnu Circuits": "निवडक महाविष्णू यात्रा मार्ग",
      "Curated Shakti Circuits": "निवडक शक्तिपीठ यात्रा मार्ग",
      "Curated Ganapati Circuits": "निवडक गणपती यात्रा मार्ग",
      "Saved Road Trips": "जतन केलेल्या यात्रा",
      "12 Jyotirlinga Checklist": "१२ ज्योतिर्लिंग यादी",
      "26 Mahavishnu Checklist": "२६ महाविष्णू तीर्थे यादी",
      "25 Shakti Sanctuaries Checklist": "२५ शक्तिपीठे यादी",
      "25 Ganapati Sanctuaries Checklist": "२५ गणपती मंदिरे यादी",

      // Courses Tab
      "अध्यात्म Learning Studio": "अध्यात्म अध्ययन केंद्र",
      "Sacred Courses & Guided Programs": "पवित्र अभ्यासक्रम व मार्गदर्शित कार्यक्रम",
      "Structured, approachable programs designed to help devotees chant stotras accurately, read Devanagari Sanskrit, deepen Bhakti and Adhyatma, explore temple heritage, plan stress-free pilgrimages, and build a calm daily sadhana.": "भक्तांना अचूक स्तोत्र पठण, देवनागरी संस्कृत वाचन, भक्ती व अध्यात्म, मंदिर इतिहास, सुगम तीर्थयात्रा नियोजन आणि शांत दैनंदिन साधना शिकवण्यासाठी सोपे व सुसूत्र कार्यक्रम.",
      "All Courses (6)": "सर्व अभ्यासक्रम (6)",
      "Chanting & Sanskrit": "पठण व संस्कृत",
      "Scripture & History": "शास्त्र व इतिहास",
      "Sadhana & Yatra": "साधना व यात्रा",
      "Flagship Course": "प्रमुख अभ्यासक्रम",
      "Beginner-Friendly": "नवीन शिकणाऱ्यांसाठी उत्तम",
      "9-Module Series": "९-मॉड्यूल मालिका",
      "Narrated Series": "कथात्मक मालिका",
      "Practical Masterclass": "व्यावहारिक मास्टरक्लास",
      "15 / 21 / 40 Days": "१५ / २१ / ४० दिवस",
      "Stotra Pathan: Learn to Chant Correctly": "स्तोत्र पठण: अचूक उच्चार शिका",
      "Sanskrit for Devotees": "भक्तांसाठी संस्कृत",
      "Nava Vidha Bhakti & Adhyatma Foundations": "नवविधा भक्ती व अध्यात्म पाया",
      "Jyotirlinga & Shaktipeeth History Course": "ज्योतिर्लिंग व शक्तिपीठ इतिहास अभ्यासक्रम",
      "Pilgrimage Planning Masterclass": "तीर्थयात्रा नियोजन मास्टरक्लास",
      "Daily Sadhana Routine": "दैनंदिन साधना क्रम",
      "Register Interest →": "नोंदणी स्वारस्य दाखवा →",
      "Preview Stotras Library →": "स्तोत्र संग्रह पाहा →",
      "Read Devanagari Stotras →": "देवनागरी स्तोत्रे वाचा →",
      "Read Adhyatma & Bhakti Guide →": "अध्यात्म व भक्ती मार्गदर्शिका वाचा →",
      "Explore 12 Jyotirlingas →": "१२ ज्योतिर्लिंगे पाहा →",
      "See Ashtavinayak Route →": "अष्टविनायक मार्ग पाहा →",
      "Open Adhyatma Guide →": "अध्यात्म मार्गदर्शिका उघडा →",
      "Format: ": "स्वरूप: ",
      "Why join: ": "का सामील व्हावे: ",
      "Early Access: ": "पूर्व सूचना: ",

      // Account & Dashboard
      "Personal Yatra Account": "वैयक्तिक यात्रा खाते",
      "Account & Yatra Sync": "खाते व यात्रा सिंक",
      "My Spiritual Dashboard": "माझा आध्यात्मिक डॅशबोर्ड",
      "Sign In or Create Your Account": "साइन इन करा किंवा खाते तयार करा",
      "Google Login": "Google लॉगिन",
      "Email Link (OTP)": "ईमेल लिंक (OTP)",
      "Continue with Google": "Google द्वारे पुढे जा",
      "Send Sign-In Link": "साइन-इन लिंक पाठवा",
      "Quick On-Device Profile": "त्वरित ऑन-डिव्हाइस प्रोफाइल",
      "Open My Yatra Dashboard →": "माझा यात्रा डॅशबोर्ड उघडा →",
      "Personal Yatra Dashboard": "वैयक्तिक यात्रा डॅशबोर्ड",
      "Saved Audio & Stotra Favorites": "जतन ऑडिओ व आवडती स्तोत्रे",
      "Course Access & History": "अभ्यासक्रम प्रवेश व इतिहास",
      "Festival Reminder Preferences": "सण स्मरणपत्र प्राधान्ये",
      "Account Settings": "खाते सेटिंग्ज",
      "Save Profile": "प्रोफाइल जतन करा",
      "Sync Now": "आता सिंक करा",
      "Sign Out": "साइन आउट",
      "Change Email": "ईमेल बदला",
      "Update Email": "ईमेल अपडेट करा",
      "Export My Data": "माझा डेटा एक्सपोर्ट करा",
      "Download JSON Backup": "JSON बॅकअप डाउनलोड करा",
      "Delete Account / Clear My Data": "खाते हटवा / डेटा साफ करा",
      "Next Suggested Shrine": "पुढील सुचवलेले तीर्थ",
      "Resume Audio Guide": "ऑडिओ मार्गदर्शिका पुन्हा ऐका",
      "Resume Playback ▶": "ऐकणे सुरू ठेवा ▶",
      "View Shrine →": "तीर्थ पाहा →",
      "Browse Courses →": "अभ्यासक्रम पाहा →"
    }
  };

  const PLACEHOLDER_DICT = {
    hi: {
      "Search temple, city, or state...": "मंदिर, शहर या राज्य खोजें...",
      "Search Vaishnava temple, city, or state...": "वैष्णव मंदिर, शहर या राज्य खोजें...",
      "Search Shakti Pīṭha, city, or state...": "शक्तिपीठ, शहर या राज्य खोजें...",
      "Search Ganapati temple, city, or state...": "गणपति मंदिर, शहर या राज्य खोजें...",
      "Enter your name": "अपना नाम दर्ज करें",
      "Write your message here...": "अपना संदेश यहाँ लिखें..."
    },
    mr: {
      "Search temple, city, or state...": "मंदिर, शहर किंवा राज्य शोधा...",
      "Search Vaishnava temple, city, or state...": "वैष्णव मंदिर, शहर किंवा राज्य शोधा...",
      "Search Shakti Pīṭha, city, or state...": "शक्तिपीठ, शहर किंवा राज्य शोधा...",
      "Search Ganapati temple, city, or state...": "गणपती मंदिर, शहर किंवा राज्य शोधा...",
      "Enter your name": "तुमचे नाव लिहा",
      "Write your message here...": "तुमचा संदेश येथे लिहा..."
    }
  };

  const SACRED_SKIP_SELECTOR = ".lang-site-switcher, .stotra-devanagari, .sanskrit-quote, .stotram-mini, .brand-devanagari, .about-devanagari";
  let isApplying = false;

  function protectSacredNodes() {
    if (!document.querySelectorAll) return;
    document.querySelectorAll(SACRED_SKIP_SELECTOR).forEach((el) => {
      if (el.classList && !el.classList.contains("notranslate")) {
        el.classList.add("notranslate");
      }
      if (el.getAttribute && el.getAttribute("translate") !== "no") {
        el.setAttribute("translate", "no");
      }
    });
  }

  function shouldSkipNode(node) {
    if (!node || !node.parentElement) return true;
    const tag = node.parentElement.tagName;
    if (["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "CANVAS", "TEXTAREA", "CODE"].includes(tag)) return true;
    if (node.parentElement.closest && node.parentElement.closest(SACRED_SKIP_SELECTOR)) return true;
    return false;
  }

  function applyDictionary(lang) {
    if (isApplying) return;
    const map = DICT[lang] || null;
    const pMap = PLACEHOLDER_DICT[lang] || null;
    const root = document.body;
    if (!root || !document.createTreeWalker) return;

    isApplying = true;
    try {
      protectSacredNodes();
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (shouldSkipNode(n)) continue;
        if (!originalTextMap.has(n)) {
          originalTextMap.set(n, n.nodeValue);
        }
        const orig = originalTextMap.get(n);
        const trimmed = orig.trim();
        if (!trimmed) continue;

        if (lang === "en") {
          if (n.nodeValue !== orig) n.nodeValue = orig;
          if (n.parentElement && n.parentElement.childNodes.length === 1 && n.parentElement.classList) {
            n.parentElement.classList.remove("notranslate");
          }
          continue;
        }

        if (map && Object.prototype.hasOwnProperty.call(map, trimmed)) {
          const leading = orig.match(/^\s*/)[0];
          const trailing = orig.match(/\s*$/)[0];
          const nextVal = leading + map[trimmed] + trailing;
          if (n.nodeValue !== nextVal) n.nodeValue = nextVal;
          if (n.parentElement && n.parentElement.childNodes.length === 1 && n.parentElement.classList) {
            n.parentElement.classList.add("notranslate");
          }
        }
      }

      // Placeholders
      document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
        if (!originalAttrMap.has(el)) {
          originalAttrMap.set(el, el.getAttribute("placeholder") || "");
        }
        const orig = originalAttrMap.get(el);
        if (lang === "en") el.setAttribute("placeholder", orig);
        else if (pMap && pMap[orig]) el.setAttribute("placeholder", pMap[orig]);
      });
    } finally {
      isApplying = false;
    }
  }

  function setGoogTransCookie(lang) {
    const val = lang === "en" ? "" : `/en/${lang}`;
    const expire = lang === "en" ? "expires=Thu, 01 Jan 1970 00:00:00 GMT;" : "";
    try {
      document.cookie = `googtrans=${val}; ${expire} path=/`;
      const host = window.location.hostname;
      if (host && host.includes(".")) {
        document.cookie = `googtrans=${val}; ${expire} path=/; domain=.${host}`;
      }
    } catch {}
  }

  function triggerGoogleTranslateCombo(lang) {
    const combo = document.querySelector(".goog-te-combo");
    if (!combo) return false;
    const target = lang === "en" ? "" : lang;
    combo.value = target;
    combo.dispatchEvent(new Event("change"));
    return true;
  }

  function ensureGoogleTranslate(lang) {
    if (lang === "en") {
      setGoogTransCookie("en");
      triggerGoogleTranslateCombo("en");
      return;
    }
    setGoogTransCookie(lang);
    if (gtLoaded) {
      triggerGoogleTranslateCombo(lang);
      return;
    }
    if (gtLoading) return;
    gtLoading = true;
    let host = document.getElementById("google_translate_element");
    if (!host) {
      host = document.createElement("div");
      host.id = "google_translate_element";
      host.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;";
      document.body.appendChild(host);
    }
    window.adhyatmaGoogleTranslateInit = function () {
      gtLoaded = true;
      gtLoading = false;
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: "en",
          includedLanguages: "hi,mr",
          autoDisplay: false
        }, "google_translate_element");
        setTimeout(() => triggerGoogleTranslateCombo(currentLang), 350);
      } catch {}
    };
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=adhyatmaGoogleTranslateInit";
    s.async = true;
    document.head.appendChild(s);
  }

  function syncSwitcherUI() {
    document.querySelectorAll(".lang-site-btn[data-site-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-site-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setSiteLanguage(lang, userInitiated = true) {
    if (!SUPPORTED.includes(lang)) return;
    const changed = lang !== currentLang;
    currentLang = lang;
    try { localStorage.setItem(SITE_LANG_KEY, lang); } catch {}
    document.documentElement.setAttribute("lang", lang);
    syncSwitcherUI();
    applyDictionary(lang);

    // Sync audio narration language automatically
    if (window.ADHYATMA_APP_BRIDGE && typeof window.ADHYATMA_APP_BRIDGE.setAudioLang === "function") {
      try { window.ADHYATMA_APP_BRIDGE.setAudioLang(lang); } catch {}
    }

    // Trigger full-page automatic translation fallback for long temple prose
    if (lang === "hi" || lang === "mr") {
      ensureGoogleTranslate(lang);
    } else if (changed && userInitiated) {
      setGoogTransCookie("en");
      if (gtLoaded) {
        try { window.location.reload(); } catch {}
      }
    }
  }

  function scheduleReapply() {
    if (currentLang === "en") return;
    if (applyTimer) clearTimeout(applyTimer);
    applyTimer = setTimeout(() => {
      applyDictionary(currentLang);
    }, 90);
  }

  function observeDynamicUpdates() {
    if (!window.MutationObserver || observer) return;
    observer = new MutationObserver(() => {
      if (isApplying) return;
      scheduleReapply();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    protectSacredNodes();
    document.querySelectorAll(".lang-site-btn[data-site-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSiteLanguage(btn.getAttribute("data-site-lang"), true);
      });
    });
    document.documentElement.setAttribute("lang", currentLang);
    syncSwitcherUI();
    if (currentLang !== "en") {
      applyDictionary(currentLang);
      ensureGoogleTranslate(currentLang);
      if (window.ADHYATMA_APP_BRIDGE && typeof window.ADHYATMA_APP_BRIDGE.setAudioLang === "function") {
        try { window.ADHYATMA_APP_BRIDGE.setAudioLang(currentLang); } catch {}
      }
    }
    observeDynamicUpdates();
  }

  window.ADHYATMA_I18N = {
    init,
    setLanguage: (lang) => setSiteLanguage(lang, true),
    getLanguage: () => currentLang,
    reapply: () => applyDictionary(currentLang)
  };
})();
