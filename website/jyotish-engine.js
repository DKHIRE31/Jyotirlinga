// Real deterministic Sidereal Vedic (Lahiri Ayanamsa) Horoscope Engine
// Based on Jean Meeus "Astronomical Algorithms" & JPL/Standish J2000 orbital elements.
// Computes Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Rahu, Ketu, Uranus (Harshal),
// Neptune (Varun), Pluto (Yam), Lagna (Ascendant), 27 Nakshatras & Padas, Yoni, Gana,
// Tithi, Vara, Atmakaraka, Whole-Sign Houses, and Vimshottari Mahadasha.

(function () {
  "use strict";

  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;

  function norm360(x) {
    let v = x % 360;
    if (v < 0) v += 360;
    return v;
  }

  function norm180(x) {
    let v = norm360(x);
    if (v > 180) v -= 360;
    return v;
  }

  function formatDegMin(degInSign) {
    const d = Math.floor(degInSign);
    const m = Math.round((degInSign - d) * 60);
    if (m === 60) return `${String(d + 1).padStart(2, "0")}°00'`;
    return `${String(d).padStart(2, "0")}°${String(m).padStart(2, "0")}'`;
  }

  const RASHIS = [
    { index: 0, en: "Aries", sa: "Mesha", mr: "मेष", lord: "Mars", lordCode: "Ma", element: "Fire", tattva: "Agni", guna: "Movable", deity: "Subramanya / Hanuman", jyotirlinga: "Rameshwaram" },
    { index: 1, en: "Taurus", sa: "Vrishabha", mr: "वृषभ", lord: "Venus", lordCode: "Ve", element: "Earth", tattva: "Prithvi", guna: "Fixed", deity: "Devi Lakshmi / Mahalakshmi", jyotirlinga: "Somnath" },
    { index: 2, en: "Gemini", sa: "Mithuna", mr: "मिथुन", lord: "Mercury", lordCode: "Me", element: "Air", tattva: "Vayu", guna: "Dual", deity: "Maha Vishnu / Ganesha", jyotirlinga: "Nageshwar" },
    { index: 3, en: "Cancer", sa: "Karka", mr: "कर्क", lord: "Moon", lordCode: "Mo", element: "Water", tattva: "Jala", guna: "Movable", deity: "Lord Shiva / Parvati", jyotirlinga: "Omkareshwar" },
    { index: 4, en: "Leo", sa: "Simha", mr: "सिंह", lord: "Sun", lordCode: "Su", element: "Fire", tattva: "Agni", guna: "Fixed", deity: "Surya Narayana / Shiva / Rama", jyotirlinga: "Baidyanath" },
    { index: 5, en: "Virgo", sa: "Kanya", mr: "कन्या", lord: "Mercury", lordCode: "Me", element: "Earth", tattva: "Prithvi", guna: "Dual", deity: "Lord Vishnu / Ganesha", jyotirlinga: "Mallikarjuna" },
    { index: 6, en: "Libra", sa: "Tula", mr: "तूळ", lord: "Venus", lordCode: "Ve", element: "Air", tattva: "Vayu", guna: "Movable", deity: "Devi Durga / Mahalakshmi", jyotirlinga: "Mahakaleshwar" },
    { index: 7, en: "Scorpio", sa: "Vrishchika", mr: "वृश्चिक", lord: "Mars", lordCode: "Ma", element: "Water", tattva: "Jala", guna: "Fixed", deity: "Lord Shiva / Narasimha / Devi", jyotirlinga: "Grishneshwar" },
    { index: 8, en: "Sagittarius", sa: "Dhanu", mr: "धनु", lord: "Jupiter", lordCode: "Ju", element: "Fire", tattva: "Agni", guna: "Dual", deity: "Dattatreya / Guru / Vishnu", jyotirlinga: "Kashi Vishwanath" },
    { index: 9, en: "Capricorn", sa: "Makara", mr: "मकर", lord: "Saturn", lordCode: "Sa", element: "Earth", tattva: "Prithvi", guna: "Movable", deity: "Lord Shiva / Hanuman / Vishnu", jyotirlinga: "Bhimashankar" },
    { index: 10, en: "Aquarius", sa: "Kumbha", mr: "कुंभ", lord: "Saturn", lordCode: "Sa", element: "Air", tattva: "Vayu", guna: "Fixed", deity: "Lord Shiva / Bhairava / Hanuman", jyotirlinga: "Kedarnath" },
    { index: 11, en: "Pisces", sa: "Meena", mr: "मीन", lord: "Jupiter", lordCode: "Ju", element: "Water", tattva: "Jala", guna: "Dual", deity: "Maha Vishnu / Shiva / Dattatreya", jyotirlinga: "Trimbakeshwar" }
  ];

  // All 27 Nakshatras with classical ruler, Gana (Deva/Manushya/Rakshasa), and Yoni (14 archetypes)
  const NAKSHATRAS = [
    { name: "Ashwini", mr: "अश्विनी", lord: "Ketu", gana: "Deva", ganaMr: "देव", yoni: "Ashwa (Horse)", yoniMr: "अश्व", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Bharani", mr: "भरणी", lord: "Venus", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Gaja (Elephant)", yoniMr: "गज", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Krittika", mr: "कृत्तिका", lord: "Sun", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Mesha (Sheep)", yoniMr: "मेष", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Rohini", mr: "रोहिणी", lord: "Moon", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Sarpa (Serpent)", yoniMr: "सर्प", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Mrigashira", mr: "मृगशीर्ष", lord: "Mars", gana: "Deva", ganaMr: "देव", yoni: "Sarpa (Serpent)", yoniMr: "सर्प", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Ardra", mr: "आर्द्रा", lord: "Rahu", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Shwana (Dog)", yoniMr: "श्वान", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Punarvasu", mr: "पुनर्वसु", lord: "Jupiter", gana: "Deva", ganaMr: "देव", yoni: "Marjara (Cat)", yoniMr: "मार्जार", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Pushya", mr: "पुष्य", lord: "Saturn", gana: "Deva", ganaMr: "देव", yoni: "Mesha (Sheep)", yoniMr: "मेष", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Ashlesha", mr: "आश्लेषा", lord: "Mercury", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Marjara (Cat)", yoniMr: "मार्जार", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Magha", mr: "मघा", lord: "Ketu", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Mushaka (Rat)", yoniMr: "मूषक", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Purva Phalguni", mr: "पूर्वा फाल्गुनी", lord: "Venus", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Mushaka (Rat)", yoniMr: "मूषक", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Uttara Phalguni", mr: "उत्तरा फाल्गुनी", lord: "Sun", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Gau (Cow)", yoniMr: "गौ", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Hasta", mr: "हस्त", lord: "Moon", gana: "Deva", ganaMr: "देव", yoni: "Mahisha (Buffalo)", yoniMr: "महिष", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Chitra", mr: "चित्रा", lord: "Mars", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Vyaghra (Tiger)", yoniMr: "व्याघ्र", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Swati", mr: "स्वाती", lord: "Rahu", gana: "Deva", ganaMr: "देव", yoni: "Mahisha (Buffalo)", yoniMr: "महिष", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Vishakha", mr: "विशाखा", lord: "Jupiter", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Vyaghra (Tiger)", yoniMr: "व्याघ्र", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Anuradha", mr: "अनुराधा", lord: "Saturn", gana: "Deva", ganaMr: "देव", yoni: "Mriga (Deer)", yoniMr: "मृग", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Jyeshtha", mr: "ज्येष्ठा", lord: "Mercury", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Mriga (Deer)", yoniMr: "मृग", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Mula", mr: "मूळ", lord: "Ketu", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Shwana (Dog)", yoniMr: "श्वान", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Purva Ashadha", mr: "पूर्वाषाढा", lord: "Venus", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Vanara (Monkey)", yoniMr: "वानर", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Uttara Ashadha", mr: "उत्तराषाढा", lord: "Sun", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Nakula (Mongoose)", yoniMr: "नकुल", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Shravana", mr: "श्रवण", lord: "Moon", gana: "Deva", ganaMr: "देव", yoni: "Vanara (Monkey)", yoniMr: "वानर", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Dhanishta", mr: "धनिष्ठा", lord: "Mars", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Simha (Lion)", yoniMr: "सिंह", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Shatabhisha", mr: "शततारका", lord: "Rahu", gana: "Rakshasa", ganaMr: "राक्षस", yoni: "Ashwa (Horse)", yoniMr: "अश्व", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Purva Bhadrapada", mr: "पूर्वा भाद्रपदा", lord: "Jupiter", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Simha (Lion)", yoniMr: "सिंह", yoniGender: "Male", yoniGenderMr: "पुं" },
    { name: "Uttara Bhadrapada", mr: "उत्तरा भाद्रपदा", lord: "Saturn", gana: "Manushya", ganaMr: "मनुष्य", yoni: "Gau (Cow)", yoniMr: "गौ", yoniGender: "Female", yoniGenderMr: "स्त्री" },
    { name: "Revati", mr: "रेवती", lord: "Mercury", gana: "Deva", ganaMr: "देव", yoni: "Gaja (Elephant)", yoniMr: "गज", yoniGender: "Female", yoniGenderMr: "स्त्री" }
  ];

  const TITHIS = [
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya"
  ];

  const VARAS = ["Sunday (Ravivara)", "Monday (Somavara)", "Tuesday (Mangalavara)", "Wednesday (Budhavara)", "Thursday (Guruvara)", "Friday (Shukravara)", "Saturday (Shanivara)"];

  const VIMSHOTTARI_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
  const VIMSHOTTARI_YEARS = {
    Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17
  };

  // Curated Indian & global cities with exact coordinates, standard UTC offset & IANA timezone
  // (Plus live search across ALL cities worldwide via Open-Meteo / OpenStreetMap Nominatim!)
  const CITIES = [
    // India
    { name: "Pune, Maharashtra, India", lat: 18.5204, lon: 73.8567, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Mumbai, Maharashtra, India", lat: 19.0760, lon: 72.8777, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "New Delhi, India", lat: 28.6139, lon: 77.2090, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Bengaluru, Karnataka, India", lat: 12.9716, lon: 77.5946, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Hyderabad, Telangana, India", lat: 17.3850, lon: 78.4867, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Chennai, Tamil Nadu, India", lat: 13.0827, lon: 80.2707, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Kolkata, West Bengal, India", lat: 22.5726, lon: 88.3639, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Ahmedabad, Gujarat, India", lat: 23.0225, lon: 72.5714, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Nagpur, Maharashtra, India", lat: 21.1458, lon: 79.0882, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Nashik, Maharashtra, India", lat: 19.9975, lon: 73.7898, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Kolhapur, Maharashtra, India", lat: 16.7050, lon: 74.2433, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Chhatrapati Sambhajinagar, Maharashtra, India", lat: 19.8762, lon: 75.3433, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Solapur, Maharashtra, India", lat: 17.6599, lon: 75.9064, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Satara, Maharashtra, India", lat: 17.6805, lon: 74.0183, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Thane, Maharashtra, India", lat: 19.2183, lon: 72.9781, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Jaipur, Rajasthan, India", lat: 26.9124, lon: 75.7873, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Varanasi, Uttar Pradesh, India", lat: 25.3176, lon: 82.9739, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Ayodhya, Uttar Pradesh, India", lat: 26.7922, lon: 82.1998, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Prayagraj, Uttar Pradesh, India", lat: 25.4358, lon: 81.8463, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Lucknow, Uttar Pradesh, India", lat: 26.8467, lon: 80.9462, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Ujjain, Madhya Pradesh, India", lat: 23.1765, lon: 75.7885, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Indore, Madhya Pradesh, India", lat: 22.7196, lon: 75.8577, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Bhopal, Madhya Pradesh, India", lat: 23.2599, lon: 77.4126, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Surat, Gujarat, India", lat: 21.1702, lon: 72.8311, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Vadodara, Gujarat, India", lat: 22.3072, lon: 73.1812, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Rajkot, Gujarat, India", lat: 22.3039, lon: 70.8022, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Haridwar, Uttarakhand, India", lat: 29.9457, lon: 78.1642, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Dehradun, Uttarakhand, India", lat: 30.3165, lon: 78.0322, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Panaji, Goa, India", lat: 15.4909, lon: 73.8278, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Kochi, Kerala, India", lat: 9.9312, lon: 76.2673, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Thiruvananthapuram, Kerala, India", lat: 8.5241, lon: 76.9366, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Madurai, Tamil Nadu, India", lat: 9.9252, lon: 78.1198, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Tirupati, Andhra Pradesh, India", lat: 13.6288, lon: 79.4192, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Visakhapatnam, Andhra Pradesh, India", lat: 17.6868, lon: 83.2185, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Bhubaneswar, Odisha, India", lat: 20.2961, lon: 85.8245, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Puri, Odisha, India", lat: 19.8135, lon: 85.8312, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Patna, Bihar, India", lat: 25.5941, lon: 85.1376, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Guwahati, Assam, India", lat: 26.1445, lon: 91.7362, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Amritsar, Punjab, India", lat: 31.6340, lon: 74.8723, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Chandigarh, India", lat: 30.7333, lon: 76.7794, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Shimla, Himachal Pradesh, India", lat: 31.1048, lon: 77.1734, tz: 5.5, tzName: "Asia/Kolkata" },
    { name: "Srinagar, Jammu & Kashmir, India", lat: 34.0837, lon: 74.7973, tz: 5.5, tzName: "Asia/Kolkata" },
    // South Asia & Middle East
    { name: "Kathmandu, Nepal", lat: 27.7172, lon: 85.3240, tz: 5.75, tzName: "Asia/Kathmandu" },
    { name: "Colombo, Sri Lanka", lat: 6.9271, lon: 79.8612, tz: 5.5, tzName: "Asia/Colombo" },
    { name: "Dhaka, Bangladesh", lat: 23.8103, lon: 90.4125, tz: 6, tzName: "Asia/Dhaka" },
    { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708, tz: 4, tzName: "Asia/Dubai" },
    { name: "Abu Dhabi, UAE", lat: 24.4539, lon: 54.3773, tz: 4, tzName: "Asia/Dubai" },
    { name: "Doha, Qatar", lat: 25.2854, lon: 51.5310, tz: 3, tzName: "Asia/Qatar" },
    { name: "Muscat, Oman", lat: 23.5880, lon: 58.3829, tz: 4, tzName: "Asia/Muscat" },
    { name: "Riyadh, Saudi Arabia", lat: 24.7136, lon: 46.6753, tz: 3, tzName: "Asia/Riyadh" },
    { name: "Istanbul, Turkey", lat: 41.0082, lon: 28.9784, tz: 3, tzName: "Europe/Istanbul" },
    // East & Southeast Asia
    { name: "Singapore", lat: 1.3521, lon: 103.8198, tz: 8, tzName: "Asia/Singapore" },
    { name: "Kuala Lumpur, Malaysia", lat: 3.1390, lon: 101.6869, tz: 8, tzName: "Asia/Kuala_Lumpur" },
    { name: "Bangkok, Thailand", lat: 13.7563, lon: 100.5018, tz: 7, tzName: "Asia/Bangkok" },
    { name: "Jakarta, Indonesia", lat: -6.2088, lon: 106.8456, tz: 7, tzName: "Asia/Jakarta" },
    { name: "Denpasar (Bali), Indonesia", lat: -8.6705, lon: 115.2126, tz: 8, tzName: "Asia/Makassar" },
    { name: "Manila, Philippines", lat: 14.5995, lon: 120.9842, tz: 8, tzName: "Asia/Manila" },
    { name: "Hong Kong", lat: 22.3193, lon: 114.1694, tz: 8, tzName: "Asia/Hong_Kong" },
    { name: "Beijing, China", lat: 39.9042, lon: 116.4074, tz: 8, tzName: "Asia/Shanghai" },
    { name: "Shanghai, China", lat: 31.2304, lon: 121.4737, tz: 8, tzName: "Asia/Shanghai" },
    { name: "Taipei, Taiwan", lat: 25.0330, lon: 121.5654, tz: 8, tzName: "Asia/Taipei" },
    { name: "Seoul, South Korea", lat: 37.5665, lon: 126.9780, tz: 9, tzName: "Asia/Seoul" },
    { name: "Tokyo, Japan", lat: 35.6762, lon: 139.6503, tz: 9, tzName: "Asia/Tokyo" },
    // Europe
    { name: "London, United Kingdom", lat: 51.5072, lon: -0.1276, tz: 0, tzName: "Europe/London" },
    { name: "Dublin, Ireland", lat: 53.3498, lon: -6.2603, tz: 0, tzName: "Europe/Dublin" },
    { name: "Paris, France", lat: 48.8566, lon: 2.3522, tz: 1, tzName: "Europe/Paris" },
    { name: "Amsterdam, Netherlands", lat: 52.3676, lon: 4.9041, tz: 1, tzName: "Europe/Amsterdam" },
    { name: "Brussels, Belgium", lat: 50.8503, lon: 4.3517, tz: 1, tzName: "Europe/Brussels" },
    { name: "Zurich, Switzerland", lat: 47.3769, lon: 8.5417, tz: 1, tzName: "Europe/Zurich" },
    { name: "Berlin, Germany", lat: 52.5200, lon: 13.4050, tz: 1, tzName: "Europe/Berlin" },
    { name: "Munich, Germany", lat: 48.1351, lon: 11.5820, tz: 1, tzName: "Europe/Munich" },
    { name: "Frankfurt, Germany", lat: 50.1109, lon: 8.6821, tz: 1, tzName: "Europe/Berlin" },
    { name: "Madrid, Spain", lat: 40.4168, lon: -3.7038, tz: 1, tzName: "Europe/Madrid" },
    { name: "Barcelona, Spain", lat: 41.3874, lon: 2.1686, tz: 1, tzName: "Europe/Madrid" },
    { name: "Lisbon, Portugal", lat: 38.7223, lon: -9.1393, tz: 0, tzName: "Europe/Lisbon" },
    { name: "Rome, Italy", lat: 41.9028, lon: 12.4964, tz: 1, tzName: "Europe/Rome" },
    { name: "Milan, Italy", lat: 45.4642, lon: 9.1900, tz: 1, tzName: "Europe/Rome" },
    { name: "Vienna, Austria", lat: 48.2082, lon: 16.3738, tz: 1, tzName: "Europe/Vienna" },
    { name: "Prague, Czechia", lat: 50.0755, lon: 14.4378, tz: 1, tzName: "Europe/Prague" },
    { name: "Stockholm, Sweden", lat: 59.3293, lon: 18.0686, tz: 1, tzName: "Europe/Stockholm" },
    { name: "Athens, Greece", lat: 37.9838, lon: 23.7275, tz: 2, tzName: "Europe/Athens" },
    { name: "Moscow, Russia", lat: 55.7558, lon: 37.6173, tz: 3, tzName: "Europe/Moscow" },
    // North & South America
    { name: "New York, USA", lat: 40.7128, lon: -74.0060, tz: -5, tzName: "America/New_York" },
    { name: "Boston, USA", lat: 42.3601, lon: -71.0589, tz: -5, tzName: "America/New_York" },
    { name: "Washington, D.C., USA", lat: 38.9072, lon: -77.0369, tz: -5, tzName: "America/New_York" },
    { name: "Miami, USA", lat: 25.7617, lon: -80.1918, tz: -5, tzName: "America/New_York" },
    { name: "Atlanta, USA", lat: 33.7490, lon: -84.3880, tz: -5, tzName: "America/New_York" },
    { name: "Chicago, USA", lat: 41.8781, lon: -87.6298, tz: -6, tzName: "America/Chicago" },
    { name: "Dallas, USA", lat: 32.7767, lon: -96.7970, tz: -6, tzName: "America/Chicago" },
    { name: "Houston, USA", lat: 29.7604, lon: -95.3698, tz: -6, tzName: "America/Chicago" },
    { name: "Denver, USA", lat: 39.7392, lon: -104.9903, tz: -7, tzName: "America/Denver" },
    { name: "Phoenix, USA", lat: 33.4484, lon: -112.0740, tz: -7, tzName: "America/Phoenix" },
    { name: "Los Angeles, USA", lat: 34.0522, lon: -118.2437, tz: -8, tzName: "America/Los_Angeles" },
    { name: "San Francisco, USA", lat: 37.7749, lon: -122.4194, tz: -8, tzName: "America/Los_Angeles" },
    { name: "Seattle, USA", lat: 47.6062, lon: -122.3321, tz: -8, tzName: "America/Los_Angeles" },
    { name: "Honolulu, USA", lat: 21.3069, lon: -157.8583, tz: -10, tzName: "Pacific/Honolulu" },
    { name: "Toronto, Canada", lat: 43.6532, lon: -79.3832, tz: -5, tzName: "America/Toronto" },
    { name: "Montreal, Canada", lat: 45.5017, lon: -73.5673, tz: -5, tzName: "America/Toronto" },
    { name: "Vancouver, Canada", lat: 49.2827, lon: -123.1207, tz: -8, tzName: "America/Vancouver" },
    { name: "Mexico City, Mexico", lat: 19.4326, lon: -99.1332, tz: -6, tzName: "America/Mexico_City" },
    { name: "São Paulo, Brazil", lat: -23.5505, lon: -46.6333, tz: -3, tzName: "America/Sao_Paulo" },
    { name: "Rio de Janeiro, Brazil", lat: -22.9068, lon: -43.1729, tz: -3, tzName: "America/Sao_Paulo" },
    { name: "Buenos Aires, Argentina", lat: -34.6037, lon: -58.3816, tz: -3, tzName: "America/Argentina/Buenos_Aires" },
    // Oceania & Africa
    { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093, tz: 10, tzName: "Australia/Sydney" },
    { name: "Melbourne, Australia", lat: -37.8136, lon: 144.9631, tz: 10, tzName: "Australia/Melbourne" },
    { name: "Brisbane, Australia", lat: -27.4705, lon: 153.0260, tz: 10, tzName: "Australia/Brisbane" },
    { name: "Perth, Australia", lat: -31.9505, lon: 115.8605, tz: 8, tzName: "Australia/Perth" },
    { name: "Auckland, New Zealand", lat: -36.8485, lon: 174.7633, tz: 12, tzName: "Pacific/Auckland" },
    { name: "Port Louis, Mauritius", lat: -20.1609, lon: 57.5012, tz: 4, tzName: "Indian/Mauritius" },
    { name: "Johannesburg, South Africa", lat: -26.2041, lon: 28.0473, tz: 2, tzName: "Africa/Johannesburg" },
    { name: "Cape Town, South Africa", lat: -33.9249, lon: 18.4241, tz: 2, tzName: "Africa/Johannesburg" },
    { name: "Nairobi, Kenya", lat: -1.2921, lon: 36.8219, tz: 3, tzName: "Africa/Nairobi" },
    { name: "Cairo, Egypt", lat: 30.0444, lon: 31.2357, tz: 2, tzName: "Africa/Cairo" },
    { name: "Lagos, Nigeria", lat: 6.5244, lon: 3.3792, tz: 1, tzName: "Africa/Lagos" }
  ];

  // Fix Munich's IANA timezone name cleanly via Europe/Berlin (same zone) — handled in helper too
  function computeTzOffsetForDate(tzName, dateStr, timeStr, fallbackOffset) {
    const fb = Number(fallbackOffset);
    if (!tzName || typeof Intl === "undefined" || !Intl.DateTimeFormat) {
      return isNaN(fb) ? 5.5 : fb;
    }
    try {
      const zone = tzName === "Europe/Munich" ? "Europe/Berlin" : tzName;
      const dParts = dateStr ? String(dateStr).split("-").map(Number) : null;
      const tParts = timeStr ? String(timeStr).split(":").map(Number) : [12, 0];
      const y = dParts && dParts.length === 3 && !isNaN(dParts[0]) ? dParts[0] : new Date().getUTCFullYear();
      const m = dParts && dParts.length === 3 && !isNaN(dParts[1]) ? dParts[1] : (new Date().getUTCMonth() + 1);
      const d = dParts && dParts.length === 3 && !isNaN(dParts[2]) ? dParts[2] : new Date().getUTCDate();
      const hh = !isNaN(tParts[0]) ? tParts[0] : 12;
      const mm = !isNaN(tParts[1]) ? tParts[1] : 0;

      // Approximate UTC timestamp for local wall time, then read exact zone wall clock offset
      const utcGuess = Date.UTC(y, m - 1, d, hh, mm, 0);
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: zone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      });
      const parts = {};
      fmt.formatToParts(new Date(utcGuess)).forEach((p) => {
        if (p.type !== "literal") parts[p.type] = Number(p.value);
      });
      const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour % 24, parts.minute, parts.second || 0);
      const diffHours = (asUtc - utcGuess) / 3600000;
      return Math.round(diffHours * 4) / 4; // handles :00, :15, :30, :45 offsets (e.g., 5.5, 5.75, 12.75)
    } catch {
      return isNaN(fb) ? 5.5 : fb;
    }
  }

  // Julian Day (UT) from UTC calendar date & decimal hours
  function toJulianDay(year, month, day, utcHours) {
    let y = year;
    let m = month;
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + utcHours / 24 + B - 1524.5;
  }

  // Lahiri (Chitrapaksha) Ayanamsa in degrees (calibrated to 23°51'25.5" at J2000.0)
  function lahiriAyanamsa(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    return 23.85708 + 1.3969713 * T + 0.0003086 * T * T;
  }

  // Mean obliquity of ecliptic (degrees)
  function obliquityEcliptic(T) {
    return 23.43929111 - 0.01300417 * T - 0.000000164 * T * T + 0.000000503 * T * T * T;
  }

  // Solve Kepler's equation E - e*sin(E) = M (radians)
  function solveKepler(Mrad, e) {
    let E = Mrad + e * Math.sin(Mrad) * (1 + e * Math.cos(Mrad));
    for (let i = 0; i < 8; i += 1) {
      const dE = (E - e * Math.sin(E) - Mrad) / (1 - e * Math.cos(E));
      E -= dE;
      if (Math.abs(dE) < 1e-9) break;
    }
    return E;
  }

  // Sun geocentric tropical longitude & heliocentric Earth coordinates (AU)
  function sunGeoAndEarthHelio(T) {
    const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    const e = 0.016708634 - 0.000042037 * T - 0.0000001267 * T * T;
    const Mr = M * DEG;
    const C =
      (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) +
      (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) +
      0.000289 * Math.sin(3 * Mr);
    const trueLon = norm360(L0 + C);
    const nu = (M + C) * DEG;
    const R = (1.000001018 * (1 - e * e)) / (1 + e * Math.cos(nu));
    const omega = 125.04 - 1934.136 * T;
    const appLon = norm360(trueLon - 0.00569 - 0.00478 * Math.sin(omega * DEG));

    // Earth heliocentric ecliptic coordinates (opposite to geocentric Sun)
    const earthLon = norm360(trueLon + 180) * DEG;
    const ex = R * Math.cos(earthLon);
    const ey = R * Math.sin(earthLon);
    return { lon: appLon, ex, ey, ez: 0, R };
  }

  // Moon geocentric apparent tropical longitude (Meeus Ch. 47 major periodic terms)
  function moonTropicalLon(T) {
    const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841 - T * T * T * T / 65194000);
    const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T * T * T / 545868 - T * T * T * T / 113065000);
    const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T + T * T * T / 24490000);
    const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T * T * T / 69699 - T * T * T * T / 14712000);
    const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T * T * T / 3526000 + T * T * T * T / 863310000);
    const E = 1 - 0.002516 * T - 0.0000074 * T * T;

    const terms = [
      [0, 0, 1, 0, 6288774],
      [2, 0, -1, 0, 1274027],
      [2, 0, 0, 0, 658314],
      [0, 0, 2, 0, 213618],
      [0, 1, 0, 0, -185116],
      [0, 0, 0, 2, -114332],
      [2, 0, -2, 0, 58793],
      [2, -1, -1, 0, 57066],
      [2, 0, 1, 0, 53322],
      [2, -1, 0, 0, 45758],
      [0, 1, -1, 0, -40923],
      [1, 0, 0, 0, -34720],
      [0, 1, 1, 0, -30383],
      [2, 0, 0, -2, 15327],
      [0, 0, 1, 2, -12528],
      [0, 0, 1, -2, 10980],
      [4, 0, -1, 0, 10675],
      [0, 0, 3, 0, 10034],
      [4, 0, -2, 0, 8548],
      [2, 1, -1, 0, -7888],
      [2, 1, 0, 0, -6766],
      [1, 0, -1, 0, -5163],
      [1, 1, 0, 0, 4987],
      [2, -1, 1, 0, 4036],
      [2, 0, 2, 0, 3994],
      [4, 0, 0, 0, 3861],
      [2, 0, -3, 0, 3665],
      [0, 1, -2, 0, -2689],
      [2, 0, -1, 2, -2602],
      [2, -1, -2, 0, 2390],
      [1, 0, 1, 0, -2348],
      [2, -2, 0, 0, 2236],
      [0, 1, 2, 0, -2120],
      [0, 2, 0, 0, -2069],
      [2, -2, -1, 0, 2048],
      [2, 0, 1, -2, -1773],
      [2, 0, 0, 2, -1595],
      [4, -1, -1, 0, 1215]
    ];

    let sumL = 0;
    for (let i = 0; i < terms.length; i += 1) {
      const [cD, cM, cMp, cF, coeff] = terms[i];
      let eFactor = 1;
      if (Math.abs(cM) === 1) eFactor = E;
      else if (Math.abs(cM) === 2) eFactor = E * E;
      const arg = (cD * D + cM * M + cMp * Mp + cF * F) * DEG;
      sumL += coeff * eFactor * Math.sin(arg);
    }

    const A1 = norm360(119.75 + 131.849 * T);
    const A2 = norm360(53.09 + 479264.290 * T);
    sumL += 3958 * Math.sin(A1 * DEG) + 1962 * Math.sin((Lp - F) * DEG) + 318 * Math.sin(A2 * DEG);

    const omega = 125.04452 - 1934.136261 * T;
    const nutation = -0.00478 * Math.sin(omega * DEG);
    return norm360(Lp + sumL / 1000000 + nutation);
  }

  // Standish / JPL J2000 Keplerian elements (rates per Julian century, epoch J2000.0)
  // Valid for 1800 AD – 2050 AD (and smooth across 1900–2100)
  const PLANET_ELEMENTS = {
    Mercury: {
      a: [0.38709927, 0.00000037],
      e: [0.20563593, 0.00001906],
      i: [7.00497902, -0.00594749],
      L: [252.25032350, 149472.67411175],
      wb: [77.45779628, 0.16047689],
      om: [48.33076593, -0.12534081]
    },
    Venus: {
      a: [0.72333566, 0.00000390],
      e: [0.00677672, -0.00004107],
      i: [3.39467605, -0.00078890],
      L: [181.97909950, 58517.81538729],
      wb: [131.60246718, 0.00268329],
      om: [76.67984255, -0.27769418]
    },
    Mars: {
      a: [1.52371034, 0.00001847],
      e: [0.09339410, 0.00007882],
      i: [1.84969142, -0.00813131],
      L: [-4.55343205, 19140.30268499],
      wb: [-23.94362959, 0.44441088],
      om: [49.55953891, -0.29257343]
    },
    Jupiter: {
      a: [5.20288700, -0.00011607],
      e: [0.04838624, -0.00013253],
      i: [1.30439695, -0.00183714],
      L: [34.39644051, 3034.74612775],
      wb: [14.72847983, 0.21252668],
      om: [100.47390909, 0.20469106]
    },
    Saturn: {
      a: [9.53667594, -0.00125060],
      e: [0.05386179, -0.00050991],
      i: [2.48599187, 0.00193609],
      L: [49.95424423, 1222.49362201],
      wb: [92.59887831, -0.41897216],
      om: [113.66242448, -0.28867794]
    },
    Uranus: {
      a: [19.18916464, -0.00196176],
      e: [0.04725744, -0.00004397],
      i: [0.77263783, -0.00242939],
      L: [313.23810451, 428.48202785],
      wb: [170.95427630, 0.40805281],
      om: [74.01692503, 0.04240589]
    },
    Neptune: {
      a: [30.06992276, 0.00026291],
      e: [0.00859048, 0.00005105],
      i: [1.77004347, 0.00035372],
      L: [-55.12002969, 218.45945325],
      wb: [44.96476227, -0.32241464],
      om: [131.78422574, -0.00508664]
    },
    Pluto: {
      a: [39.48211675, -0.00031596],
      e: [0.24882730, 0.00005170],
      i: [17.14001206, 0.00004818],
      L: [238.92903833, 145.20780515],
      wb: [224.06891629, -0.04062942],
      om: [110.30393684, -0.01183482]
    }
  };

  function planetHelioXYZ(name, T) {
    const el = PLANET_ELEMENTS[name];
    const a = el.a[0] + el.a[1] * T;
    const e = el.e[0] + el.e[1] * T;
    const inc = (el.i[0] + el.i[1] * T) * DEG;
    const L = norm360(el.L[0] + el.L[1] * T);
    const wb = el.wb[0] + el.wb[1] * T;
    const om = (el.om[0] + el.om[1] * T) * DEG;
    const argP = (wb - (el.om[0] + el.om[1] * T)) * DEG;

    // Mutual Jupiter-Saturn great inequality correction (improves outer-planet accuracy to ~0.1°)
    let dL = 0;
    if (name === "Jupiter" || name === "Saturn") {
      const mj = norm360(19.8950 + 3034.9057 * T) * DEG;
      const ms = norm360(316.9670 + 1222.1138 * T) * DEG;
      const phi = 2 * mj - 5 * ms;
      if (name === "Jupiter") {
        dL = -0.332 * Math.sin(phi - 67.6 * DEG) - 0.056 * Math.sin(2 * mj - 2 * ms + 21 * DEG) + 0.042 * Math.sin(3 * mj - 5 * ms + 21 * DEG);
      } else {
        dL = 0.812 * Math.sin(phi - 67.6 * DEG) - 0.229 * Math.cos(2 * mj - 4 * ms - 2 * DEG) + 0.119 * Math.sin(mj - 2 * ms - 3 * DEG);
      }
    }

    const M = norm180(L - wb + dL) * DEG;
    const E = solveKepler(M, e);
    const xp = a * (Math.cos(E) - e);
    const yp = a * Math.sqrt(1 - e * e) * Math.sin(E);

    const cosW = Math.cos(argP), sinW = Math.sin(argP);
    const cosO = Math.cos(om), sinO = Math.sin(om);
    const cosI = Math.cos(inc), sinI = Math.sin(inc);

    const x = (cosW * cosO - sinW * sinO * cosI) * xp + (-sinW * cosO - cosW * sinO * cosI) * yp;
    const y = (cosW * sinO + sinW * cosO * cosI) * xp + (-sinW * sinO + cosW * cosO * cosI) * yp;
    const z = (sinW * sinI) * xp + (cosW * sinI) * yp;
    return { x, y, z };
  }

  function planetTropicalLon(name, T, earth) {
    const p = planetHelioXYZ(name, T);
    const dx = p.x - earth.ex;
    const dy = p.y - earth.ey;
    return norm360(Math.atan2(dy, dx) * RAD);
  }

  function meanRahuTropicalLon(T) {
    return norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T + T * T * T / 450000);
  }

  // Ascendant (Lagna) tropical longitude in degrees
  function computeAscendantTropical(jd, latDeg, lonDeg) {
    const T = (jd - 2451545.0) / 36525.0;
    const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000);
    const lst = norm360(gmst + lonDeg) * DEG;
    const eps = obliquityEcliptic(T) * DEG;
    const phi = latDeg * DEG;

    const y = Math.cos(lst);
    const x = -(Math.sin(lst) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps));
    return norm360(Math.atan2(y, x) * RAD);
  }

  function zodiacDetails(sidLon) {
    const lon = norm360(sidLon);
    const signIndex = Math.floor(lon / 30);
    const degInSign = lon - signIndex * 30;
    const rashi = RASHIS[signIndex];

    const nakSpan = 360 / 27;
    const nakIndex = Math.floor(lon / nakSpan);
    const nakPos = lon - nakIndex * nakSpan;
    const pada = Math.floor(nakPos / (nakSpan / 4)) + 1;
    const nakshatra = NAKSHATRAS[nakIndex];

    return {
      sidLon: lon,
      signIndex,
      degInSign,
      degLabel: formatDegMin(degInSign),
      rashi,
      nakIndex,
      nakPosFrac: nakPos / nakSpan,
      nakshatra,
      pada
    };
  }

  function buildVimshottari(birthDateUtcMs, moonNak) {
    const startIdx = VIMSHOTTARI_ORDER.indexOf(moonNak.nakshatra.lord);
    const totalYearsFirst = VIMSHOTTARI_YEARS[moonNak.nakshatra.lord];
    const remFrac = 1 - moonNak.nakPosFrac;
    const firstYearsRem = totalYearsFirst * remFrac;
    const yearMs = 365.2425 * 24 * 3600 * 1000;
    const nowMs = Date.now();

    const list = [];
    let cursorMs = birthDateUtcMs;
    for (let i = 0; i < 9; i += 1) {
      const planet = VIMSHOTTARI_ORDER[(startIdx + i) % 9];
      const durYears = i === 0 ? firstYearsRem : VIMSHOTTARI_YEARS[planet];
      const endMs = cursorMs + durYears * yearMs;
      const startDate = new Date(cursorMs);
      const endDate = new Date(endMs);
      list.push({
        planet,
        years: Number(durYears.toFixed(1)),
        fullYears: VIMSHOTTARI_YEARS[planet],
        startDate: startDate.toISOString().slice(0, 10),
        endDate: endDate.toISOString().slice(0, 10),
        isCurrent: nowMs >= cursorMs && nowMs < endMs,
        isBirthDasha: i === 0
      });
      cursorMs = endMs;
    }
    return {
      birthLord: moonNak.nakshatra.lord,
      balanceYears: Number(firstYearsRem.toFixed(2)),
      timeline: list
    };
  }

  function buildSadhanaGuidance(chart) {
    const tattvaCounts = { Fire: 0, Earth: 0, Air: 0, Water: 0 };
    tattvaCounts[chart.lagna.rashi.element] += 2;
    chart.planets.forEach((p) => {
      if (p.isOuter) return; // keep classical 9-graha balance for personal sadhana guidance
      if (p.code === "Mo") tattvaCounts[p.rashi.element] += 2;
      else if (p.code === "Su") tattvaCounts[p.rashi.element] += 1.5;
      else if (p.code === "Ra" || p.code === "Ke") tattvaCounts[p.rashi.element] += 0.5;
      else tattvaCounts[p.rashi.element] += 1;
    });

    const sortedTattva = Object.entries(tattvaCounts).sort((a, b) => b[1] - a[1]);
    const dominantElement = sortedTattva[0][0];

    const tattvaGuide = {
      Fire: {
        label: "Agni (Fire) Dominant",
        path: "Karma & Bhakti Yoga (Channeling passion into selfless action & bright devotion)",
        navaBhakti: "Dasyam (Selfless Service) & Kirtanam (Energetic Chanting)",
        daily: "Morning Surya Arghya, brisk pranayama (followed by calm exhalations), and vigorous stotra recitation help channel fiery energy into steady devotion.",
        remedy: "Cultivate patience, humility, and cooling evening silence; offer water to the Sun or visit Shiva/Hanuman temples on Tuesdays or Sundays."
      },
      Earth: {
        label: "Prithvi (Earth) Dominant",
        path: "Archana & Karma Yoga (Grounded, steady, tangible daily worship)",
        navaBhakti: "Archanam (Daily Puja) & Padasevanam (Caring Service)",
        daily: "A simple, consistent home altar ritual — lighting a lamp, offering fresh flowers/water, and keeping exact daily timing — brings deep inner stability.",
        remedy: "Avoid stubborn rigidity; add gratitude walks in nature, simple charity (anna-daan), and heartfelt bhajan listening."
      },
      Air: {
        label: "Vayu (Air) Dominant",
        path: "Jnana & Dhyana Yoga (Clarity of inquiry, breath, and mantra)",
        navaBhakti: "Shravanam (Attentive Listening) & Smaranam (Continuous Remembrance)",
        daily: "Slow Anulom-Vilom pranayama, quiet Gita/Upanishad reading (Swadhyaya), and listening to soothing stotras calm an active, curious mind.",
        remedy: "Reduce multitasking during prayer; keep a short written reflection journal and chant a single steady mantra instead of switching often."
      },
      Water: {
        label: "Jala (Water) Dominant",
        path: "Bhakti Yoga (Heart-centered love, surrender & emotional devotion)",
        navaBhakti: "Sakhyam (Sacred Friendship) & Atmanivedanam (Loving Surrender)",
        daily: "Evening diya worship, soulful kirtan/abhang singing, and gentle heart-focused meditation turn sensitivity into radiant peace.",
        remedy: "Protect emotional boundaries with grounding sleep & sattvic diet; offer water/milk abhishek mentally or at a nearby shrine on Mondays."
      }
    };

    const atmaGuidance = {
      Sun: "Your soul learns through humility, integrity, and luminous leadership without ego. Surya Namaskar & Gayatri Mantra nourish your inner light.",
      Moon: "Your soul blossoms through emotional compassion, nurturing care, and inner peace. Om Namah Shivaya & calm evening reflection stabilize the heart.",
      Mars: "Your soul refines courage into righteous protection and non-violence. Hanuman Chalisa & selfless physical service channel Mars gracefully.",
      Mercury: "Your soul matures through truthful speech, sacred study, and joyful discernment. Vishnu Sahasranama & Ganesha Atharvashirsha support clarity.",
      Jupiter: "Your soul thrives on wisdom, reverence for gurus, and generous teaching. Guru Stotram, Datta Upasana & Gita contemplation deepen grace.",
      Venus: "Your soul awakens through sacred beauty, gratitude, music, and honoring harmony. Devi stotras, Sri Suktam & devotional singing uplift Venus.",
      Saturn: "Your soul grows through patience, discipline, simplicity, and service to the humble. Steady daily japa, Hanuman worship & Shani-day charity bring deep resilience."
    };

    const ninthSign = RASHIS[(chart.lagna.signIndex + 8) % 12];
    const fifthSign = RASHIS[(chart.lagna.signIndex + 4) % 12];
    const moonRashi = chart.planets.find((p) => p.code === "Mo").rashi;
    const akName = chart.atmakaraka ? chart.atmakaraka.name : "Sun";
    const activeDasha = chart.vimshottari.timeline.find((d) => d.isCurrent);

    return {
      dominantElement,
      tattvaCounts,
      tattvaInfo: tattvaGuide[dominantElement],
      atmaNote: atmaGuidance[akName] || atmaGuidance.Sun,
      ishtaHint: `5th House (Mantra / Purva Punya) is ${fifthSign.sa} (${fifthSign.en}, ruled by ${fifthSign.lord}) and 9th House (Dharma / Grace) is ${ninthSign.sa} (${ninthSign.en}, ruled by ${ninthSign.lord}). Traditional focus points gently toward ${fifthSign.deity} and ${ninthSign.deity}.`,
      jyotirlinga: moonRashi.jyotirlinga,
      moonSign: `${moonRashi.sa} (${moonRashi.en})`,
      dashaNote: activeDasha
        ? `Currently running ${activeDasha.planet} Mahadasha (${activeDasha.startDate.slice(0, 4)}–${activeDasha.endDate.slice(0, 4)}). Honor this cycle by pairing your daily sadhana with patience and gratitude.`
        : "Review your Vimshottari Mahadasha timeline above to align long-term spiritual resolutions."
    };
  }

  function computeChart(input) {
    if (!input || !input.date || !input.time) {
      throw new Error("Please enter both your Date of Birth and Time of Birth.");
    }
    const dateParts = String(input.date).trim().split("-").map(Number);
    const timeParts = String(input.time).trim().split(":").map(Number);
    if (dateParts.length !== 3 || dateParts.some(isNaN) || timeParts.length < 2 || isNaN(timeParts[0]) || isNaN(timeParts[1])) {
      throw new Error("Please provide a valid date (YYYY-MM-DD) and time (HH:MM).");
    }

    const lat = Number(input.lat);
    const lon = Number(input.lon);
    const tzOffset = Number(input.tzOffset);
    if (isNaN(lat) || lat < -66 || lat > 66 || isNaN(lon) || lon < -180 || lon > 180) {
      throw new Error("Please provide valid latitude (-66 to 66) and longitude (-180 to 180) for your birthplace.");
    }
    if (isNaN(tzOffset) || tzOffset < -12 || tzOffset > 14) {
      throw new Error("Please provide a valid UTC timezone offset (e.g., 5.5 for India IST).");
    }

    const [year, month, day] = dateParts;
    const [hour, minute] = timeParts;
    const localHours = hour + minute / 60;
    const utcHours = localHours - tzOffset;

    const jd = toJulianDay(year, month, day, utcHours);
    const T = (jd - 2451545.0) / 36525.0;
    const ayan = lahiriAyanamsa(jd);

    const birthUtcMs = Date.UTC(year, month - 1, day, hour, minute) - tzOffset * 3600 * 1000;
    const localDateObj = new Date(year, month - 1, day);
    const vara = VARAS[localDateObj.getDay()];

    // Ascendant (Lagna)
    const lagnaTrop = computeAscendantTropical(jd, lat, lon);
    const lagna = zodiacDetails(lagnaTrop - ayan);

    // Day offset for retrograde check
    const dtDays = 0.5;
    const Tprev = (jd - dtDays - 2451545.0) / 36525.0;
    const Tnext = (jd + dtDays - 2451545.0) / 36525.0;

    const sunNow = sunGeoAndEarthHelio(T);
    const earthPrev = sunGeoAndEarthHelio(Tprev);
    const earthNext = sunGeoAndEarthHelio(Tnext);

    const moonTrop = moonTropicalLon(T);
    const rahuTrop = meanRahuTropicalLon(T);

    const rawBodies = [
      { name: "Sun", mr: "सूर्य", code: "Su", trop: sunNow.lon, retro: false },
      { name: "Moon", mr: "चंद्र", code: "Mo", trop: moonTrop, retro: false }
    ];

    const planetNames = [
      { name: "Mars", mr: "मंगळ", code: "Ma", isOuter: false },
      { name: "Mercury", mr: "बुध", code: "Me", isOuter: false },
      { name: "Jupiter", mr: "गुरु", code: "Ju", isOuter: false },
      { name: "Venus", mr: "शुक्र", code: "Ve", isOuter: false },
      { name: "Saturn", mr: "शनी", code: "Sa", isOuter: false },
      { name: "Uranus", mr: "हर्षल", code: "Ur", isOuter: true },
      { name: "Neptune", mr: "वरुण", code: "Ne", isOuter: true },
      { name: "Pluto", mr: "यम", code: "Pl", isOuter: true }
    ];

    const classicalMid = [];
    const outerMid = [];
    planetNames.forEach((pm) => {
      const lonNow = planetTropicalLon(pm.name, T, sunNow);
      const lonPrev = planetTropicalLon(pm.name, Tprev, earthPrev);
      const lonNext = planetTropicalLon(pm.name, Tnext, earthNext);
      const speed = norm180(lonNext - lonPrev);
      const entry = {
        name: pm.name,
        mr: pm.mr,
        code: pm.code,
        trop: lonNow,
        retro: speed < 0,
        isOuter: pm.isOuter
      };
      if (pm.isOuter) outerMid.push(entry);
      else classicalMid.push(entry);
    });

    rawBodies.push(...classicalMid);
    rawBodies.push(
      { name: "Rahu", mr: "राहू", code: "Ra", trop: rahuTrop, retro: true, isOuter: false },
      { name: "Ketu", mr: "केतू", code: "Ke", trop: norm360(rahuTrop + 180), retro: true, isOuter: false }
    );
    rawBodies.push(...outerMid);

    const planets = rawBodies.map((b) => {
      const d = zodiacDetails(b.trop - ayan);
      const house = ((d.signIndex - lagna.signIndex + 12) % 12) + 1;
      return Object.assign({}, b, d, { house, isAtmakaraka: false });
    });

    // Atmakaraka: highest degree within sign among 7 classical planets (Sun through Saturn)
    const classical = planets.slice(0, 7);
    let ak = classical[0];
    classical.forEach((p) => {
      if (p.degInSign > ak.degInSign) ak = p;
    });
    ak.isAtmakaraka = true;

    // Tithi (elongation of Moon ahead of Sun, each 12°)
    const elongation = norm360(moonTrop - sunNow.lon);
    const tithiIdx = Math.floor(elongation / 12);
    const paksha = tithiIdx < 15 ? "Shukla Paksha" : "Krishna Paksha";
    const tithi = `${paksha} ${TITHIS[tithiIdx]}`;

    const sunObj = planets.find((p) => p.code === "Su");
    const moonObj = planets.find((p) => p.code === "Mo");
    const vimshottari = buildVimshottari(birthUtcMs, moonObj);

    // Whole-sign house occupancy list
    const houses = [];
    for (let h = 1; h <= 12; h += 1) {
      const sIdx = (lagna.signIndex + h - 1) % 12;
      houses.push({
        house: h,
        signIndex: sIdx,
        rashi: RASHIS[sIdx],
        planets: planets.filter((p) => p.house === h)
      });
    }

    const chart = {
      meta: {
        name: String(input.name || "").trim() || "Seeker",
        date: input.date,
        time: input.time,
        place: String(input.place || "Custom Location").trim(),
        lat,
        lon,
        tzOffset,
        tzName: input.tzName ? String(input.tzName).trim() : "",
        generatedAt: new Date().toISOString()
      },
      jd,
      ayanamsa: ayan,
      ayanamsaLabel: formatDegMin(ayan),
      vara,
      tithi,
      lagna,
      sunSign: sunObj.rashi,
      moonSign: moonObj.rashi,
      janmaNakshatra: `${moonObj.nakshatra.name} (Pada ${moonObj.pada})`,
      janmaNakshatraMr: moonObj.nakshatra.mr,
      yoni: `${moonObj.nakshatra.yoni} (${moonObj.nakshatra.yoniGender})`,
      yoniMr: `${moonObj.nakshatra.yoniMr} (${moonObj.nakshatra.yoniGenderMr})`,
      gana: moonObj.nakshatra.gana,
      ganaMr: moonObj.nakshatra.ganaMr,
      atmakaraka: ak,
      planets,
      houses,
      vimshottari
    };

    chart.guidance = buildSadhanaGuidance(chart);
    return chart;
  }

  function fetchJsonWithTimeout(url, timeoutMs = 7000) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    return fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller ? controller.signal : undefined
    }).then(async (res) => {
      if (!res.ok) throw new Error("Location search service unavailable.");
      return res.json();
    }).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  // Search ANY city, town, or village worldwide with exact IANA timezone & DST-aware offset
  async function searchPlacesWorldwide(query, dateStr, timeStr) {
    const q = String(query || "").trim();
    if (q.length < 2) throw new Error("Enter at least 2 letters of a city or town name.");

    const results = [];
    const seen = new Set();

    const pushUnique = (item) => {
      const key = `${item.name.toLowerCase()}|${item.lat.toFixed(2)}|${item.lon.toFixed(2)}`;
      if (seen.has(key)) return;
      seen.add(key);
      results.push(item);
    };

    // Primary: Open-Meteo worldwide geocoding (fast, CORS-friendly, no key, includes exact IANA timezone!)
    try {
      const omUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=en&format=json`;
      const data = await fetchJsonWithTimeout(omUrl, 6500);
      if (data && Array.isArray(data.results)) {
        data.results.forEach((it) => {
          const lat = Number(Number(it.latitude).toFixed(4));
          const lon = Number(Number(it.longitude).toFixed(4));
          const parts = [it.name, it.admin1, it.country].filter(Boolean);
          const tzName = it.timezone || "";
          const tz = computeTzOffsetForDate(tzName, dateStr, timeStr, Math.round((lon / 15) * 2) / 2);
          pushUnique({
            name: parts.join(", "),
            lat,
            lon,
            tz,
            tzName,
            source: "open-meteo"
          });
        });
      }
    } catch {
      // Fallback to OpenStreetMap Nominatim below
    }

    // Secondary / Fallback: OpenStreetMap Nominatim (great for small villages, districts, & exact spellings)
    if (results.length < 3) {
      try {
        const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=8&q=${encodeURIComponent(q)}`;
        const data = await fetchJsonWithTimeout(nomUrl, 7000);
        if (Array.isArray(data)) {
          data.forEach((item) => {
            const lat = Number(Number(item.lat).toFixed(4));
            const lon = Number(Number(item.lon).toFixed(4));
            const disp = String(item.display_name || "");
            const isIndia = disp.toLowerCase().includes("india");
            const tzName = isIndia ? "Asia/Kolkata" : "";
            const fallbackTz = isIndia ? 5.5 : Math.round((lon / 15) * 2) / 2;
            const tz = tzName ? computeTzOffsetForDate(tzName, dateStr, timeStr, fallbackTz) : fallbackTz;
            const shortName = disp.split(",").slice(0, 3).map((s) => s.trim()).filter(Boolean).join(", ");
            if (shortName) {
              pushUnique({
                name: shortName,
                lat,
                lon,
                tz,
                tzName,
                source: "nominatim"
              });
            }
          });
        }
      } catch {
        // Also check offline curated world list below
      }
    }

    // Always append any offline curated matches if online returned very few
    const ql = q.toLowerCase();
    CITIES.forEach((c) => {
      if (c.name.toLowerCase().includes(ql)) {
        const tz = computeTzOffsetForDate(c.tzName, dateStr, timeStr, c.tz);
        pushUnique({
          name: c.name,
          lat: c.lat,
          lon: c.lon,
          tz,
          tzName: c.tzName,
          source: "preset"
        });
      }
    });

    if (!results.length) {
      throw new Error("City not found. Try adding the country name (e.g., 'Paris, France') or enter Latitude & Longitude manually.");
    }
    return results.slice(0, 8);
  }

  async function geocodePlace(query, dateStr, timeStr) {
    const list = await searchPlacesWorldwide(query, dateStr, timeStr);
    return list[0];
  }

  function formatReportText(chart) {
    const lines = [
      "========================================================",
      "  अध्यात्म — Janma Kundali & Spiritual Horoscope Report",
      "========================================================",
      `Name:            ${chart.meta.name}`,
      `Date of Birth:   ${chart.meta.date}`,
      `Time of Birth:   ${chart.meta.time} (UTC${chart.meta.tzOffset >= 0 ? "+" : ""}${chart.meta.tzOffset})`,
      `Place of Birth:  ${chart.meta.place} (${chart.meta.lat}, ${chart.meta.lon})`,
      `Ayanamsa:        Lahiri (Chitrapaksha) ${chart.ayanamsaLabel}`,
      "",
      "--- Core Birth Details ---",
      `Lagna (Ascendant): ${chart.lagna.rashi.sa} (${chart.lagna.rashi.en}) ${chart.lagna.degLabel}`,
      `Chandra Rashi:     ${chart.moonSign.sa} (${chart.moonSign.en})`,
      `Surya Rashi:       ${chart.sunSign.sa} (${chart.sunSign.en})`,
      `Janma Nakshatra:   ${chart.janmaNakshatra} — ${chart.janmaNakshatraMr}`,
      `Yoni:              ${chart.yoni} — ${chart.yoniMr}`,
      `Gana:              ${chart.gana} — ${chart.ganaMr}`,
      `Vara (Weekday):    ${chart.vara}`,
      `Tithi:             ${chart.tithi}`,
      `Atmakaraka:        ${chart.atmakaraka.name} (${chart.atmakaraka.rashi.sa} ${chart.atmakaraka.degLabel})`,
      "",
      "--- Planetary Positions (Graha Sthiti + Outer Planets) ---",
      ...chart.planets.map((p) =>
        `${p.name.padEnd(8)} (${p.mr}) ${p.rashi.sa.padEnd(11)} ${p.degLabel}  H${String(p.house).padEnd(2)}  ${p.nakshatra.name} P${p.pada}${p.retro ? " [R]" : ""}${p.isAtmakaraka ? " [AK]" : ""}${p.isOuter ? " [Outer]" : ""}`
      ),
      "",
      "--- Vimshottari Mahadasha ---",
      `Birth Dasha Balance: ${chart.vimshottari.birthLord} (${chart.vimshottari.balanceYears} yrs)`,
      ...chart.vimshottari.timeline.map((d) =>
        `${d.planet.padEnd(8)} ${d.startDate} to ${d.endDate} (${d.years} yrs)${d.isCurrent ? "  <-- CURRENT" : ""}`
      ),
      "",
      "--- Sadhana & Bhakti Guidance ---",
      `Element Profile:   ${chart.guidance.tattvaInfo.label}`,
      `Primary Path:      ${chart.guidance.tattvaInfo.path}`,
      `Nava Vidha Bhakti: ${chart.guidance.tattvaInfo.navaBhakti}`,
      `Daily Sadhana:     ${chart.guidance.tattvaInfo.daily}`,
      `Atmakaraka Note:   ${chart.guidance.atmaNote}`,
      `Ishta / Houses:    ${chart.guidance.ishtaHint}`,
      `Jyotirlinga Link:  ${chart.guidance.jyotirlinga} (from Moon sign ${chart.guidance.moonSign})`,
      `Dasha Guidance:    ${chart.guidance.dashaNote}`,
      "",
      "Note: Calculated using Lahiri Sidereal Ayanamsa & Meeus orbital equations.",
      "For minute-level cusp accuracy, please confirm with a traditional Panchang or Jyotishi."
    ];
    return lines.join("\n");
  }

  window.JYOTISH_ENGINE = {
    CITIES,
    RASHIS,
    NAKSHATRAS,
    computeChart,
    computeTzOffsetForDate,
    searchPlacesWorldwide,
    geocodePlace,
    formatReportText,
    lahiriAyanamsa,
    toJulianDay
  };
})();
