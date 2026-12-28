/* Unified Multi-Modal Yatra Planner (Road • Rail • Air) across individual & all temple tabs.
 * Pure safe DOM construction — ZERO .innerHTML anywhere.
 * Requires user login for viewing/saving tours; auto-syncs to Cloud Firestore via ADHYATMA_APP_BRIDGE.
 */
(function () {
  "use strict";

  const TRADITIONS = [
    { key: "mahadev", label: "Mahadev", short: "Shiva", dataKey: "JYOTIRLINGA_DATA", nav: "yatra", cls: "is-mahadev" },
    { key: "ganapati", label: "Ganapati", short: "Ganesh", dataKey: "GANAPATI_DATA", nav: "ganapati-yatra", cls: "is-ganapati" },
    { key: "vishnu", label: "Mahavishnu", short: "Vishnu", dataKey: "MAHAVISHNU_DATA", nav: "vishnu-yatra", cls: "is-vishnu" },
    { key: "shakti", label: "Shakti", short: "Devi", dataKey: "SHAKTI_DATA", nav: "shakti-yatra", cls: "is-shakti" },
  ];

  // Major Indian origin hubs with exact coordinates, main railway station & airport IATA code
  const ORIGIN_HUBS = [
    { id: "pune", name: "Pune", state: "Maharashtra", lat: 18.5204, lon: 73.8567, station: "Pune Junction", stationCode: "PUNE", airport: "Pune International Airport", airportCode: "PNQ" },
    { id: "mumbai", name: "Mumbai", state: "Maharashtra", lat: 19.0760, lon: 72.8777, station: "Chhatrapati Shivaji Maharaj Terminus", stationCode: "CSMT", airport: "Chhatrapati Shivaji Maharaj Intl Airport", airportCode: "BOM" },
    { id: "delhi", name: "New Delhi", state: "Delhi NCR", lat: 28.6139, lon: 77.2090, station: "New Delhi Railway Station", stationCode: "NDLS", airport: "Indira Gandhi International Airport", airportCode: "DEL" },
    { id: "bengaluru", name: "Bengaluru", state: "Karnataka", lat: 12.9716, lon: 77.5946, station: "KSR Bengaluru City Junction", stationCode: "SBC", airport: "Kempegowda International Airport", airportCode: "BLR" },
    { id: "hyderabad", name: "Hyderabad", state: "Telangana", lat: 17.3850, lon: 78.4867, station: "Secunderabad Junction", stationCode: "SC", airport: "Rajiv Gandhi International Airport", airportCode: "HYD" },
    { id: "chennai", name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lon: 80.2707, station: "MGR Chennai Central", stationCode: "MAS", airport: "Chennai International Airport", airportCode: "MAA" },
    { id: "kolkata", name: "Kolkata", state: "West Bengal", lat: 22.5726, lon: 88.3639, station: "Howrah Junction", stationCode: "HWH", airport: "Netaji Subhas Chandra Bose Intl Airport", airportCode: "CCU" },
    { id: "ahmedabad", name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lon: 72.5714, station: "Ahmedabad Junction", stationCode: "ADI", airport: "Sardar Vallabhbhai Patel Intl Airport", airportCode: "AMD" },
    { id: "jaipur", name: "Jaipur", state: "Rajasthan", lat: 26.9124, lon: 75.7873, station: "Jaipur Junction", stationCode: "JP", airport: "Jaipur International Airport", airportCode: "JAI" },
    { id: "nagpur", name: "Nagpur", state: "Maharashtra", lat: 21.1458, lon: 79.0882, station: "Nagpur Junction", stationCode: "NGP", airport: "Dr. Babasaheb Ambedkar Intl Airport", airportCode: "NAG" },
    { id: "nashik", name: "Nashik", state: "Maharashtra", lat: 19.9975, lon: 73.7898, station: "Nashik Road", stationCode: "NK", airport: "Nashik Airport (Ozar)", airportCode: "ISK" },
    { id: "chh_sambhajinagar", name: "Chhatrapati Sambhajinagar (Aurangabad)", state: "Maharashtra", lat: 19.8762, lon: 75.3433, station: "Aurangabad Station", stationCode: "AWB", airport: "Chhatrapati Sambhajinagar Airport", airportCode: "IXU" },
    { id: "kolhapur", name: "Kolhapur", state: "Maharashtra", lat: 16.7050, lon: 74.2433, station: "CSMT Kolhapur", stationCode: "KOP", airport: "Kolhapur Airport", airportCode: "KLH" },
    { id: "solapur", name: "Solapur", state: "Maharashtra", lat: 17.6599, lon: 75.9064, station: "Solapur Junction", stationCode: "SUR", airport: "Pune / Hyderabad Airport", airportCode: "PNQ" },
    { id: "indore", name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lon: 75.8577, station: "Indore Junction", stationCode: "INDB", airport: "Devi Ahilyabai Holkar Airport", airportCode: "IDR" },
    { id: "ujjain", name: "Ujjain", state: "Madhya Pradesh", lat: 23.1765, lon: 75.7885, station: "Ujjain Junction", stationCode: "UJN", airport: "Devi Ahilyabai Holkar Airport, Indore", airportCode: "IDR" },
    { id: "bhopal", name: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lon: 77.4126, station: "Bhopal Junction", stationCode: "BPL", airport: "Raja Bhoj Airport", airportCode: "BHO" },
    { id: "surat", name: "Surat", state: "Gujarat", lat: 21.1702, lon: 72.8311, station: "Surat Railway Station", stationCode: "ST", airport: "Surat International Airport", airportCode: "STV" },
    { id: "vadodara", name: "Vadodara", state: "Gujarat", lat: 22.3072, lon: 73.1812, station: "Vadodara Junction", stationCode: "BRC", airport: "Vadodara Airport", airportCode: "BDQ" },
    { id: "rajkot", name: "Rajkot", state: "Gujarat", lat: 22.3039, lon: 70.8022, station: "Rajkot Junction", stationCode: "RJT", airport: "Rajkot International Airport (Hirasar)", airportCode: "HSR" },
    { id: "udaipur", name: "Udaipur", state: "Rajasthan", lat: 24.5854, lon: 73.7125, station: "Udaipur City", stationCode: "UDZ", airport: "Maharana Pratap Airport", airportCode: "UDR" },
    { id: "jodhpur", name: "Jodhpur", state: "Rajasthan", lat: 26.2389, lon: 73.0243, station: "Jodhpur Junction", stationCode: "JU", airport: "Jodhpur Airport", airportCode: "JDH" },
    { id: "lucknow", name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462, station: "Lucknow Charbagh", stationCode: "LKO", airport: "Chaudhary Charan Singh Intl Airport", airportCode: "LKO" },
    { id: "varanasi", name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739, station: "Varanasi Junction (Cantt)", stationCode: "BSB", airport: "Lal Bahadur Shastri Intl Airport", airportCode: "VNS" },
    { id: "prayagraj", name: "Prayagraj", state: "Uttar Pradesh", lat: 25.4358, lon: 81.8463, station: "Prayagraj Junction", stationCode: "PRYJ", airport: "Prayagraj Airport", airportCode: "IXD" },
    { id: "ayodhya", name: "Ayodhya", state: "Uttar Pradesh", lat: 26.7922, lon: 82.1998, station: "Ayodhya Dham Junction", stationCode: "AY", airport: "Maharishi Valmiki Intl Airport", airportCode: "AYJ" },
    { id: "kanpur", name: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lon: 80.3319, station: "Kanpur Central", stationCode: "CNB", airport: "Kanpur Airport", airportCode: "KNU" },
    { id: "agra", name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lon: 78.0081, station: "Agra Cantt", stationCode: "AGC", airport: "Agra Airport", airportCode: "AGR" },
    { id: "patna", name: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376, station: "Patna Junction", stationCode: "PNBE", airport: "Jay Prakash Narayan Intl Airport", airportCode: "PAT" },
    { id: "ranchi", name: "Ranchi", state: "Jharkhand", lat: 23.3441, lon: 85.3096, station: "Ranchi Junction", stationCode: "RNC", airport: "Birsa Munda Airport", airportCode: "IXR" },
    { id: "bhubaneswar", name: "Bhubaneswar", state: "Odisha", lat: 20.2961, lon: 85.8245, station: "Bhubaneswar Railway Station", stationCode: "BBS", airport: "Biju Patnaik Intl Airport", airportCode: "BBI" },
    { id: "guwahati", name: "Guwahati", state: "Assam", lat: 26.1445, lon: 91.7362, station: "Guwahati Railway Station", stationCode: "GHY", airport: "Lokpriya Gopinath Bordoloi Intl Airport", airportCode: "GAU" },
    { id: "amritsar", name: "Amritsar", state: "Punjab", lat: 31.6340, lon: 74.8723, station: "Amritsar Junction", stationCode: "ASR", airport: "Sri Guru Ram Dass Jee Intl Airport", airportCode: "ATQ" },
    { id: "chandigarh", name: "Chandigarh", state: "Chandigarh", lat: 30.7333, lon: 76.7794, station: "Chandigarh Junction", stationCode: "CDG", airport: "Shaheed Bhagat Singh Intl Airport", airportCode: "IXC" },
    { id: "dehradun", name: "Dehradun", state: "Uttarakhand", lat: 30.3165, lon: 78.0322, station: "Dehradun Station", stationCode: "DDN", airport: "Jolly Grant Airport", airportCode: "DED" },
    { id: "jammu", name: "Jammu", state: "Jammu & Kashmir", lat: 32.7266, lon: 74.8570, station: "Jammu Tawi", stationCode: "JAT", airport: "Jammu Airport", airportCode: "IXJ" },
    { id: "kochi", name: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673, station: "Ernakulam Junction", stationCode: "ERS", airport: "Cochin International Airport", airportCode: "COK" },
    { id: "thiruvananthapuram", name: "Thiruvananthapuram", state: "Kerala", lat: 8.5241, lon: 76.9366, station: "Thiruvananthapuram Central", stationCode: "TVC", airport: "Thiruvananthapuram Intl Airport", airportCode: "TRV" },
    { id: "coimbatore", name: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lon: 76.9558, station: "Coimbatore Junction", stationCode: "CBE", airport: "Coimbatore Intl Airport", airportCode: "CJB" },
    { id: "madurai", name: "Madurai", state: "Tamil Nadu", lat: 9.9252, lon: 78.1198, station: "Madurai Junction", stationCode: "MDU", airport: "Madurai Airport", airportCode: "IXM" },
    { id: "visakhapatnam", name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lon: 83.2185, station: "Visakhapatnam Junction", stationCode: "VSKP", airport: "Visakhapatnam Airport", airportCode: "VTZ" },
    { id: "vijayawada", name: "Vijayawada", state: "Andhra Pradesh", lat: 16.5062, lon: 80.6480, station: "Vijayawada Junction", stationCode: "BZA", airport: "Vijayawada Airport", airportCode: "VGA" },
    { id: "tirupati", name: "Tirupati", state: "Andhra Pradesh", lat: 13.6288, lon: 79.4192, station: "Tirupati Main", stationCode: "TPTY", airport: "Tirupati Airport (Renigunta)", airportCode: "TIR" },
    { id: "mysuru", name: "Mysuru", state: "Karnataka", lat: 12.2958, lon: 76.6394, station: "Mysuru Junction", stationCode: "MYS", airport: "Mysuru Airport", airportCode: "MYQ" },
    { id: "mangaluru", name: "Mangaluru", state: "Karnataka", lat: 12.9141, lon: 74.8560, station: "Mangaluru Central", stationCode: "MAQ", airport: "Mangaluru Intl Airport", airportCode: "IXE" },
    { id: "goa", name: "Goa (Panaji)", state: "Goa", lat: 15.4909, lon: 73.8278, station: "Madgaon Junction", stationCode: "MAO", airport: "Goa Dabolim Intl Airport", airportCode: "GOI" },
    { id: "raipur", name: "Raipur", state: "Chhattisgarh", lat: 21.2514, lon: 81.6296, station: "Raipur Junction", stationCode: "R", airport: "Swami Vivekananda Airport", airportCode: "RPR" },
  ];

  // Keyword -> IATA code for enriching airport strings that omit IATA codes
  const AIRPORT_CODES = [
    ["diu", "DIU"], ["rajkot", "HSR"], ["hirasar", "HSR"], ["jamnagar", "JGA"], ["porbandar", "PBD"],
    ["ahmedabad", "AMD"], ["vadodara", "BDQ"], ["surat", "STV"], ["bhavnagar", "BHU"], ["keshod", "IXK"],
    ["indore", "IDR"], ["bhopal", "BHO"], ["jabalpur", "JLR"], ["khajuraho", "HJR"], ["gwalior", "GWL"],
    ["hyderabad", "HYD"], ["tirupati", "TIR"], ["renigunta", "TIR"], ["visakhapatnam", "VTZ"], ["vijayawada", "VGA"],
    ["dehradun", "DED"], ["jolly grant", "DED"], ["pantnagar", "PGH"],
    ["pune", "PNQ"], ["mumbai", "BOM"], ["navi mumbai", "NMI"], ["aurangabad", "IXU"], ["sambhajinagar", "IXU"],
    ["shirdi", "SAG"], ["nashik", "ISK"], ["nagpur", "NAG"], ["kolhapur", "KLH"], ["nanded", "NDC"], ["ratnagiri", "RTC"],
    ["guwahati", "GAU"], ["kolkata", "CCU"], ["durgapur", "RDP"], ["andal", "RDP"], ["bagdogra", "IXB"], ["pakyong", "PYG"],
    ["bhubaneswar", "BBI"], ["jharsuguda", "JRG"], ["deoghar", "DGH"], ["ranchi", "IXR"], ["patna", "PAT"], ["gaya", "GAY"],
    ["varanasi", "VNS"], ["ayodhya", "AYJ"], ["prayagraj", "IXD"], ["lucknow", "LKO"], ["agra", "AGR"], ["delhi", "DEL"], ["hindon", "HDX"],
    ["jammu", "IXJ"], ["srinagar", "SXR"], ["amritsar", "ATQ"], ["kangra", "DHM"], ["gaggal", "DHM"], ["dharamsala", "DHM"], ["chandigarh", "IXC"], ["shimla", "SLV"],
    ["jaipur", "JAI"], ["udaipur", "UDR"], ["jodhpur", "JDH"], ["kishangarh", "KQH"],
    ["chennai", "MAA"], ["tiruchirappalli", "TRZ"], ["trichy", "TRZ"], ["madurai", "IXM"], ["tuticorin", "TCR"], ["coimbatore", "CJB"], ["puducherry", "PNY"],
    ["thiruvananthapuram", "TRV"], ["trivandrum", "TRV"], ["cochin", "COK"], ["kochi", "COK"], ["calicut", "CCJ"], ["kozhikode", "CCJ"], ["kannur", "CNN"],
    ["bengaluru", "BLR"], ["mysuru", "MYQ"], ["mysore", "MYQ"], ["mangaluru", "IXE"], ["mangalore", "IXE"], ["hubballi", "HBX"], ["hubli", "HBX"], ["belagavi", "IXG"], ["goa", "GOI"], ["kalaburagi", "GBI"],
    ["kurnool", "KJB"], ["raipur", "RPR"],
  ];

  // Keyword -> Station code for enriching railway strings that omit codes
  const STATION_CODES = [
    ["somnath", "SMNH"], ["veraval", "VRL"], ["dwarka", "DWK"], ["okha", "OKHA"], ["dakor", "DK"], ["abu road", "ABR"], ["vadodara", "BRC"], ["palanpur", "PNU"],
    ["markapur", "MRK"], ["kurnool", "KRNT"], ["nandyal", "NDL"], ["tirupati", "TPTY"], ["renigunta", "RU"], ["visakhapatnam", "VSKP"], ["simhachalam", "SCM"],
    ["ujjain", "UJN"], ["omkareshwar", "OM"], ["mortakka", "OM"], ["khandwa", "KNW"], ["indore", "INDB"], ["maihar", "MYR"], ["jhansi", "VGLJ"], ["orchha", "ORC"],
    ["rishikesh", "RKSH"], ["haridwar", "HW"], ["dehradun", "DDN"], ["kathgodam", "KGM"],
    ["pune", "PUNE"], ["jejuri", "JJR"], ["daund", "DD"], ["roha", "ROHA"], ["karjat", "KJT"], ["khopoli", "KHPI"], ["nashik", "NK"], ["manmad", "MMR"],
    ["aurangabad", "AWB"], ["sambhajinagar", "AWB"], ["kolhapur", "KOP"], ["solapur", "SUR"], ["kurduwadi", "KWV"], ["pandharpur", "PVR"], ["nanded", "NED"], ["ratnagiri", "RN"], ["titwala", "TLA"], ["mumbai", "CSMT"], ["dadar", "DR"],
    ["varanasi", "BSB"], ["kashi", "BSB"], ["ayodhya dham", "AY"], ["ayodhya cantt", "AYC"], ["vindhyachal", "BDL"], ["mirzapur", "MZP"], ["mathura", "MTJ"], ["vrindavan", "VRBD"],
    ["jasidih", "JSME"], ["baidyanathdham", "BDME"], ["deoghar", "DGHR"], ["gaya", "GAYA"], ["puri", "PURI"], ["brahmapur", "BAM"],
    ["kamakhya", "KYQ"], ["guwahati", "GHY"], ["howrah", "HWH"], ["sealdah", "SDAH"], ["dakshineswar", "DAKE"], ["rampurhat", "RPH"], ["new jalpaiguri", "NJP"],
    ["katra", "SVDK"], ["jammu", "JAT"], ["pathankot", "PTK"], ["una", "UHL"], ["amb andaura", "AADR"], ["anandpur", "ANSB"], ["kangra", "KGRA"],
    ["sawai madhopur", "SWM"], ["jaipur", "JP"], ["mavli", "MVJ"], ["udaipur", "UDZ"],
    ["rameshwaram", "RMM"], ["rameswaram", "RMM"], ["madurai", "MDU"], ["kanyakumari", "CAPE"], ["srirangam", "SRGM"], ["tiruchirappalli", "TPJ"], ["kanchipuram", "CJ"], ["kumbakonam", "KMU"], ["srivilliputtur", "SVPR"], ["puducherry", "PDY"], ["karaikudi", "KKDI"], ["chittoor", "CTO"],
    ["thiruvananthapuram", "TVC"], ["guruvayur", "GUV"], ["thrissur", "TCR"], ["chengannur", "CNGR"], ["udupi", "UD"], ["kasaragod", "KGQ"], ["kumta", "KT"], ["murdeshwar", "MRDW"],
    ["mysuru", "MYS"], ["hassan", "HAS"], ["mandya", "MYA"], ["bengaluru", "SBC"], ["bangaon", "BNQ"], ["bangarapet", "BWT"], ["kolar", "KQZ"],
    ["bhadrachalam", "BDCR"], ["kothagudem", "BDCR"], ["yadadri", "YT"], ["raichur", "RC"],
  ];

  // Curated well-known Indian Railways trains operating on major pilgrimage corridors (verify live schedule on ixigo/IRCTC)
  const POPULAR_TRAINS = {
    "PUNE-BSB": ["Gyan Ganga SF (22131)", "Pune–Danapur SF (12149)", "Pune–Gorakhpur Exp (15017)"],
    "BSB-PUNE": ["Gyan Ganga SF (22132)", "Danapur–Pune SF (12150)"],
    "PUNE-UJN": ["Pune–Indore SF (22943)", "Narmada / Indore links via BRC"],
    "UJN-PUNE": ["Indore–Pune SF (22944)"],
    "PUNE-AY": ["Saket / Varanasi-Ayodhya connect", "Pune–Lucknow SF (12103)"],
    "PUNE-SVDK": ["Jhelum Express (11077) to JAT"],
    "PUNE-INDB": ["Pune–Indore SF (22943)", "Daund–Indore Exp (22943)"],
    "PUNE-SMNH": ["Veraval Express (16334) / via ADI"],
    "CSMT-BSB": ["Kashi Express (15017)", "Mahanagari SF (22177)", "Kamayani Express (11071)"],
    "BSB-CSMT": ["Kashi Express (15018)", "Mahanagari SF (22178)", "Kamayani Express (11072)"],
    "CSMT-UJN": ["Avantika SF (12961) to INDB", "Narmada / Malwa connections"],
    "CSMT-VRL": ["Saurashtra Mail (22945)", "Veraval Express (11464)"],
    "CSMT-SMNH": ["Saurashtra Mail (22945) to VRL", "Jabalpur–Somnath via ADI"],
    "CSMT-DWK": ["Saurashtra Mail (22945)", "Okha Express (16338)"],
    "NDLS-BSB": ["Vande Bharat Exp (22436 / 22416)", "Shiv Ganga SF (12560)", "Kashi Vishwanath Exp (15128)"],
    "BSB-NDLS": ["Vande Bharat Exp (22435 / 22415)", "Shiv Ganga SF (12559)"],
    "NDLS-AY": ["Vande Bharat Exp (22426)", "Ayodhya Express (14206)", "Kaifiyat SF (12226)"],
    "AY-NDLS": ["Vande Bharat Exp (22425)", "Ayodhya Express (14205)"],
    "NDLS-SVDK": ["Vande Bharat Exp (22439 / 22477)", "Shri Shakti SF (22461)", "Uttar Sampark Kranti (12445)"],
    "SVDK-NDLS": ["Vande Bharat Exp (22440 / 22478)", "Shri Shakti SF (22462)"],
    "NDLS-RKSH": ["Yog Nagari Rishikesh Express (18477)", "Dehradun Jan Shatabdi (12055) to HW"],
    "NDLS-UJN": ["Malwa SF Express (12920)", "Dehradun–Indore Exp (14318)"],
    "NDLS-TPTY": ["Andhra Pradesh SF (20806) / Kerala Exp (12626)"],
    "BSB-AY": ["Vande Bharat / Intercity (14213)", "Doon / Saryu Yamuna Express"],
    "AY-BSB": ["Doon Express (13010)", "Saryu Yamuna Express (14650)"],
    "UJN-BSB": ["Mahakal SF Express (20414 / 20416)", "Sabarmati Express (19167)"],
    "BSB-UJN": ["Mahakal SF Express (20413 / 20415)", "Sabarmati Express (19168)"],
    "ADI-SMNH": ["Somnath Superfast (19221)", "Vande Bharat / Intercity to VRL"],
    "ADI-VRL": ["Saurashtra Mail (22945)", "Somnath Intercity (19119)"],
    "ADI-DWK": ["Saurashtra Mail (22945)", "Okha Express (16733)"],
    "ADI-UJN": ["Sabarmati Express (19167)", "Shanti Express (19309)"],
    "ADI-BSB": ["Sabarmati Express (19167)", "Ahmedabad–Varanasi SF"],
    "SBC-TPTY": ["Seshadri Express (17209)", "Kacheguda–Mysuru / Vande Bharat"],
    "MAS-TPTY": ["Saptagiri Express (16057)", "Garudadri Express (16203)"],
    "TPTY-MAS": ["Saptagiri Express (16054)", "Garudadri Express (16204)"],
    "MAS-RMM": ["Sethu SF Express (22661)", "Rameswaram Express (16751)"],
    "MAS-MDU": ["Vaigai SF (12635)", "Pandian SF (12637)", "Tejas Express (22671)"],
    "HWH-PURI": ["Vande Bharat Exp (22895)", "Puri Shatabdi (12277)", "Jagannath Express (18409)"],
    "PURI-HWH": ["Vande Bharat Exp (22896)", "Puri Shatabdi (12278)", "Jagannath Express (18410)"],
    "HWH-GHY": ["Saraighat SF Express (12345)", "Vande Bharat Exp (22227)", "Kamrup Express (15959)"],
    "HWH-KYQ": ["Saraighat SF Express (12345)", "Kamrup Express (15959)"],
    "GHY-HWH": ["Saraighat SF Express (12346)", "Vande Bharat Exp (22228)"],
    "SC-TPTY": ["Narayanadri SF (12734)", "Padmavati SF (12764)", "Vande Bharat (20701)"],
    "SC-UJN": ["Jaipur SF Express (12975) / Kacheguda–Indore"],
    "SC-BSB": ["Secunderabad–Danapur SF (12791)", "Kashi links"],
    "PUNE-NGP": ["Vande Bharat / Azad Hind (12129)", "Maharashtra Express (11039)"],
    "NGP-BSB": ["Ganga Kaveri SF (12669)", "Sanghamitra (12295)"],
    "RMM-BSB": ["Kashi Tamil / Rameswaram–Banaras SF (22535)"],
    "BSB-RMM": ["Banaras–Rameswaram SF (22536)"],
    "PUNE-KOP": ["Koyna Express (11029)", "Vande Bharat Exp (20673)"],
    "CSMT-KOP": ["Mahalaxmi Express (17411)", "Koyna Express (11029)"],
    "PUNE-PVR": ["Pune–Solapur links via KWV"],
  };

  function lookupPopularTrains(fromCode, toCode) {
    if (!fromCode || !toCode) return [];
    const norm = (c) => (c === "SMNH" ? "VRL" : c);
    return (
      POPULAR_TRAINS[`${fromCode}-${toCode}`] ||
      POPULAR_TRAINS[`${norm(fromCode)}-${norm(toCode)}`] ||
      []
    );
  }

  function formatIxigoDate(d) {
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}${mm}${yyyy}`;
  }
  function formatHyphenDate(d) {
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }
  function formatSkyscannerDate(d) {
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yy}${mm}${dd}`;
  }
  function formatIsoDate(d) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function estimateRailFares(km) {
    const d = Math.max(50, km);
    const r = (n) => Math.round(n / 10) * 10;
    const sl = r(150 + d * 0.62);
    const ac3 = r(480 + d * 1.48);
    const ac2 = r(720 + d * 2.12);
    const cc = d <= 700 ? r(420 + d * 1.38) : null;
    return { sl, ac3, ac2, cc, min: sl, max: ac3 };
  }

  function estimateAirFareRange(km, depDate) {
    const d = Math.max(150, km);
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysOut = Math.round((depDate.getTime() - todayMid.getTime()) / 86400000);
    // Advance-purchase factor
    let leadMult = 1.0;
    let leadLabel = "Standard booking window";
    if (daysOut < 0) { leadMult = 1.0; leadLabel = "Date in past (showing standard est.)"; }
    else if (daysOut <= 5) { leadMult = 1.45; leadLabel = "Last-minute surge (<5 days)"; }
    else if (daysOut <= 14) { leadMult = 1.22; leadLabel = "Short notice (6–14 days)"; }
    else if (daysOut <= 45) { leadMult = 0.94; leadLabel = "Best advance fare window"; }
    // Peak Indian pilgrimage/holiday months
    const m = depDate.getMonth(); // 0=Jan..11=Dec
    const isPeak = [4, 5, 7, 9, 10, 11].includes(m);
    const seasonMult = isPeak ? 1.15 : 1.0;

    const r = (n) => Math.round(n / 100) * 100;
    const baseLow = 2600 + d * 2.65;
    const baseHigh = 4100 + d * 4.55;
    return {
      low: Math.max(2400, r(baseLow * leadMult * seasonMult)),
      high: Math.max(3800, r(baseHigh * leadMult * seasonMult)),
      leadLabel: isPeak ? `${leadLabel} • Peak season` : leadLabel,
    };
  }

  function estimateRoadFuel(km) {
    const d = Math.max(10, km);
    const r = (n) => Math.round(n / 50) * 50;
    return {
      sedan: r((d / 16) * 105),
      suv: r((d / 11) * 105),
    };
  }

  function formatInr(n) {
    try { return `₹${Number(n).toLocaleString("en-IN")}`; } catch { return `₹${n}`; }
  }

  // Cross-tradition curated circuits using verified IDs across all 4 tabs
  const CROSS_PRESETS = [
    {
      id: "cross_mh_sangam",
      title: "Maharashtra Sacred Sangam",
      subtitle: "Dagdusheth • Theur • Bhimashankar • Trimbakeshwar • Grishneshwar • Saptashrungi • Pandharpur",
      durationLabel: "7 Days • 4 Traditions",
      templeIds: ["dagdusheth", "theur", "bhimashankar", "trimbakeshwar", "grishneshwar", "saptashrungi", "pandharpur"],
    },
    {
      id: "cross_malwa_trinity",
      title: "Malwa Trinity (Shiva • Shakti • Ganesh)",
      subtitle: "Mahakaleshwar • Harsiddhi • Chintaman Ganesh • Khajrana • Omkareshwar",
      durationLabel: "4 Days • MP Corridor",
      templeIds: ["mahakaleshwar", "harsiddhi", "chintaman_ujjain", "khajrana", "omkareshwar"],
    },
    {
      id: "cross_kashi_ayodhya",
      title: "Kashi, Ayodhya & Vindhya Corridor",
      subtitle: "Kashi Vishwanath • Vishalakshi • Vindhyavasini • Shri Ram Ayodhya",
      durationLabel: "5 Days • UP Heritage",
      templeIds: ["kashi_vishwanath", "vishalakshi", "vindhyavasini", "ayodhya"],
    },
    {
      id: "cross_gujarat_grand",
      title: "Gujarat Grand Sacred Loop",
      subtitle: "Somnath • Nageshwar • Dwarkadhish • Dakor • Ambaji",
      durationLabel: "7 Days • 3 Traditions",
      templeIds: ["somnath", "nageshwar", "dwarkadhish", "dakor", "ambaji"],
    },
    {
      id: "cross_himalaya",
      title: "Himalayan Grand Darshan",
      subtitle: "Vaishno Devi • Kedarnath • Badrinath",
      durationLabel: "8–9 Days • Air/Rail/Road",
      templeIds: ["vaishnodevi", "kedarnath", "badrinath"],
    },
    {
      id: "cross_south_grand",
      title: "South India Grand Darshan",
      subtitle: "Tirupati • Kanchipuram • Kamakshi • Srirangam • Ucchi Pillayar • Meenakshi • Rameshwaram • Kanyakumari",
      durationLabel: "11 Days • 4 Traditions",
      templeIds: ["tirupati", "kanchipuram", "kamakshi", "srirangam", "ucchi_pillayar", "meenakshi", "rameshwaram", "kanyakumari"],
    },
    {
      id: "cross_east_ne",
      title: "East & Northeast Sacred Loop",
      subtitle: "Jagannath Puri • Vimala • Tarapith • Kalighat • Dakshineswar • Kamakhya",
      durationLabel: "9 Days • 2 Traditions",
      templeIds: ["jagannath", "vimala", "tarapith", "kalighat", "dakshineswar", "kamakhya"],
    },
  ];

  // Runtime UI state per host scope ("mahadev" | "vishnu" | "shakti" | "ganapati" | "all")
  const uiState = {
    byScope: {},
    lastRenderedHosts: {},
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = String(v);
        else if (k === "text") node.textContent = String(v);
        else if (k === "style") node.setAttribute("style", String(v));
        else if (k === "disabled" || k === "checked" || k === "selected") node[k] = Boolean(v);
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

  function bridge() {
    return window.ADHYATMA_APP_BRIDGE || null;
  }

  function isLoggedIn() {
    return Boolean(window.ADHYATMA_ACCOUNT && typeof window.ADHYATMA_ACCOUNT.isLoggedIn === "function" && window.ADHYATMA_ACCOUNT.isLoggedIn());
  }

  function notifyToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(notifyToast._tm);
    notifyToast._tm = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function getCatalog() {
    const list = [];
    const byId = {};
    const presetsByScope = { all: CROSS_PRESETS };
    for (const tr of TRADITIONS) {
      const src = window[tr.dataKey];
      if (!src || !Array.isArray(src.temples)) continue;
      presetsByScope[tr.key] = Array.isArray(src.presets) ? src.presets : [];
      for (const t of src.temples) {
        const item = Object.assign({}, t, {
          _tradition: tr.key,
          _traditionLabel: tr.label,
          _traditionShort: tr.short,
          _traditionCls: tr.cls,
        });
        list.push(item);
        byId[t.id] = item;
      }
    }
    return { list, byId, presetsByScope };
  }

  function toRad(d) { return (d * Math.PI) / 180; }

  function haversineKm(a, b) {
    if (!a || !b || !Number.isFinite(a.lat) || !Number.isFinite(b.lat)) return 0;
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(Math.max(0, 1 - s)));
  }

  function isHillShrine(t) {
    if (!t) return false;
    return ["kedarnath", "badrinath", "vaishnodevi", "ganesh_tok", "bhimashankar", "mahur", "saptashrungi", "nainadevi", "jwalamukhi", "chintpurni", "kangrabrajeshwari", "maihar", "chamundeshwari", "tirupati", "ahobilam", "mallikarjuna"].includes(t.id);
  }

  function formatDurationHours(hrs) {
    if (!Number.isFinite(hrs) || hrs <= 0) return "—";
    const totalMin = Math.round(hrs * 60);
    if (totalMin < 60) return `${totalMin} min`;
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m >= 5 ? `${h}h ${m}m` : `${h}h`;
  }

  function parseStayDays(str) {
    if (!str) return 1;
    const nums = String(str).match(/\d+(?:\.\d+)?/g);
    if (!nums || !nums.length) return 1;
    const n = parseFloat(nums[0]);
    if (!Number.isFinite(n) || n <= 0) return 1;
    return Math.max(0.5, Math.min(4, n));
  }

  function resolveOrigin(originInput) {
    const q = String(originInput || "").trim().toLowerCase();
    if (!q) return ORIGIN_HUBS[0];
    let hit = ORIGIN_HUBS.find((h) => h.id === q || h.name.toLowerCase() === q);
    if (hit) return hit;
    hit = ORIGIN_HUBS.find((h) => h.name.toLowerCase().includes(q) || q.includes(h.name.toLowerCase().split(" ")[0]) || h.airportCode.toLowerCase() === q || h.stationCode.toLowerCase() === q);
    if (hit) return hit;
    // Match against any shrine city in catalog
    const { list } = getCatalog();
    const shrineHit = list.find((t) => (t.city || "").toLowerCase().includes(q) || (t.name || "").toLowerCase().includes(q));
    if (shrineHit) {
      const air = extractAirport(shrineHit.travelGuide && shrineHit.travelGuide.nearestAirport, shrineHit.city);
      const rly = extractStation(shrineHit.travelGuide && shrineHit.travelGuide.nearestRailway, shrineHit.city);
      return {
        id: "custom_" + shrineHit.id,
        name: shrineHit.city || shrineHit.name,
        state: shrineHit.state || "",
        lat: shrineHit.lat,
        lon: shrineHit.lon,
        station: rly.name,
        stationCode: rly.code,
        airport: air.name,
        airportCode: air.code,
      };
    }
    return ORIGIN_HUBS[0];
  }

  function cleanSegmentLabel(raw) {
    if (!raw) return "";
    // Split on bullet/pipe/semicolon to grab primary terminal first
    const first = String(raw).split(/[•;]/)[0].split(" / ")[0].split(" & ")[0].split(" or ")[0].trim();
    return first.replace(/\s+/g, " ");
  }

  function findCodeFromText(text, table) {
    const lo = String(text || "").toLowerCase();
    for (const [kw, code] of table) {
      if (lo.includes(kw)) return code;
    }
    return "";
  }

  function extractAirport(raw, fallbackCity) {
    const primary = cleanSegmentLabel(raw) || (fallbackCity ? `${fallbackCity} Airport` : "Nearest Airport");
    const parensCode = primary.match(/\b([A-Z]{3})\b/);
    const code = parensCode ? parensCode[1] : findCodeFromText(primary, AIRPORT_CODES);
    const distMatch = primary.match(/\(([^)]*(?:km|m)[^)]*)\)/i) || String(raw || "").match(/\(([^)]*(?:km|m)[^)]*)\)/i);
    const nameOnly = primary.replace(/\([^)]*\)/g, "").trim().replace(/[,\s-]+$/, "") || primary;
    return {
      name: nameOnly,
      code: code || "",
      label: code ? `${nameOnly} (${code})` : nameOnly,
      transferNote: distMatch ? distMatch[1].trim() : "",
      fullRaw: String(raw || "").trim(),
    };
  }

  function extractStation(raw, fallbackCity) {
    const primary = cleanSegmentLabel(raw) || (fallbackCity ? `${fallbackCity} Railway Station` : "Nearest Railway Station");
    const parensMatch = primary.match(/\(([A-Z]{2,5})\b/);
    const code = parensMatch ? parensMatch[1] : findCodeFromText(primary, STATION_CODES);
    const distMatch = primary.match(/(\d+(?:\.\d+)?\s*(?:km|m)(?:\s+to\s+[a-z\s]+)?)/i) || String(raw || "").match(/(\d+(?:\.\d+)?\s*(?:km|m))/i);
    const nameOnly = primary.replace(/\([^)]*\)/g, "").trim().replace(/[,\s-]+$/, "") || primary;
    return {
      name: nameOnly,
      code: code || "",
      label: code ? `${nameOnly} (${code})` : nameOnly,
      transferNote: distMatch ? `${distMatch[1].trim()} to temple` : "",
      fullRaw: String(raw || "").trim(),
    };
  }

  function buildGoogleMapsRouteUrl(origin, stops, roundTrip, mode) {
    if (!stops.length) return "";
    const travelmode = mode === "rail" ? "transit" : "driving";
    const fmtPoint = (p) => (p.lat && p.lon ? `${p.lat.toFixed(5)},${p.lon.toFixed(5)}` : encodeURIComponent(`${p.name}, ${p.state || "India"}`));
    const origStr = fmtPoint(origin);
    const destObj = roundTrip ? origin : stops[stops.length - 1];
    const destStr = fmtPoint(destObj);
    const wayList = roundTrip ? stops : stops.slice(0, -1);
    let url = `https://www.google.com/maps/dir/?api=1&origin=${origStr}&destination=${destStr}&travelmode=${travelmode}`;
    if (wayList.length) {
      url += `&waypoints=${wayList.slice(0, 9).map(fmtPoint).join("|")}`;
    }
    return url;
  }

  function buildSingleLegUrl(fromPt, toPt, mode, depDate) {
    const f = fromPt.lat && fromPt.lon ? `${fromPt.lat.toFixed(5)},${fromPt.lon.toFixed(5)}` : encodeURIComponent(fromPt.label || fromPt.name);
    const t = toPt.lat && toPt.lon ? `${toPt.lat.toFixed(5)},${toPt.lon.toFixed(5)}` : encodeURIComponent(toPt.label || toPt.name);
    const d = depDate instanceof Date && !Number.isNaN(depDate.getTime()) ? depDate : null;
    if (mode === "air") {
      const fCode = (fromPt.airportCode || "").toUpperCase();
      const tCode = (toPt.airportCode || "").toUpperCase();
      if (fCode && tCode && d) {
        return `https://www.ixigo.com/search/result/flight?from=${fCode}&to=${tCode}&date=${formatIxigoDate(d)}&adults=1&children=0&infants=0&class=e&source=Search%20Form`;
      }
      const q = `flights from ${fCode || fromPt.name} to ${tCode || toPt.name}${d ? ` on ${formatDateShort(d)}` : ""}`;
      return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
    }
    if (mode === "rail") {
      const fCode = (fromPt.stationCode || "").toUpperCase();
      const tCode = (toPt.stationCode || "").toUpperCase();
      if (fCode && tCode && d) {
        return `https://www.ixigo.com/search/result/train/${fCode}/${tCode}/${formatIxigoDate(d)}//1/0/0/0/ALL`;
      }
      const q = `trains from ${fCode || fromPt.name} to ${tCode || toPt.name}${d ? ` on ${formatDateShort(d)}` : ""}`;
      return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
    }
    return `https://www.google.com/maps/dir/?api=1&origin=${f}&destination=${t}&travelmode=driving`;
  }

  function buildLegAlternateLinks(fromPt, toPt, mode, depDate) {
    const links = [];
    const d = depDate instanceof Date && !Number.isNaN(depDate.getTime()) ? depDate : null;
    if (mode === "rail") {
      const fCode = (fromPt.stationCode || "").toUpperCase();
      const tCode = (toPt.stationCode || "").toUpperCase();
      if (fCode && tCode && d) {
        links.push({ label: "ConfirmTkt →", url: `https://www.confirmtkt.com/rbooking/trains/from/${fCode}/to/${tCode}/${formatHyphenDate(d)}` });
      }
      links.push({ label: "IRCTC Portal ↗", url: "https://www.irctc.co.in/nget/train-search" });
      links.push({ label: "Google Trains →", url: `https://www.google.com/search?q=${encodeURIComponent(`trains from ${fCode || fromPt.name} to ${tCode || toPt.name}${d ? ` on ${formatDateShort(d)}` : ""}`)}` });
    } else if (mode === "air") {
      const fCode = (fromPt.airportCode || "").toUpperCase();
      const tCode = (toPt.airportCode || "").toUpperCase();
      if (fCode && tCode && d) {
        links.push({ label: "Skyscanner →", url: `https://www.skyscanner.co.in/transport/flights/${fCode.toLowerCase()}/${tCode.toLowerCase()}/${formatSkyscannerDate(d)}/` });
      }
      links.push({ label: "Google Flights →", url: `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights from ${fCode || fromPt.name} to ${tCode || toPt.name}${d ? ` on ${formatIsoDate(d)}` : ""}`)}` });
    }
    return links;
  }

  function optimizeStopOrder(origin, stopIds, byId) {
    const pool = stopIds.filter((id) => byId[id]);
    if (pool.length <= 2) return pool;
    const ordered = [];
    let current = { lat: origin.lat, lon: origin.lon };
    const remaining = [...pool];
    while (remaining.length) {
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < remaining.length; i++) {
        const d = haversineKm(current, byId[remaining[i]]);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      }
      const nextId = remaining.splice(bestIdx, 1)[0];
      ordered.push(nextId);
      current = byId[nextId];
    }
    return ordered;
  }

  function formatDateShort(dateObj) {
    try {
      return dateObj.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
    } catch {
      return dateObj.toISOString().slice(0, 10);
    }
  }

  // Core multi-modal route & itinerary engine
  function computeTourPlan(draft, catalog) {
    const origin = resolveOrigin(draft.originId);
    const mode = ["road", "rail", "air"].includes(draft.mode) ? draft.mode : "road";
    const roundTrip = Boolean(draft.roundTrip);
    const stops = (draft.stopIds || []).map((id) => catalog.byId[id]).filter(Boolean);
    const snap = bridge() ? bridge().getSnapshot() : {};

    const notesFor = (t) => {
      if (!t) return "";
      const bucket = t._tradition === "mahadev" ? snap.notes : (snap[t._tradition] && snap[t._tradition].notes);
      return bucket && bucket[t.id] ? String(bucket[t.id]).trim() : "";
    };

    const points = [
      {
        isOrigin: true,
        name: origin.name,
        city: origin.name,
        state: origin.state,
        lat: origin.lat,
        lon: origin.lon,
        airport: { name: origin.airport, code: origin.airportCode, label: `${origin.airport} (${origin.airportCode})`, transferNote: "" },
        station: { name: origin.station, code: origin.stationCode, label: `${origin.station} (${origin.stationCode})`, transferNote: "" },
      },
      ...stops.map((t) => {
        const tg = t.travelGuide || {};
        return {
          isOrigin: false,
          shrine: t,
          name: t.name,
          city: t.city || "",
          state: t.state || "",
          lat: t.lat,
          lon: t.lon,
          airport: extractAirport(tg.nearestAirport, t.city),
          station: extractStation(tg.nearestRailway, t.city),
        };
      }),
    ];
    if (roundTrip && stops.length) {
      points.push(Object.assign({}, points[0], { isReturn: true }));
    }

    // Establish departure base date (user Start Date or default +14 day preview date for live-search links)
    const parsedBase = draft.startDate ? new Date(`${draft.startDate}T00:00:00`) : null;
    const validBase = Boolean(parsedBase && !Number.isNaN(parsedBase.getTime()));
    const nowRef = new Date();
    const effectiveBase = validBase
      ? parsedBase
      : new Date(nowRef.getFullYear(), nowRef.getMonth(), nowRef.getDate() + 14);
    const usingPreviewDate = !validBase;

    const legs = [];
    const dossiers = [];
    let totalKm = 0;
    let totalHours = 0;
    let dayCursor = 1;
    const tripBudget = {
      railSl: 0,
      rail3a: 0,
      rail2a: 0,
      airLow: 0,
      airHigh: 0,
      roadSedan: 0,
      roadSuv: 0,
      hasRailLegs: false,
      hasAirLegs: false,
      hasLocalLegs: false,
    };

    for (let i = 0; i < points.length - 1; i++) {
      const fromPt = points[i];
      const toPt = points[i + 1];
      const airDist = Math.max(1, haversineKm(fromPt, toPt));
      const hill = isHillShrine(fromPt.shrine) || isHillShrine(toPt.shrine);

      const legDepDate = new Date(effectiveBase);
      legDepDate.setDate(legDepDate.getDate() + Math.max(0, dayCursor - 1));
      const depDateIso = formatIsoDate(legDepDate);
      const depDateShort = formatDateShort(legDepDate);

      let legType = mode;
      let distKm = 0;
      let hours = 0;
      let fromLabel = "";
      let toLabel = "";
      let fromCode = "";
      let toCode = "";
      let transferNote = "";
      let routeDetail = "";
      let linkLabel = "";
      let actionUrl = "";
      let altLinks = [];
      let popularTrains = [];
      let fareEst = null;

      if (mode === "road") {
        const factor = hill ? 1.42 : 1.28;
        distKm = Math.round(airDist * factor);
        const avgSpeed = hill ? 36 : 54;
        hours = distKm / avgSpeed;
        fromLabel = fromPt.isOrigin ? `${fromPt.name} (Start)` : `${fromPt.name}, ${fromPt.city}`;
        toLabel = toPt.isReturn ? `${toPt.name} (Return Home)` : `${toPt.name}, ${toPt.city}`;
        routeDetail = toPt.shrine && toPt.shrine.travelGuide ? (toPt.shrine.travelGuide.roadAccess || "") : `Direct highway drive back to ${toPt.name}`;
        const fuel = estimateRoadFuel(distKm);
        fareEst = { kind: "road", sedan: fuel.sedan, suv: fuel.suv };
        tripBudget.roadSedan += fuel.sedan;
        tripBudget.roadSuv += fuel.suv;
        linkLabel = "Google Maps Directions →";
        actionUrl = buildSingleLegUrl({ lat: fromPt.lat, lon: fromPt.lon, name: fromLabel }, { lat: toPt.lat, lon: toPt.lon, name: toLabel }, "road", legDepDate);
      } else if (mode === "rail") {
        const sameStation =
          (fromPt.station.code && toPt.station.code && fromPt.station.code === toPt.station.code) ||
          fromPt.station.name.toLowerCase() === toPt.station.name.toLowerCase();
        if (sameStation) {
          legType = "local";
          tripBudget.hasLocalLegs = true;
          distKm = Math.round(airDist * (hill ? 1.4 : 1.28));
          hours = distKm / (hill ? 35 : 46);
          fromLabel = `${fromPt.name}`;
          toLabel = `${toPt.name}`;
          transferNote = `Shared railway hub: ${toPt.station.label} — take local taxi/bus directly between shrines.`;
          routeDetail = toPt.shrine && toPt.shrine.travelGuide ? toPt.shrine.travelGuide.roadAccess : "";
          const fuel = estimateRoadFuel(distKm);
          fareEst = { kind: "road", sedan: fuel.sedan, suv: fuel.suv };
          tripBudget.roadSedan += fuel.sedan;
          tripBudget.roadSuv += fuel.suv;
          linkLabel = "Local Road Route →";
          actionUrl = buildSingleLegUrl({ lat: fromPt.lat, lon: fromPt.lon, name: fromPt.name }, { lat: toPt.lat, lon: toPt.lon, name: toPt.name }, "road", legDepDate);
        } else {
          tripBudget.hasRailLegs = true;
          distKm = Math.round(airDist * 1.22);
          hours = Math.max(0.75, distKm / 55);
          fromLabel = fromPt.station.label;
          toLabel = toPt.station.label;
          fromCode = fromPt.station.code || "";
          toCode = toPt.station.code || "";
          transferNote = toPt.station.transferNote ? `Last-mile: ${toPt.station.transferNote}` : "";
          routeDetail = toPt.shrine && toPt.shrine.travelGuide ? `Shrine railway info: ${toPt.shrine.travelGuide.nearestRailway}` : `Return rail terminal: ${toPt.station.label}`;
          popularTrains = lookupPopularTrains(fromCode, toCode);
          const rf = estimateRailFares(distKm);
          fareEst = { kind: "rail", ...rf };
          tripBudget.railSl += rf.sl;
          tripBudget.rail3a += rf.ac3;
          tripBudget.rail2a += rf.ac2;
          const fRef = { stationCode: fromCode, name: fromPt.station.name, label: fromLabel };
          const tRef = { stationCode: toCode, name: toPt.station.name, label: toLabel };
          linkLabel = "Check Live on ixigo →";
          actionUrl = buildSingleLegUrl(fRef, tRef, "rail", legDepDate);
          altLinks = buildLegAlternateLinks(fRef, tRef, "rail", legDepDate);
        }
      } else if (mode === "air") {
        const sameAirport =
          (fromPt.airport.code && toPt.airport.code && fromPt.airport.code === toPt.airport.code) ||
          fromPt.airport.name.toLowerCase() === toPt.airport.name.toLowerCase() ||
          airDist < 120;
        if (sameAirport) {
          legType = "local";
          tripBudget.hasLocalLegs = true;
          distKm = Math.round(airDist * (hill ? 1.42 : 1.28));
          hours = distKm / (hill ? 35 : 48);
          fromLabel = `${fromPt.name}`;
          toLabel = `${toPt.name}`;
          transferNote =
            fromPt.airport.code && toPt.airport.code && fromPt.airport.code === toPt.airport.code
              ? `Shared airport hub (${toPt.airport.code}) — direct cab/road transfer recommended.`
              : `Short distance (~${Math.round(airDist)} km) — direct cab/road transfer faster than flying.`;
          routeDetail = toPt.shrine && toPt.shrine.travelGuide ? toPt.shrine.travelGuide.roadAccess : "";
          const fuel = estimateRoadFuel(distKm);
          fareEst = { kind: "road", sedan: fuel.sedan, suv: fuel.suv };
          tripBudget.roadSedan += fuel.sedan;
          tripBudget.roadSuv += fuel.suv;
          linkLabel = "Cab Route →";
          actionUrl = buildSingleLegUrl({ lat: fromPt.lat, lon: fromPt.lon, name: fromPt.name }, { lat: toPt.lat, lon: toPt.lon, name: toPt.name }, "road", legDepDate);
        } else {
          tripBudget.hasAirLegs = true;
          distKm = Math.round(airDist);
          hours = distKm / 710 + 0.85; // cruise + taxi/takeoff
          fromLabel = fromPt.airport.label;
          toLabel = toPt.airport.label;
          fromCode = fromPt.airport.code || "";
          toCode = toPt.airport.code || "";
          transferNote = toPt.airport.transferNote ? `Airport transfer: ${toPt.airport.transferNote} to ${toPt.name}` : "";
          routeDetail = toPt.shrine && toPt.shrine.travelGuide ? `Airport access: ${toPt.shrine.travelGuide.nearestAirport}` : `Arrival back at ${toPt.airport.label}`;
          const af = estimateAirFareRange(distKm, legDepDate);
          fareEst = { kind: "air", ...af };
          tripBudget.airLow += af.low;
          tripBudget.airHigh += af.high;
          const fRef = { airportCode: fromCode, name: fromPt.airport.name, label: fromLabel };
          const tRef = { airportCode: toCode, name: toPt.airport.name, label: toLabel };
          linkLabel = "Check Live on ixigo →";
          actionUrl = buildSingleLegUrl(fRef, tRef, "air", legDepDate);
          altLinks = buildLegAlternateLinks(fRef, tRef, "air", legDepDate);
        }
      }

      totalKm += distKm;
      totalHours += hours;
      const legObj = {
        index: i + 1,
        legType,
        fromLabel,
        toLabel,
        fromCode,
        toCode,
        fromEntity: fromPt.name,
        toEntity: toPt.isReturn ? `${toPt.name} (Return)` : toPt.name,
        distKm,
        hours,
        durationLabel: formatDurationHours(hours),
        depDateIso,
        depDateShort,
        isPreviewDate: usingPreviewDate,
        transferNote,
        routeDetail,
        popularTrains,
        fareEst,
        linkLabel,
        actionUrl,
        altLinks,
        isReturn: Boolean(toPt.isReturn),
      };
      legs.push(legObj);

      // Build stop dossier aligned with exact dayCursor
      if (toPt.shrine && !toPt.isReturn) {
        const t = toPt.shrine;
        const stayDays = parseStayDays(t.travelGuide && t.travelGuide.recommendedStayDays);
        const travelDayAdd = hours >= 7 ? 1 : 0;
        const startDay = dayCursor + travelDayAdd;
        const endDay = Math.max(startDay, startDay + Math.ceil(stayDays) - 1);
        dayCursor = endDay + (stayDays < 1 ? 0 : 1);

        let dateRange = startDay === endDay ? `Day ${startDay}` : `Day ${startDay}–${endDay}`;
        if (validBase) {
          const d1 = new Date(effectiveBase);
          d1.setDate(d1.getDate() + (startDay - 1));
          const d2 = new Date(effectiveBase);
          d2.setDate(d2.getDate() + (endDay - 1));
          dateRange += startDay === endDay ? ` (${formatDateShort(d1)})` : ` (${formatDateShort(d1)} – ${formatDateShort(d2)})`;
        }

        const tg = t.travelGuide || {};
        const bn = t.bhaktanivas || {};
        dossiers.push({
          order: dossiers.length + 1,
          shrine: t,
          dateRange,
          incomingLeg: legObj,
          darshanTimings: tg.darshanTimings || "Check official trust portal",
          aartiSchedule: tg.aartiSchedule || "—",
          recommendedStayDays: tg.recommendedStayDays || "1 Day",
          bestSeason: tg.bestSeason || "—",
          dressCode: tg.dressCode || "Modest traditional attire recommended",
          roadAccess: tg.roadAccess || "",
          nearestRailway: tg.nearestRailway || "",
          nearestAirport: tg.nearestAirport || "",
          nearbyPlaces: Array.isArray(tg.nearbyPlaces) ? tg.nearbyPlaces : [],
          pilgrimTips: Array.isArray(tg.pilgrimTips) ? tg.pilgrimTips : [],
          bhaktaSummary: bn.summary || "",
          bhaktaProperties: Array.isArray(bn.properties) ? bn.properties : [],
          bhaktaTariff: bn.approxTariff || "",
          bhaktaCheckIn: bn.checkInTips || "",
          bhaktaUrl: bn.bookingPortalUrl || "",
          bhaktaLabel: bn.bookingLabel || "Official Stay Info",
          rituals: Array.isArray(t.abhishekRituals) ? t.abhishekRituals : [],
          ritualLabel: t.abhishekAvailabilityLabel || "",
          ritualUrl: t.abhishekBookingUrl || "",
          ritualNotice: t.abhishekNotice || "",
          extraPortals: Array.isArray(t.extraPortals) ? t.extraPortals : [],
          personalNote: notesFor(t),
        });
      }
    }

    // Build honest summary string for total trip budget
    if (mode === "rail" && tripBudget.hasRailLegs) {
      tripBudget.summaryValue = `${formatInr(tripBudget.railSl)}–${formatInr(tripBudget.rail3a)}`;
      tripBudget.summarySub = `Est. rail SL–3A/person${tripBudget.hasLocalLegs ? " (+ local cab)" : ""}`;
    } else if (mode === "air" && tripBudget.hasAirLegs) {
      tripBudget.summaryValue = `${formatInr(tripBudget.airLow)}–${formatInr(tripBudget.airHigh)}`;
      tripBudget.summarySub = `Est. airfare/person${tripBudget.hasLocalLegs ? " (+ local cab)" : ""}`;
    } else {
      tripBudget.summaryValue = `${formatInr(tripBudget.roadSedan)}–${formatInr(tripBudget.roadSuv)}`;
      tripBudget.summarySub = "Est. fuel (sedan–SUV)";
    }

    const estTotalDays = Math.max(1, dayCursor - (stops.length ? 0 : 1));
    const overallMapsUrl = buildGoogleMapsRouteUrl(origin, stops, roundTrip, mode === "air" ? "road" : mode);

    return {
      title: String(draft.title || "").trim() || `${origin.name} Sacred ${mode === "air" ? "Air" : mode === "rail" ? "Rail" : "Road"} Yatra`,
      origin,
      mode,
      roundTrip,
      startDate: draft.startDate || "",
      usingPreviewDate,
      previewDateShort: formatDateShort(effectiveBase),
      stops,
      legs,
      dossiers,
      totalKm,
      totalHours,
      totalDurationLabel: formatDurationHours(totalHours),
      tripBudget,
      estTotalDays,
      overallMapsUrl,
      generatedAt: new Date(),
    };
  }

  // Persistence helpers wired straight into ADHYATMA_APP_BRIDGE (auto-saves to Firestore)
  function getTourStore() {
    const b = bridge();
    if (!b || !b.getTourData) return { customTours: [], tourDrafts: {} };
    return b.getTourData();
  }

  function saveTourStore(patch) {
    const b = bridge();
    if (!b || !b.saveTourData) return;
    b.saveTourData(patch);
  }

  function defaultOriginFromProfile() {
    const b = bridge();
    const prof = b && b.getSnapshot ? (b.getSnapshot().profile || {}) : {};
    const home = String(prof.homeCity || "").trim();
    if (home) {
      const h = resolveOrigin(home);
      if (h) return h.id;
    }
    return "pune";
  }

  function getDraftForScope(scope) {
    const store = getTourStore();
    const saved = store.tourDrafts && store.tourDrafts[scope];
    if (saved && typeof saved === "object") {
      return {
        title: typeof saved.title === "string" ? saved.title : "",
        originId: typeof saved.originId === "string" && saved.originId ? saved.originId : defaultOriginFromProfile(),
        mode: ["road", "rail", "air"].includes(saved.mode) ? saved.mode : "road",
        roundTrip: Boolean(saved.roundTrip),
        startDate: typeof saved.startDate === "string" ? saved.startDate : "",
        stopIds: Array.isArray(saved.stopIds) ? [...saved.stopIds] : [],
      };
    }
    return {
      title: "",
      originId: defaultOriginFromProfile(),
      mode: "road",
      roundTrip: false,
      startDate: "",
      stopIds: [],
    };
  }

  function setDraftForScope(scope, draft) {
    const store = getTourStore();
    const nextDrafts = Object.assign({}, store.tourDrafts || {}, { [scope]: draft });
    saveTourStore({ tourDrafts: nextDrafts });
  }

  function getUi(scope) {
    if (!uiState.byScope[scope]) {
      uiState.byScope[scope] = {
        search: "",
        traditionFilter: scope === "all" ? "all" : scope,
        showOtherTraditions: false,
      };
    }
    return uiState.byScope[scope];
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function modeTitle(mode) {
    if (mode === "rail") return "Rail (Station-to-Station)";
    if (mode === "air") return "Air (Airport-to-Airport)";
    return "Road (End-to-End Highway)";
  }

  function modeBadge(mode) {
    if (mode === "rail") return "Train";
    if (mode === "air") return "Flight";
    return "Drive";
  }

  // Build crisp standalone printable HTML for PDF export (rendered cleanly in browser Save as PDF)
  function buildPrintableHtml(plan, userProfile) {
    const logoUrl = new URL("assets/adhyatma_logo.png", window.location.href).href;
    const traveler = [userProfile && userProfile.name, userProfile && userProfile.email].filter(Boolean).join(" • ") || "Devotee";
    const startLabel = plan.startDate ? formatDateShort(new Date(`${plan.startDate}T00:00:00`)) : "Flexible";

    const legRows = plan.legs
      .map((l) => {
        const tag = l.legType === "air" ? "AIR" : l.legType === "rail" ? "RAIL" : l.legType === "local" ? "TRANSFER" : "ROAD";
        let fareSummary = "—";
        if (l.fareEst && l.fareEst.kind === "rail") {
          fareSummary = `SL ${formatInr(l.fareEst.sl)} • 3A ${formatInr(l.fareEst.ac3)} • 2A ${formatInr(l.fareEst.ac2)}${l.fareEst.cc ? ` • CC ${formatInr(l.fareEst.cc)}` : ""}`;
        } else if (l.fareEst && l.fareEst.kind === "air") {
          fareSummary = `${formatInr(l.fareEst.low)}–${formatInr(l.fareEst.high)} (${l.fareEst.leadLabel})`;
        } else if (l.fareEst && l.fareEst.kind === "road") {
          fareSummary = `Fuel est. ${formatInr(l.fareEst.sedan)}–${formatInr(l.fareEst.suv)}`;
        }
        const notes = [];
        if (l.transferNote) notes.push(`<div>${escapeHtml(l.transferNote)}</div>`);
        if (l.popularTrains && l.popularTrains.length) {
          notes.push(`<div><strong>Commonly Operated Trains:</strong> ${escapeHtml(l.popularTrains.join(" • "))} <em>(verify live schedule for ${escapeHtml(l.depDateShort)})</em></div>`);
        }
        if (l.legType === "rail" || l.legType === "air") {
          const allLinks = [{ label: l.linkLabel.replace(" →", ""), url: l.actionUrl }, ...(l.altLinks || []).map((a) => ({ label: a.label.replace(/[ →↗]/g, ""), url: a.url }))];
          notes.push(`<div><strong>Live Check:</strong> ${allLinks.map((x) => `<a href="${escapeHtml(x.url)}" style="color:#9a4f00;">${escapeHtml(x.label)}</a>`).join(" | ")}</div>`);
        }
        return `<tr>
          <td><strong>${l.index}</strong></td>
          <td><span class="badge">${escapeHtml(tag)}</span><div class="sub">${escapeHtml(l.depDateShort)}${l.isPreviewDate ? " *" : ""}</div></td>
          <td><strong>${escapeHtml(l.fromLabel)}</strong><div class="sub">${escapeHtml(l.fromEntity)}</div></td>
          <td><strong>${escapeHtml(l.toLabel)}</strong><div class="sub">${escapeHtml(l.toEntity)}</div></td>
          <td class="num">~${l.distKm.toLocaleString("en-IN")} km<div class="sub">${escapeHtml(l.durationLabel)}</div></td>
          <td>${escapeHtml(fareSummary)}</td>
        </tr>${notes.length ? `<tr class="note-row"><td colspan="6">${notes.join("")}</td></tr>` : ""}`;
      })
      .join("");

    const dossierCards = plan.dossiers
      .map((d) => {
        const t = d.shrine;
        const bnProps = d.bhaktaProperties.length
          ? `<ul>${d.bhaktaProperties.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`
          : "";
        const rituals = d.rituals.length
          ? `<ul>${d.rituals.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`
          : "";
        const tips = d.pilgrimTips.length
          ? `<ul>${d.pilgrimTips.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`
          : "";
        const portals = [
          d.bhaktaUrl ? `<a href="${escapeHtml(d.bhaktaUrl)}">${escapeHtml(d.bhaktaLabel)}: ${escapeHtml(d.bhaktaUrl)}</a>` : "",
          d.ritualUrl && d.ritualUrl !== d.bhaktaUrl ? `<a href="${escapeHtml(d.ritualUrl)}">Pooja / Seva Portal: ${escapeHtml(d.ritualUrl)}</a>` : "",
          ...d.extraPortals
            .filter((p) => p.url && p.url !== d.bhaktaUrl && p.url !== d.ritualUrl)
            .slice(0, 2)
            .map((p) => `<a href="${escapeHtml(p.url)}">${escapeHtml(p.label)}: ${escapeHtml(p.url)}</a>`),
        ].filter(Boolean);

        return `<section class="stop-card">
          <div class="stop-head">
            <div>
              <span class="pill">${escapeHtml(t._traditionLabel)}</span>
              <span class="pill alt">${escapeHtml(d.dateRange)}</span>
              <h3>${d.order}. ${escapeHtml(t.name)} <span class="loc">— ${escapeHtml(t.city)}, ${escapeHtml(t.state)}</span></h3>
            </div>
            <div class="stay-tag">Stay: ${escapeHtml(d.recommendedStayDays)}</div>
          </div>

          <div class="grid2">
            <div class="box">
              <h4>Temple Visit &amp; Aarti Timings</h4>
              <p><strong>Darshan:</strong> ${escapeHtml(d.darshanTimings)}</p>
              <p><strong>Aarti:</strong> ${escapeHtml(d.aartiSchedule)}</p>
              <p><strong>Best Season:</strong> ${escapeHtml(d.bestSeason)}</p>
              <p><strong>Dress Code:</strong> ${escapeHtml(d.dressCode)}</p>
            </div>
            <div class="box">
              <h4>Travel &amp; Connectivity</h4>
              <p><strong>Nearest Airport:</strong> ${escapeHtml(d.nearestAirport)}</p>
              <p><strong>Nearest Railway:</strong> ${escapeHtml(d.nearestRailway)}</p>
              ${d.roadAccess ? `<p><strong>Road Access:</strong> ${escapeHtml(d.roadAccess)}</p>` : ""}
            </div>
          </div>

          <div class="grid2">
            <div class="box">
              <h4>Bhakta Nivas &amp; Trust Stay</h4>
              <p>${escapeHtml(d.bhaktaSummary)}</p>
              ${bnProps}
              ${d.bhaktaTariff ? `<p><strong>Approx Tariff:</strong> ${escapeHtml(d.bhaktaTariff)}</p>` : ""}
              ${d.bhaktaCheckIn ? `<p><strong>Check-In Tips:</strong> ${escapeHtml(d.bhaktaCheckIn)}</p>` : ""}
            </div>
            <div class="box">
              <h4>Abhishek, Seva &amp; Rituals</h4>
              ${d.ritualLabel ? `<p><strong>Booking Mode:</strong> ${escapeHtml(d.ritualLabel)}</p>` : ""}
              ${rituals}
              ${d.ritualNotice ? `<p class="muted">${escapeHtml(d.ritualNotice)}</p>` : ""}
            </div>
          </div>

          ${d.nearbyPlaces.length ? `<p class="inline-info"><strong>Nearby Sacred Places:</strong> ${escapeHtml(d.nearbyPlaces.join(" • "))}</p>` : ""}
          ${tips ? `<div class="tips"><strong>Pilgrim Tips:</strong>${tips}</div>` : ""}
          ${d.personalNote ? `<div class="personal-note"><strong>My Personal Note:</strong> ${escapeHtml(d.personalNote)}</div>` : ""}
          ${portals.length ? `<div class="portals"><strong>Official Portals:</strong> ${portals.join(" &nbsp;|&nbsp; ")}</div>` : ""}
        </section>`;
      })
      .join("");

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(plan.title)} — अध्यात्म Yatra Plan</title>
<style>
  @page { size: A4; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font-family: "Plus Jakarta Sans", "Segoe UI", "Noto Sans Devanagari", Arial, sans-serif; color: #1a1738; margin: 0; padding: 18px; background: #fff; font-size: 11px; line-height: 1.48; }
  .header { display: flex; align-items: center; justify-content: space-between; gap: 16px; border-bottom: 3px solid #9a4f00; padding-bottom: 12px; margin-bottom: 16px; }
  .header-left { display: flex; align-items: center; gap: 14px; }
  .header img { width: 78px; height: auto; display: block; }
  .eyebrow { text-transform: uppercase; letter-spacing: 0.12em; font-size: 9px; font-weight: 700; color: #9a4f00; }
  h1 { margin: 2px 0 4px; font-size: 21px; color: #1a1738; }
  .meta { font-size: 10.5px; color: #46405b; }
  .print-bar { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 12px; }
  .print-bar button { padding: 8px 16px; border-radius: 8px; border: 1px solid #9a4f00; background: #9a4f00; color: #fff; font-weight: 700; cursor: pointer; font-size: 12px; }
  .print-bar button.sec { background: #fff; color: #1a1738; border-color: #cfc6b9; }
  .summary-strip { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 16px; }
  .stat { border: 1px solid #e2d4c2; border-top: 3px solid #9a4f00; border-radius: 8px; padding: 8px 10px; background: #fcf8f2; }
  .stat .k { font-size: 9px; text-transform: uppercase; color: #5b5570; font-weight: 700; letter-spacing: 0.06em; }
  .stat .v { font-size: 13px; font-weight: 700; color: #1a1738; margin-top: 2px; }
  h2 { font-size: 14px; color: #1a1738; margin: 16px 0 8px; border-left: 4px solid #9a4f00; padding-left: 8px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 10px; }
  th { background: #1a1738; color: #fffdf9; text-align: left; padding: 6px 8px; font-weight: 700; }
  td { border-bottom: 1px solid #e6ddd0; padding: 6px 8px; vertical-align: top; }
  td.num, th.num { text-align: right; white-space: nowrap; }
  .sub { font-size: 9px; color: #5b5570; }
  .note-row td { background: #faf4ea; color: #5c3a14; font-size: 9.2px; padding: 4px 8px 5px; line-height: 1.45; }
  .badge { display: inline-block; background: #f9ead7; color: #7d4000; border: 1px solid #e4caa4; border-radius: 99px; padding: 1px 7px; font-size: 8.5px; font-weight: 700; }
  .stop-card { border: 1px solid #dfd3c3; border-top: 3px solid #1a1738; border-radius: 10px; padding: 11px 13px; margin-bottom: 12px; page-break-inside: avoid; background: #fffdf9; }
  .stop-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; border-bottom: 1px solid #ede4d6; padding-bottom: 6px; margin-bottom: 8px; }
  .stop-head h3 { margin: 4px 0 0; font-size: 14px; color: #1a1738; }
  .loc { font-weight: 500; color: #534e66; font-size: 11.5px; }
  .pill { display: inline-block; background: #1a1738; color: #fff; padding: 1px 8px; border-radius: 99px; font-size: 8.5px; font-weight: 700; margin-right: 4px; }
  .pill.alt { background: #f9ead7; color: #7d4000; border: 1px solid #e4caa4; }
  .stay-tag { font-size: 9.5px; font-weight: 700; color: #9a4f00; white-space: nowrap; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 6px; }
  .box { background: #faf6ef; border: 1px solid #eae0d2; border-radius: 7px; padding: 7px 9px; }
  .box h4 { margin: 0 0 4px; font-size: 10.5px; color: #9a4f00; text-transform: uppercase; letter-spacing: 0.04em; }
  .box p { margin: 2px 0; font-size: 9.8px; }
  .box ul, .tips ul { margin: 3px 0 3px 16px; padding: 0; font-size: 9.6px; }
  .inline-info, .tips, .personal-note, .portals { font-size: 9.6px; margin: 4px 0 0; padding-top: 4px; border-top: 1px dashed #e6daca; }
  .personal-note { background: #fdf3dc; padding: 5px 8px; border-radius: 6px; border: 1px solid #ead19a; }
  .portals a { color: #1a1738; text-decoration: none; word-break: break-all; }
  .muted { color: #5c556d; font-size: 9px; }
  .checklist { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; background: #faf6ef; border: 1px solid #e2d4c2; border-radius: 8px; padding: 10px 14px; font-size: 10px; }
  .footer { margin-top: 14px; padding-top: 8px; border-top: 1px solid #dfd3c3; font-size: 9px; color: #5b5570; text-align: center; }
  @media print { .print-bar { display: none !important; } body { padding: 0; } }
</style>
</head>
<body>
  <div class="print-bar">
    <button class="sec" onclick="window.close()">Close</button>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="header">
    <div class="header-left">
      <img src="${escapeHtml(logoUrl)}" alt="अध्यात्म Logo" />
      <div>
        <div class="eyebrow">अध्यात्म — Official Yatra Itinerary &amp; Logistics Dossier</div>
        <h1>${escapeHtml(plan.title)}</h1>
        <div class="meta">Pilgrim: ${escapeHtml(traveler)} &nbsp;•&nbsp; Start: ${escapeHtml(startLabel)} &nbsp;•&nbsp; Generated: ${escapeHtml(formatDateShort(plan.generatedAt))}</div>
      </div>
    </div>
  </div>

  <div class="summary-strip">
    <div class="stat"><div class="k">Origin &amp; Mode</div><div class="v">${escapeHtml(plan.origin.name)} • ${escapeHtml(modeBadge(plan.mode))}</div></div>
    <div class="stat"><div class="k">Sacred Stops</div><div class="v">${plan.stops.length} Shrines${plan.roundTrip ? " (Round Trip)" : ""}</div></div>
    <div class="stat"><div class="k">Est. Distance / Transit</div><div class="v">~${plan.totalKm.toLocaleString("en-IN")} km • ${escapeHtml(plan.totalDurationLabel)}</div></div>
    <div class="stat"><div class="k">Suggested Duration</div><div class="v">~${plan.estTotalDays} Days</div></div>
    <div class="stat"><div class="k">Tentative Budget</div><div class="v">${escapeHtml(plan.tripBudget.summaryValue)}</div><div class="sub">${escapeHtml(plan.tripBudget.summarySub)}</div></div>
  </div>

  <h2>${escapeHtml(modeTitle(plan.mode))} — Route Breakdown &amp; Date-Adjusted Fares</h2>
  ${plan.usingPreviewDate ? `<p class="muted">* No Start Date selected — preview dates starting <strong>${escapeHtml(plan.previewDateShort)}</strong> were used for search links and fare-window estimates.</p>` : ""}
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Mode / Date</th>
        <th>${plan.mode === "air" ? "Departure Airport" : plan.mode === "rail" ? "Departure Station" : "From"}</th>
        <th>${plan.mode === "air" ? "Arrival Airport" : plan.mode === "rail" ? "Arrival Station" : "To"}</th>
        <th class="num">Dist. / Time</th>
        <th>Tentative Fare Est.</th>
      </tr>
    </thead>
    <tbody>${legRows}</tbody>
  </table>
  ${plan.overallMapsUrl ? `<p class="muted"><strong>Full Route Map:</strong> ${escapeHtml(plan.overallMapsUrl)}</p>` : ""}

  <h2>Temple-by-Temple Timings, Bhakta Nivas &amp; Pilgrim Guide</h2>
  ${dossierCards}

  <h2>Pilgrim Essentials &amp; ID Checklist</h2>
  <div class="checklist">
    <div>☐ Original Government Photo ID (Aadhaar / Passport) for Bhakta Nivas &amp; Darshan</div>
    <div>☐ Printed / PDF copies of Trust Bhakta Nivas &amp; Seva booking receipts</div>
    <div>☐ Modest traditional attire (check shrine-specific dress code above)</div>
    <div>☐ Small bag for locker storage (mobiles/smartwatches restricted at many sanctums)</div>
    <div>☐ Basic medicines, ORS, water bottle &amp; comfortable walking footwear</div>
    <div>☐ Offline confirmation of live darshan timings on official trust portals before travel</div>
  </div>

  <div class="footer">
    <strong>अध्यात्म — journey seeking Lord</strong> • Rail/air fares and fuel figures are tentative planning estimates (not live quotes). Verify live train schedules, seat availability, and airfare prices via the pre-filled ixigo, ConfirmTkt, IRCTC, Skyscanner, and Google Flights links above. Always verify temple timings on official trust portals.
  </div>
</body>
</html>`;
  }

  function downloadTourPdf(plan) {
    if (!plan.stops.length) {
      notifyToast("Add at least one temple before downloading your PDF itinerary.");
      return;
    }
    const userProfile = bridge() && bridge().getSnapshot ? bridge().getSnapshot().profile : {};
    const htmlStr = buildPrintableHtml(plan, userProfile);
    const blob = new Blob([htmlStr], { type: "text/html;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const win = window.open(blobUrl, "_blank", "noopener,noreferrer");
    if (win) {
      notifyToast("Opened printable itinerary — choose 'Save as PDF' in the Print dialog.");
      setTimeout(() => {
        try { win.focus(); win.print(); } catch {}
      }, 650);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      return;
    }
    // Popup-blocked fallback: direct HTML download that opens cleanly & prints to PDF
    const a = document.createElement("a");
    a.href = blobUrl;
    const safeName = plan.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "yatra-plan";
    a.download = `adhyatma-${safeName}-pdf-ready.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    notifyToast("Popup blocked — downloaded PDF-ready file. Open it and press Ctrl+P → Save as PDF.");
  }

  function downloadTourTxt(plan) {
    if (!plan.stops.length) {
      notifyToast("Add at least one temple first.");
      return;
    }
    const lines = [
      "अध्यात्म — JOURNEY SEEKING LORD",
      `YATRA PLAN: ${plan.title}`,
      `Origin: ${plan.origin.name}${plan.origin.state ? `, ${plan.origin.state}` : ""}`,
      `Travel Mode: ${modeTitle(plan.mode)}${plan.roundTrip ? " (Round Trip)" : ""}`,
      `Start Date: ${plan.startDate || `Flexible (preview date ${plan.previewDateShort} used for search links)`}`,
      `Total Distance: ~${plan.totalKm} km | Transit: ~${plan.totalDurationLabel} | Est. Duration: ~${plan.estTotalDays} Days`,
      `Tentative Budget: ${plan.tripBudget.summaryValue} (${plan.tripBudget.summarySub} — verify live fares)`,
      plan.overallMapsUrl ? `Route Map: ${plan.overallMapsUrl}` : "",
      "",
      "=== ROUTE LEGS ===",
      ...plan.legs.map((l) => {
        const extra = [];
        if (l.transferNote) extra.push(`   Note: ${l.transferNote}`);
        if (l.fareEst && l.fareEst.kind === "rail") {
          extra.push(`   Tentative Fare: SL ${formatInr(l.fareEst.sl)} | 3A ${formatInr(l.fareEst.ac3)} | 2A ${formatInr(l.fareEst.ac2)}${l.fareEst.cc ? ` | CC ${formatInr(l.fareEst.cc)}` : ""}`);
        } else if (l.fareEst && l.fareEst.kind === "air") {
          extra.push(`   Tentative Airfare: ${formatInr(l.fareEst.low)}-${formatInr(l.fareEst.high)} (${l.fareEst.leadLabel})`);
        } else if (l.fareEst && l.fareEst.kind === "road") {
          extra.push(`   Tentative Fuel Est.: ${formatInr(l.fareEst.sedan)}-${formatInr(l.fareEst.suv)} (sedan-SUV)`);
        }
        if (l.popularTrains && l.popularTrains.length) {
          extra.push(`   Commonly Operated Trains: ${l.popularTrains.join(" | ")}`);
        }
        if (l.actionUrl) extra.push(`   Live Check: ${l.actionUrl}`);
        return `${l.index}. [${l.legType.toUpperCase()} • ${l.depDateShort}] ${l.fromLabel} -> ${l.toLabel} (~${l.distKm} km, ${l.durationLabel})${extra.length ? "\n" + extra.join("\n") : ""}`;
      }),
      "",
      "=== TEMPLE TIMINGS, BHAKTA NIVAS & DETAILS ===",
    ];
    for (const d of plan.dossiers) {
      lines.push(
        "",
        `${d.order}. ${d.shrine.name} (${d.shrine.city}, ${d.shrine.state}) [${d.dateRange}]`,
        `   Darshan Timings: ${d.darshanTimings}`,
        `   Aarti Schedule: ${d.aartiSchedule}`,
        `   Stay: ${d.recommendedStayDays} | Best Season: ${d.bestSeason}`,
        `   Dress Code: ${d.dressCode}`,
        `   Nearest Airport: ${d.nearestAirport}`,
        `   Nearest Railway: ${d.nearestRailway}`,
        `   Bhakta Nivas: ${d.bhaktaSummary}`,
        ...d.bhaktaProperties.map((p) => `     - ${p}`),
        d.bhaktaTariff ? `   Tariff: ${d.bhaktaTariff}` : "",
        d.bhaktaUrl ? `   Stay Booking: ${d.bhaktaUrl}` : "",
        d.rituals.length ? `   Rituals/Seva: ${d.rituals.join(", ")}` : "",
        d.ritualUrl ? `   Seva Portal: ${d.ritualUrl}` : "",
        d.nearbyPlaces.length ? `   Nearby: ${d.nearbyPlaces.join(" • ")}` : "",
        d.personalNote ? `   My Note: ${d.personalNote}` : ""
      );
    }
    const blob = new Blob([lines.filter((x) => x !== undefined).join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = plan.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "yatra-plan";
    a.download = `adhyatma-${safeName}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    notifyToast("Downloaded text summary (.txt).");
  }

  // Render signed-out locked card (no personal tours, no marked shrines shown)
  function renderLoginGate(host, scopeLabel) {
    host.replaceChildren(
      el("div", { class: "mp-login-gate" }, [
        el("div", { class: "mp-gate-badge", text: "Account Required" }),
        el("h3", { text: `Sign in to plan your ${scopeLabel}` }),
        el("p", {
          text: "Login with your Google account to build Road, Rail, or Air tours across one or all temple tabs, auto-attach Bhakta Nivas & timings, save itineraries to your profile, and download PDF guides.",
        }),
        el("div", { class: "mp-gate-actions" }, [
          el("button", {
            type: "button",
            class: "btn btn-primary",
            text: "Sign In Under My Profile →",
            onclick: () => {
              if (bridge() && bridge().switchView) bridge().switchView("account");
            },
          }),
        ]),
      ])
    );
  }

  function renderTourCardForSaved(tour, catalog, scope, hostEl) {
    const plan = computeTourPlan(tour, catalog);
    return el("div", { class: "mp-saved-item" }, [
      el("div", { class: "mp-saved-info" }, [
        el("div", { class: "mp-saved-title-row" }, [
          el("strong", { text: tour.title || plan.title }),
          el("span", { class: "mp-mode-chip", text: modeBadge(tour.mode) }),
          tour.scope === "all" ? el("span", { class: "mp-mode-chip is-cross", text: "All Traditions" }) : null,
        ]),
        el("div", {
          class: "mp-saved-meta",
          text: `${plan.origin.name} • ${plan.stops.length} shrines • ~${plan.totalKm.toLocaleString("en-IN")} km • ~${plan.estTotalDays} days${tour.roundTrip ? " • Round trip" : ""}`,
        }),
      ]),
      el("div", { class: "mp-saved-btns" }, [
        el("button", {
          type: "button",
          class: "mp-mini-btn",
          text: "Load",
          onclick: () => {
            setDraftForScope(scope, {
              title: tour.title || "",
              originId: tour.originId || defaultOriginFromProfile(),
              mode: tour.mode || "road",
              roundTrip: Boolean(tour.roundTrip),
              startDate: tour.startDate || "",
              stopIds: [...(tour.stopIds || [])],
            });
            notifyToast(`Loaded "${tour.title || "tour"}"`);
            renderScopeHost(scope, hostEl);
          },
        }),
        el("button", {
          type: "button",
          class: "mp-mini-btn is-pdf",
          text: "PDF",
          onclick: () => downloadTourPdf(plan),
        }),
        el("button", {
          type: "button",
          class: "mp-mini-btn is-danger",
          text: "Delete",
          onclick: () => {
            const store = getTourStore();
            const next = (store.customTours || []).filter((x) => x.id !== tour.id);
            saveTourStore({ customTours: next });
            notifyToast("Tour removed.");
            refreshAllHosts();
          },
        }),
      ]),
    ]);
  }

  function renderScopeHost(scope, hostEl) {
    if (!hostEl) return;
    uiState.lastRenderedHosts[scope] = hostEl;
    const trMeta = TRADITIONS.find((x) => x.key === scope);
    const scopeTitle = trMeta ? `${trMeta.label} Tour` : "Multi-Temple Yatra Tour";

    if (!isLoggedIn()) {
      renderLoginGate(hostEl, scopeTitle);
      return;
    }

    const catalog = getCatalog();
    const draft = getDraftForScope(scope);
    const ui = getUi(scope);
    const plan = computeTourPlan(draft, catalog);
    const store = getTourStore();
    const allSavedTours = Array.isArray(store.customTours) ? store.customTours : [];
    const scopedSavedTours = scope === "all"
      ? allSavedTours
      : allSavedTours.filter((t) => t.scope === scope || t.scope === "all");

    const updateDraft = (patch) => {
      const next = Object.assign({}, draft, patch);
      setDraftForScope(scope, next);
      renderScopeHost(scope, hostEl);
    };

    // Header
    const header = el("div", { class: "mp-header" }, [
      el("div", {}, [
        el("div", { class: "mp-eyebrow", text: scope === "all" ? "Profile • Cross-Tradition Tour Studio" : `${trMeta.label} • Multi-Modal Tour Studio` }),
        el("h3", { text: scope === "all" ? "Plan a Tour Across All 88 Sacred Shrines" : `Plan Your ${trMeta.label} Tour (Road • Rail • Air)` }),
        el("p", {
          class: "mp-sub",
          text: scope === "all"
            ? "Mix & match shrines from Ganapati, Mahadev, Mahavishnu, and Shakti. Choose Road, Rail, or Air to get complete routes, Bhakta Nivas, timings & a downloadable PDF."
            : `Select ${trMeta.label} shrines (or add from other traditions), pick Road, Rail, or Air, auto-attach Bhakta Nivas & timings, save to your profile, and download PDF.`,
        }),
      ]),
    ]);

    // Controls: Title, Origin, Travel Mode, Start Date, Round Trip
    const originSelect = el("select", {
      class: "mp-input",
      "aria-label": "Starting City",
      onchange: (e) => updateDraft({ originId: e.target.value }),
    }, ORIGIN_HUBS.map((h) => el("option", { value: h.id, selected: draft.originId === h.id, text: `${h.name} (${h.stationCode} / ${h.airportCode})` })));

    const titleInput = el("input", {
      type: "text",
      class: "mp-input",
      placeholder: scope === "all" ? "e.g., Grand Family Yatra 2027" : `e.g., My ${trMeta.label} Pilgrimage`,
      value: draft.title,
      oninput: (e) => {
        draft.title = e.target.value;
        setDraftForScope(scope, draft);
      },
    });

    const dateInput = el("input", {
      type: "date",
      class: "mp-input",
      value: draft.startDate || "",
      "aria-label": "Departure date",
      onchange: (e) => updateDraft({ startDate: e.target.value }),
    });

    const modeTabs = el("div", { class: "mp-mode-group", role: "group", "aria-label": "Travel Mode" }, [
      { id: "road", label: "Road", hint: "End-to-End" },
      { id: "rail", label: "Rail", hint: "Station-to-Station" },
      { id: "air", label: "Air", hint: "Airport-to-Airport" },
    ].map((m) =>
      el("button", {
        type: "button",
        class: `mp-mode-btn${draft.mode === m.id ? " active" : ""}`,
        "aria-pressed": draft.mode === m.id ? "true" : "false",
        onclick: () => updateDraft({ mode: m.id }),
      }, [
        el("strong", { text: m.label }),
        el("span", { text: m.hint }),
      ])
    ));

    const roundTripToggle = el("label", { class: "mp-check-label" }, [
      el("input", {
        type: "checkbox",
        checked: Boolean(draft.roundTrip),
        onchange: (e) => updateDraft({ roundTrip: e.target.checked }),
      }),
      el("span", { text: `Include return leg to ${plan.origin.name}` }),
    ]);

    const controlsGrid = el("div", { class: "mp-controls-card" }, [
      el("div", { class: "mp-form-grid" }, [
        el("div", { class: "mp-field" }, [el("label", { text: "Tour Name" }), titleInput]),
        el("div", { class: "mp-field" }, [el("label", { text: "Starting City (Origin)" }), originSelect]),
        el("div", { class: "mp-field" }, [el("label", { text: "Start Date (For Dates & Fares)" }), dateInput]),
      ]),
      el("div", { class: "mp-mode-row" }, [modeTabs, roundTripToggle]),
    ]);

    // Quick curated presets + optional legacy import
    const activePresets = catalog.presetsByScope[scope] || [];
    const presetRow = el("div", { class: "mp-preset-bar" }, [
      el("span", { class: "mp-preset-label", text: "Quick Circuits:" }),
      ...activePresets.slice(0, 6).map((p) =>
        el("button", {
          type: "button",
          class: "mp-preset-chip",
          text: p.title,
          onclick: () => {
            updateDraft({
              title: p.title,
              stopIds: p.templeIds.filter((id) => catalog.byId[id]),
            });
            notifyToast(`Loaded "${p.title}" (${p.templeIds.length} stops)`);
          },
        })
      ),
    ]);

    // Check if individual tab has legacy road-trip draft stops to import with one click
    let legacyImportBtn = null;
    if (scope !== "all" && bridge() && bridge().getSnapshot) {
      const snap = bridge().getSnapshot();
      const legIds = scope === "mahadev" ? snap.draftIds : (snap[scope] && snap[scope].draftIds);
      if (Array.isArray(legIds) && legIds.length && legIds.some((id) => !draft.stopIds.includes(id))) {
        legacyImportBtn = el("button", {
          type: "button",
          class: "mp-mini-btn",
          text: `Import ${legIds.length} Selected Stops`,
          onclick: () => {
            const merged = [...draft.stopIds];
            legIds.forEach((id) => { if (catalog.byId[id] && !merged.includes(id)) merged.push(id); });
            updateDraft({ stopIds: merged });
          },
        });
      }
    }

    // Two-column Builder: Left = Shrine Selector (supports cross-tradition!), Right = Ordered Itinerary
    const allowCrossFilter = scope === "all" || ui.showOtherTraditions;
    const filterTradition = allowCrossFilter ? ui.traditionFilter : scope;
    const q = ui.search.trim().toLowerCase();
    const availableShrines = catalog.list.filter((t) => {
      if (filterTradition !== "all" && t._tradition !== filterTradition) return false;
      if (q && !`${t.name} ${t.city} ${t.state} ${t._traditionLabel}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const traditionChips = el("div", { class: "mp-filter-chips" }, [
      ...(allowCrossFilter
        ? [
            { id: "all", label: "All (88)" },
            { id: "ganapati", label: "Ganapati" },
            { id: "mahadev", label: "Mahadev" },
            { id: "vishnu", label: "Mahavishnu" },
            { id: "shakti", label: "Shakti" },
          ].map((c) =>
            el("button", {
              type: "button",
              class: `mp-chip${ui.traditionFilter === c.id ? " active" : ""}`,
              text: c.label,
              onclick: () => {
                ui.traditionFilter = c.id;
                renderScopeHost(scope, hostEl);
              },
            })
          )
        : [
            el("button", {
              type: "button",
              class: "mp-chip active",
              text: `${trMeta.label} Shrines`,
            }),
            el("button", {
              type: "button",
              class: "mp-chip is-accent",
              text: "+ Add from Other Tabs",
              onclick: () => {
                ui.showOtherTraditions = true;
                ui.traditionFilter = "all";
                renderScopeHost(scope, hostEl);
              },
            }),
          ]),
    ]);

    const searchBox = el("input", {
      type: "search",
      class: "mp-input",
      placeholder: "Search temple, city, or state...",
      value: ui.search,
      oninput: (e) => {
        ui.search = e.target.value;
        renderScopeHost(scope, hostEl);
      },
    });
    // Preserve focus smoothly after redraw when typing? Use dedicated list updater!
    const pickerList = el("div", { class: "mp-picker-list" });
    const fillPickerList = () => {
      const qq = ui.search.trim().toLowerCase();
      const filtered = catalog.list.filter((t) => {
        if (filterTradition !== "all" && t._tradition !== filterTradition) return false;
        if (qq && !`${t.name} ${t.city} ${t.state} ${t._traditionLabel}`.toLowerCase().includes(qq)) return false;
        return true;
      });
      pickerList.replaceChildren(
        ...filtered.map((t) => {
          const picked = draft.stopIds.includes(t.id);
          return el("button", {
            type: "button",
            class: `mp-picker-item${picked ? " is-picked" : ""}`,
            onclick: () => {
              const next = picked
                ? draft.stopIds.filter((id) => id !== t.id)
                : [...draft.stopIds, t.id];
              updateDraft({ stopIds: next });
            },
          }, [
            el("div", { class: "mp-picker-main" }, [
              el("strong", { text: t.name }),
              el("span", { class: "mp-picker-sub", text: `${t.city}, ${t.state} • ${t._traditionLabel}` }),
            ]),
            el("span", { class: "mp-picker-toggle", text: picked ? "✓ Added" : "+ Add" }),
          ]);
        })
      );
      if (!filtered.length) {
        pickerList.replaceChildren(el("p", { class: "mp-empty", text: "No matching shrines found." }));
      }
    };
    searchBox.oninput = (e) => {
      ui.search = e.target.value;
      fillPickerList();
    };
    fillPickerList();

    const leftCol = el("div", { class: "mp-col" }, [
      el("div", { class: "mp-col-head" }, [
        el("h4", { text: "1. Choose Sacred Stops" }),
        scope !== "all" && ui.showOtherTraditions
          ? el("button", {
              type: "button",
              class: "mp-link-btn",
              text: `${trMeta.label} only`,
              onclick: () => {
                ui.showOtherTraditions = false;
                ui.traditionFilter = scope;
                renderScopeHost(scope, hostEl);
              },
            })
          : null,
      ]),
      traditionChips,
      searchBox,
      pickerList,
    ]);

    const rightStopsWrap = el("div", { class: "mp-selected-list" });
    if (!plan.stops.length) {
      rightStopsWrap.replaceChildren(el("p", { class: "mp-empty", text: "Select shrines on the left or click a Quick Circuit above to generate your complete route." }));
    } else {
      rightStopsWrap.replaceChildren(
        ...plan.stops.map((t, idx) =>
          el("div", { class: "mp-stop-row" }, [
            el("span", { class: "mp-stop-num", text: String(idx + 1) }),
            el("div", { class: "mp-stop-info" }, [
              el("strong", { text: t.name }),
              el("span", { text: `${t._traditionLabel} • ${t.city}, ${t.state}` }),
            ]),
            el("div", { class: "mp-stop-actions" }, [
              el("button", {
                type: "button",
                class: "mp-icon-btn",
                text: "↑",
                "aria-label": "Move stop up",
                disabled: idx === 0,
                onclick: () => {
                  const arr = [...draft.stopIds];
                  [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                  updateDraft({ stopIds: arr });
                },
              }),
              el("button", {
                type: "button",
                class: "mp-icon-btn",
                text: "↓",
                "aria-label": "Move stop down",
                disabled: idx === draft.stopIds.length - 1,
                onclick: () => {
                  const arr = [...draft.stopIds];
                  [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                  updateDraft({ stopIds: arr });
                },
              }),
              el("button", {
                type: "button",
                class: "mp-icon-btn is-danger",
                text: "✕",
                "aria-label": "Remove stop",
                onclick: () => updateDraft({ stopIds: draft.stopIds.filter((id) => id !== t.id) }),
              }),
            ]),
          ])
        )
      );
    }

    const actionRow = el("div", { class: "mp-actions" }, [
      el("button", {
        type: "button",
        class: "btn btn-outline",
        text: "Optimize Order",
        disabled: plan.stops.length < 2,
        onclick: () => {
          const opt = optimizeStopOrder(plan.origin, draft.stopIds, catalog.byId);
          updateDraft({ stopIds: opt });
          notifyToast("Stops reordered for shortest total distance.");
        },
      }),
      el("button", {
        type: "button",
        class: "btn btn-secondary",
        text: "Save Tour to Profile",
        disabled: !plan.stops.length,
        onclick: () => {
          const storeNow = getTourStore();
          const list = Array.isArray(storeNow.customTours) ? [...storeNow.customTours] : [];
          const newTour = {
            id: `tour_${Date.now()}`,
            scope,
            title: String(draft.title || "").trim() || plan.title,
            originId: draft.originId,
            mode: draft.mode,
            roundTrip: Boolean(draft.roundTrip),
            startDate: draft.startDate || "",
            stopIds: [...draft.stopIds],
            createdAt: new Date().toISOString(),
          };
          list.unshift(newTour);
          saveTourStore({ customTours: list.slice(0, 30) });
          notifyToast(`Saved "${newTour.title}" to your profile!`);
          refreshAllHosts();
        },
      }),
      el("button", {
        type: "button",
        class: "btn btn-primary",
        text: "Download PDF",
        disabled: !plan.stops.length,
        onclick: () => downloadTourPdf(plan),
      }),
      el("button", {
        type: "button",
        class: "btn btn-outline",
        text: "Download .txt",
        disabled: !plan.stops.length,
        onclick: () => downloadTourTxt(plan),
      }),
      plan.overallMapsUrl
        ? el("a", {
            class: "btn btn-outline",
            href: plan.overallMapsUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: draft.mode === "rail" ? "Open Transit Map ↗" : "Open Full Route Map ↗",
          })
        : null,
    ]);

    const rightCol = el("div", { class: "mp-col" }, [
      el("div", { class: "mp-col-head" }, [
        el("h4", { text: `2. Selected Stops (${plan.stops.length})` }),
        el("div", { style: "display:flex; gap:8px; align-items:center;" }, [
          legacyImportBtn,
          plan.stops.length
            ? el("button", {
                type: "button",
                class: "mp-link-btn is-danger",
                text: "Clear All",
                onclick: () => updateDraft({ title: "", stopIds: [] }),
              })
            : null,
        ]),
      ]),
      rightStopsWrap,
      actionRow,
    ]);

    const builderGrid = el("div", { class: "mp-builder-grid" }, [leftCol, rightCol]);

    // Generated Full Route + Auto-Attached Logistics Dossier
    const itinerarySection = !plan.stops.length
      ? null
      : el("div", { class: "mp-itinerary" }, [
          el("div", { class: "mp-summary-grid" }, [
            el("div", { class: "mp-stat-card" }, [
              el("span", { class: "mp-stat-k", text: "Route Mode" }),
              el("strong", { text: modeBadge(plan.mode) }),
              el("small", { text: modeTitle(plan.mode) }),
            ]),
            el("div", { class: "mp-stat-card" }, [
              el("span", { class: "mp-stat-k", text: "Total Distance" }),
              el("strong", { text: `~${plan.totalKm.toLocaleString("en-IN")} km` }),
              el("small", { text: `${plan.legs.length} leg${plan.legs.length === 1 ? "" : "s"}${plan.roundTrip ? " incl. return" : ""}` }),
            ]),
            el("div", { class: "mp-stat-card" }, [
              el("span", { class: "mp-stat-k", text: "Est. Travel Time" }),
              el("strong", { text: plan.totalDurationLabel }),
              el("small", { text: `From ${plan.origin.name}` }),
            ]),
            el("div", { class: "mp-stat-card" }, [
              el("span", { class: "mp-stat-k", text: "Suggested Days" }),
              el("strong", { text: `~${plan.estTotalDays} Days` }),
              el("small", { text: "Includes darshan stay" }),
            ]),
            el("div", { class: "mp-stat-card is-budget" }, [
              el("span", { class: "mp-stat-k", text: "Tentative Budget" }),
              el("strong", { text: plan.tripBudget.summaryValue }),
              el("small", { text: `${plan.tripBudget.summarySub} • verify live` }),
            ]),
          ]),

          el("div", { class: "mp-route-panel" }, [
            el("h4", { text: `${modeTitle(plan.mode)} — Step-by-Step Route & Schedules` }),
            plan.usingPreviewDate && (plan.mode === "rail" || plan.mode === "air")
              ? el("p", {
                  class: "mp-preview-note",
                  text: `No Start Date selected — links & tentative airfare windows use a preview date starting ${plan.previewDateShort}. Pick your Start Date above to adjust every leg automatically.`,
                })
              : null,
            plan.mode === "rail" || plan.mode === "air"
              ? el("p", {
                  class: "mp-honest-note",
                  text: plan.mode === "rail"
                    ? "Note: Direct IRCTC/ixigo live API scraping is unavailable in a static browser app. Below are commonly operated real trains & tentative distance-based fare estimates — tap ixigo, ConfirmTkt, or IRCTC for live seat availability and exact prices on your chosen date."
                    : "Note: Live airline GDS pricing cannot be scraped directly from a static browser site. Below are tentative Economy fare ranges adjusted for your booking lead window & season — tap ixigo, Skyscanner, or Google Flights for live prices on your chosen date.",
                })
              : null,
            el("div", { class: "mp-legs-list" }, plan.legs.map((l) =>
              el("div", { class: `mp-leg-card is-${l.legType}` }, [
                el("div", { class: "mp-leg-top" }, [
                  el("span", { class: "mp-leg-idx", text: `Leg ${l.index}` }),
                  el("span", {
                    class: "mp-mode-chip",
                    text: l.legType === "air" ? "Flight" : l.legType === "rail" ? "Train" : l.legType === "local" ? "Local Transfer" : "Highway",
                  }),
                  el("span", {
                    class: `mp-leg-date${l.isPreviewDate ? " is-preview" : ""}`,
                    text: l.isPreviewDate ? `Preview: ${l.depDateShort}` : `Dep: ${l.depDateShort}`,
                  }),
                  el("span", { class: "mp-leg-metric", text: `~${l.distKm.toLocaleString("en-IN")} km • ${l.durationLabel}` }),
                ]),
                el("div", { class: "mp-leg-endpoints" }, [
                  el("div", {}, [
                    el("small", { text: l.legType === "air" ? "From Airport" : l.legType === "rail" ? "From Station" : "From" }),
                    el("strong", { text: l.fromLabel }),
                  ]),
                  el("span", { class: "mp-leg-arrow", text: "→" }),
                  el("div", {}, [
                    el("small", { text: l.legType === "air" ? "To Airport" : l.legType === "rail" ? "To Station" : "To" }),
                    el("strong", { text: l.toLabel }),
                  ]),
                ]),
                l.transferNote ? el("p", { class: "mp-leg-note", text: l.transferNote }) : null,
                l.routeDetail ? el("p", { class: "mp-leg-detail", text: l.routeDetail }) : null,
                l.legType === "rail"
                  ? el("div", { class: "mp-trains-box" }, [
                      el("strong", { text: l.popularTrains && l.popularTrains.length ? "Commonly Operated Trains: " : "Train Options: " }),
                      l.popularTrains && l.popularTrains.length
                        ? el("span", { text: `${l.popularTrains.join(" • ")} — verify live running days & seats for ${l.depDateShort}.` })
                        : el("span", { text: `Check direct & connecting trains between ${l.fromCode || l.fromLabel} and ${l.toCode || l.toLabel} for ${l.depDateShort}.` }),
                    ])
                  : null,
                l.fareEst
                  ? el("div", { class: "mp-fare-strip" }, [
                      el("span", { class: "mp-fare-tag", text: "Tentative Est." }),
                      ...(l.fareEst.kind === "rail"
                        ? [
                            el("span", { text: `SL ${formatInr(l.fareEst.sl)}` }),
                            el("span", { text: `3A ${formatInr(l.fareEst.ac3)}` }),
                            el("span", { text: `2A ${formatInr(l.fareEst.ac2)}` }),
                            l.fareEst.cc ? el("span", { text: `CC ${formatInr(l.fareEst.cc)}` }) : null,
                          ]
                        : l.fareEst.kind === "air"
                        ? [
                            el("span", { text: `Economy ${formatInr(l.fareEst.low)} – ${formatInr(l.fareEst.high)} / person` }),
                            el("span", { class: "mp-fare-window", text: l.fareEst.leadLabel }),
                          ]
                        : [
                            el("span", { text: `Fuel Est. ${formatInr(l.fareEst.sedan)} (Sedan) – ${formatInr(l.fareEst.suv)} (SUV)` }),
                          ]),
                    ])
                  : null,
                el("div", { class: "mp-leg-links" }, [
                  el("a", { class: "mp-primary-leg-link", href: l.actionUrl, target: "_blank", rel: "noopener noreferrer", text: l.linkLabel }),
                  l.altLinks && l.altLinks.length
                    ? el("div", { class: "mp-alt-links" }, l.altLinks.map((a) =>
                        el("a", { href: a.url, target: "_blank", rel: "noopener noreferrer", text: a.label })
                      ))
                    : null,
                ]),
              ])
            )),
          ]),

          el("div", { class: "mp-dossier-panel" }, [
            el("div", { class: "mp-dossier-head" }, [
              el("h4", { text: "Auto-Attached Bhakta Nivas, Timings & Pilgrim Guide" }),
              el("button", {
                type: "button",
                class: "btn btn-primary",
                text: "Download Complete PDF",
                onclick: () => downloadTourPdf(plan),
              }),
            ]),
            el("div", { class: "mp-dossier-list" }, plan.dossiers.map((d) =>
              el("article", { class: "mp-dossier-card" }, [
                el("div", { class: "mp-d-head" }, [
                  el("div", {}, [
                    el("div", { class: "mp-d-badges" }, [
                      el("span", { class: "mp-trad-badge", text: d.shrine._traditionLabel }),
                      el("span", { class: "mp-date-badge", text: d.dateRange }),
                      el("span", { class: "mp-stay-badge", text: `Stay: ${d.recommendedStayDays}` }),
                    ]),
                    el("h5", { text: `${d.order}. ${d.shrine.name} — ${d.shrine.city}, ${d.shrine.state}` }),
                  ]),
                  el("button", {
                    type: "button",
                    class: "mp-mini-btn",
                    text: "Full Guide →",
                    onclick: () => { if (bridge() && bridge().openShrine) bridge().openShrine(d.shrine.id); },
                  }),
                ]),
                el("div", { class: "mp-d-grid" }, [
                  el("div", { class: "mp-d-box" }, [
                    el("h6", { text: "Visit Timings & Aarti" }),
                    el("p", {}, [el("strong", { text: "Darshan: " }), d.darshanTimings]),
                    el("p", {}, [el("strong", { text: "Aarti: " }), d.aartiSchedule]),
                    el("p", {}, [el("strong", { text: "Best Season: " }), d.bestSeason]),
                    el("p", {}, [el("strong", { text: "Dress Code: " }), d.dressCode]),
                  ]),
                  el("div", { class: "mp-d-box" }, [
                    el("h6", { text: "Bhakta Nivas & Trust Stay" }),
                    el("p", { text: d.bhaktaSummary }),
                    d.bhaktaProperties.length
                      ? el("ul", {}, d.bhaktaProperties.map((p) => el("li", { text: p })))
                      : null,
                    d.bhaktaTariff ? el("p", {}, [el("strong", { text: "Approx Tariff: " }), d.bhaktaTariff]) : null,
                    d.bhaktaCheckIn ? el("p", { class: "mp-muted", text: d.bhaktaCheckIn }) : null,
                    d.bhaktaUrl
                      ? el("a", { class: "mp-ext-link", href: d.bhaktaUrl, target: "_blank", rel: "noopener noreferrer", text: `${d.bhaktaLabel} ↗` })
                      : null,
                  ]),
                  el("div", { class: "mp-d-box" }, [
                    el("h6", { text: "Abhishek, Seva & Rituals" }),
                    d.ritualLabel ? el("p", {}, [el("strong", { text: "Mode: " }), d.ritualLabel]) : null,
                    d.rituals.length ? el("ul", {}, d.rituals.map((r) => el("li", { text: r }))) : null,
                    d.ritualNotice ? el("p", { class: "mp-muted", text: d.ritualNotice }) : null,
                    d.ritualUrl
                      ? el("a", { class: "mp-ext-link", href: d.ritualUrl, target: "_blank", rel: "noopener noreferrer", text: "Official Booking Portal ↗" })
                      : null,
                  ]),
                  el("div", { class: "mp-d-box" }, [
                    el("h6", { text: "Connectivity & Nearby" }),
                    el("p", {}, [el("strong", { text: "Airport: " }), d.nearestAirport]),
                    el("p", {}, [el("strong", { text: "Railway: " }), d.nearestRailway]),
                    d.nearbyPlaces.length ? el("p", {}, [el("strong", { text: "Nearby: " }), d.nearbyPlaces.join(" • ")]) : null,
                    d.pilgrimTips.length ? el("ul", {}, d.pilgrimTips.map((tp) => el("li", { text: tp }))) : null,
                  ]),
                ]),
                d.personalNote
                  ? el("div", { class: "mp-d-note" }, [el("strong", { text: "My Personal Note: " }), d.personalNote])
                  : null,
              ])
            )),
          ]),
        ]);

    // Saved tours shelf
    const savedShelf = el("div", { class: "mp-saved-shelf" }, [
      el("h4", { text: scope === "all" ? `Saved Tours in Your Profile (${scopedSavedTours.length})` : `Saved ${trMeta.label} & All-Tab Tours (${scopedSavedTours.length})` }),
      scopedSavedTours.length
        ? el("div", { class: "mp-saved-list" }, scopedSavedTours.map((t) => renderTourCardForSaved(t, catalog, scope, hostEl)))
        : el("p", { class: "mp-empty", text: "Save any tour above and it will automatically sync to your profile for future editing and PDF download." }),
    ]);

    hostEl.replaceChildren(
      el("div", { class: "mp-shell" }, [
        header,
        controlsGrid,
        presetRow,
        builderGrid,
        itinerarySection,
        savedShelf,
      ])
    );
  }

  function refreshAllHosts() {
    const map = [
      ["mahadev", "mpHostMahadev"],
      ["vishnu", "mpHostVishnu"],
      ["shakti", "mpHostShakti"],
      ["ganapati", "mpHostGanapati"],
      ["all", "mpHostAccount"],
    ];
    for (const [scope, id] of map) {
      const node = document.getElementById(id);
      if (node) renderScopeHost(scope, node);
    }
  }

  window.ADHYATMA_YATRA_PLANNER = {
    renderScope: (scope, hostIdOrEl) => {
      const node = typeof hostIdOrEl === "string" ? document.getElementById(hostIdOrEl) : hostIdOrEl;
      if (node) renderScopeHost(scope, node);
    },
    refreshAll: refreshAllHosts,
    // Expose pure computation helpers for automated verification / reuse
    _computePlan: (draft) => computeTourPlan(draft, getCatalog()),
    _getOriginHubs: () => ORIGIN_HUBS,
  };
})();
