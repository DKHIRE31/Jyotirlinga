// Real deterministic Sidereal Vedic (Lahiri Ayanamsa) Horoscope Engine
// Based on Jean Meeus "Astronomical Algorithms" orbital elements & spherical astronomy.
// Computes Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Rahu, Ketu, Lagna (Ascendant),
// 27 Nakshatras & Padas, Tithi, Vara, Atmakaraka, Whole-Sign Houses, and Vimshottari Mahadasha.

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

  const NAKSHATRAS = [
    { name: "Ashwini", mr: "अश्विनी", lord: "Ketu" },
    { name: "Bharani", mr: "भरणी", lord: "Venus" },
    { name: "Krittika", mr: "कृत्तिका", lord: "Sun" },
    { name: "Rohini", mr: "रोहिणी", lord: "Moon" },
    { name: "Mrigashira", mr: "मृगशीर्ष", lord: "Mars" },
    { name: "Ardra", mr: "आर्द्रा", lord: "Rahu" },
    { name: "Punarvasu", mr: "पुनर्वसु", lord: "Jupiter" },
    { name: "Pushya", mr: "पुष्य", lord: "Saturn" },
    { name: "Ashlesha", mr: "आश्लेषा", lord: "Mercury" },
    { name: "Magha", mr: "मघा", lord: "Ketu" },
    { name: "Purva Phalguni", mr: "पूर्वा फाल्गुनी", lord: "Venus" },
    { name: "Uttara Phalguni", mr: "उत्तरा फाल्गुनी", lord: "Sun" },
    { name: "Hasta", mr: "हस्त", lord: "Moon" },
    { name: "Chitra", mr: "चित्रा", lord: "Mars" },
    { name: "Swati", mr: "स्वाती", lord: "Rahu" },
    { name: "Vishakha", mr: "विशाखा", lord: "Jupiter" },
    { name: "Anuradha", mr: "अनुराधा", lord: "Saturn" },
    { name: "Jyeshtha", mr: "ज्येष्ठा", lord: "Mercury" },
    { name: "Mula", mr: "मूळ", lord: "Ketu" },
    { name: "Purva Ashadha", mr: "पूर्वाषाढा", lord: "Venus" },
    { name: "Uttara Ashadha", mr: "उत्तराषाढा", lord: "Sun" },
    { name: "Shravana", mr: "श्रवण", lord: "Moon" },
    { name: "Dhanishta", mr: "धनिष्ठा", lord: "Mars" },
    { name: "Shatabhisha", mr: "शततारका", lord: "Rahu" },
    { name: "Purva Bhadrapada", mr: "पूर्वा भाद्रपदा", lord: "Jupiter" },
    { name: "Uttara Bhadrapada", mr: "उत्तरा भाद्रपदा", lord: "Saturn" },
    { name: "Revati", mr: "रेवती", lord: "Mercury" }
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

  // Curated Indian & global cities with exact coordinates & standard UTC offset hours
  const CITIES = [
    { name: "Pune, Maharashtra, India", lat: 18.5204, lon: 73.8567, tz: 5.5 },
    { name: "Mumbai, Maharashtra, India", lat: 19.0760, lon: 72.8777, tz: 5.5 },
    { name: "New Delhi, India", lat: 28.6139, lon: 77.2090, tz: 5.5 },
    { name: "Bengaluru, Karnataka, India", lat: 12.9716, lon: 77.5946, tz: 5.5 },
    { name: "Hyderabad, Telangana, India", lat: 17.3850, lon: 78.4867, tz: 5.5 },
    { name: "Chennai, Tamil Nadu, India", lat: 13.0827, lon: 80.2707, tz: 5.5 },
    { name: "Kolkata, West Bengal, India", lat: 22.5726, lon: 88.3639, tz: 5.5 },
    { name: "Ahmedabad, Gujarat, India", lat: 23.0225, lon: 72.5714, tz: 5.5 },
    { name: "Nagpur, Maharashtra, India", lat: 21.1458, lon: 79.0882, tz: 5.5 },
    { name: "Nashik, Maharashtra, India", lat: 19.9975, lon: 73.7898, tz: 5.5 },
    { name: "Kolhapur, Maharashtra, India", lat: 16.7050, lon: 74.2433, tz: 5.5 },
    { name: "Chhatrapati Sambhajinagar, Maharashtra, India", lat: 19.8762, lon: 75.3433, tz: 5.5 },
    { name: "Solapur, Maharashtra, India", lat: 17.6599, lon: 75.9064, tz: 5.5 },
    { name: "Satara, Maharashtra, India", lat: 17.6805, lon: 74.0183, tz: 5.5 },
    { name: "Thane, Maharashtra, India", lat: 19.2183, lon: 72.9781, tz: 5.5 },
    { name: "Jaipur, Rajasthan, India", lat: 26.9124, lon: 75.7873, tz: 5.5 },
    { name: "Varanasi, Uttar Pradesh, India", lat: 25.3176, lon: 82.9739, tz: 5.5 },
    { name: "Ayodhya, Uttar Pradesh, India", lat: 26.7922, lon: 82.1998, tz: 5.5 },
    { name: "Prayagraj, Uttar Pradesh, India", lat: 25.4358, lon: 81.8463, tz: 5.5 },
    { name: "Lucknow, Uttar Pradesh, India", lat: 26.8467, lon: 80.9462, tz: 5.5 },
    { name: "Ujjain, Madhya Pradesh, India", lat: 23.1765, lon: 75.7885, tz: 5.5 },
    { name: "Indore, Madhya Pradesh, India", lat: 22.7196, lon: 75.8577, tz: 5.5 },
    { name: "Bhopal, Madhya Pradesh, India", lat: 23.2599, lon: 77.4126, tz: 5.5 },
    { name: "Surat, Gujarat, India", lat: 21.1702, lon: 72.8311, tz: 5.5 },
    { name: "Vadodara, Gujarat, India", lat: 22.3072, lon: 73.1812, tz: 5.5 },
    { name: "Rajkot, Gujarat, India", lat: 22.3039, lon: 70.8022, tz: 5.5 },
    { name: "Haridwar, Uttarakhand, India", lat: 29.9457, lon: 78.1642, tz: 5.5 },
    { name: "Dehradun, Uttarakhand, India", lat: 30.3165, lon: 78.0322, tz: 5.5 },
    { name: "Panaji, Goa, India", lat: 15.4909, lon: 73.8278, tz: 5.5 },
    { name: "Kochi, Kerala, India", lat: 9.9312, lon: 76.2673, tz: 5.5 },
    { name: "Thiruvananthapuram, Kerala, India", lat: 8.5241, lon: 76.9366, tz: 5.5 },
    { name: "Madurai, Tamil Nadu, India", lat: 9.9252, lon: 78.1198, tz: 5.5 },
    { name: "Tirupati, Andhra Pradesh, India", lat: 13.6288, lon: 79.4192, tz: 5.5 },
    { name: "Visakhapatnam, Andhra Pradesh, India", lat: 17.6868, lon: 83.2185, tz: 5.5 },
    { name: "Bhubaneswar, Odisha, India", lat: 20.2961, lon: 85.8245, tz: 5.5 },
    { name: "Puri, Odisha, India", lat: 19.8135, lon: 85.8312, tz: 5.5 },
    { name: "Patna, Bihar, India", lat: 25.5941, lon: 85.1376, tz: 5.5 },
    { name: "Guwahati, Assam, India", lat: 26.1445, lon: 91.7362, tz: 5.5 },
    { name: "Amritsar, Punjab, India", lat: 31.6340, lon: 74.8723, tz: 5.5 },
    { name: "Chandigarh, India", lat: 30.7333, lon: 76.7794, tz: 5.5 },
    { name: "Shimla, Himachal Pradesh, India", lat: 31.1048, lon: 77.1734, tz: 5.5 },
    { name: "Srinagar, Jammu & Kashmir, India", lat: 34.0837, lon: 74.7973, tz: 5.5 },
    { name: "London, UK", lat: 51.5072, lon: -0.1276, tz: 0 },
    { name: "New York, USA", lat: 40.7128, lon: -74.0060, tz: -5 },
    { name: "San Francisco, USA", lat: 37.7749, lon: -122.4194, tz: -8 },
    { name: "Toronto, Canada", lat: 43.6532, lon: -79.3832, tz: -5 },
    { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708, tz: 4 },
    { name: "Singapore", lat: 1.3521, lon: 103.8198, tz: 8 },
    { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093, tz: 10 }
  ];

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
      { name: "Mars", mr: "मंगळ", code: "Ma" },
      { name: "Mercury", mr: "बुध", code: "Me" },
      { name: "Jupiter", mr: "गुरु", code: "Ju" },
      { name: "Venus", mr: "शुक्र", code: "Ve" },
      { name: "Saturn", mr: "शनी", code: "Sa" }
    ];

    planetNames.forEach((pm) => {
      const lonNow = planetTropicalLon(pm.name, T, sunNow);
      const lonPrev = planetTropicalLon(pm.name, Tprev, earthPrev);
      const lonNext = planetTropicalLon(pm.name, Tnext, earthNext);
      const speed = norm180(lonNext - lonPrev);
      rawBodies.push({
        name: pm.name,
        mr: pm.mr,
        code: pm.code,
        trop: lonNow,
        retro: speed < 0
      });
    });

    rawBodies.push(
      { name: "Rahu", mr: "राहू", code: "Ra", trop: rahuTrop, retro: true },
      { name: "Ketu", mr: "केतू", code: "Ke", trop: norm360(rahuTrop + 180), retro: true }
    );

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
      atmakaraka: ak,
      planets,
      houses,
      vimshottari
    };

    chart.guidance = buildSadhanaGuidance(chart);
    return chart;
  }

  async function geocodePlace(query) {
    const q = String(query || "").trim();
    if (q.length < 2) throw new Error("Enter a city or town name first.");
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 7000) : null;
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) throw new Error("Place lookup service unavailable.");
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) {
        throw new Error("Place not found. Try adding the state/country or enter Latitude & Longitude manually.");
      }
      const item = data[0];
      const lat = Number(Number(item.lat).toFixed(4));
      const lon = Number(Number(item.lon).toFixed(4));
      // Estimate standard timezone offset if Indian subcontinent vs generic longitude
      const isIndia = String(item.display_name || "").toLowerCase().includes("india");
      const tz = isIndia ? 5.5 : Math.round((lon / 15) * 2) / 2;
      return {
        name: item.display_name.split(",").slice(0, 3).join(",").trim(),
        lat,
        lon,
        tz
      };
    } finally {
      if (timer) clearTimeout(timer);
    }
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
      `Vara (Weekday):    ${chart.vara}`,
      `Tithi:             ${chart.tithi}`,
      `Atmakaraka:        ${chart.atmakaraka.name} (${chart.atmakaraka.rashi.sa} ${chart.atmakaraka.degLabel})`,
      "",
      "--- Planetary Positions (Graha Sthiti) ---",
      ...chart.planets.map((p) =>
        `${p.name.padEnd(8)} ${p.rashi.sa.padEnd(11)} ${p.degLabel}  H${String(p.house).padEnd(2)}  ${p.nakshatra.name} P${p.pada}${p.retro ? " [R]" : ""}${p.isAtmakaraka ? " [AK]" : ""}`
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
    geocodePlace,
    formatReportText,
    lahiriAyanamsa,
    toJulianDay
  };
})();
