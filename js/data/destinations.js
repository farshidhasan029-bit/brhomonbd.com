export const destinationsData = [
  {
    id: "sajek-valley",
    name: "Sajek Valley",
    bengaliName: "সাজেক ভ্যালি",
    division: "Chattogram",
    district: "Rangamati (Access via Khagrachhari)",
    category: "Hills & Clouds",
    bestSeason: "Monsoon & Autumn (July - November)",
    seasonTag: "Cloud Season Favorite",
    rating: 4.8,
    reviewsCount: 1420,
    crowdLevel: "High on Weekends",
    entryRules: "Mandatory Military Escort (Dighinala to Sajek). Morning convoy at 10:30 AM, Afternoon convoy at 03:00 PM. No vehicles allowed outside convoy.",
    permitRequired: false,
    foreignPermitRequired: true,
    thumbnail: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80",
    description: "Known as the 'Roof of Rangamati', Sajek Valley sits at 1,800 feet above sea level surrounded by rolling clouds, indigenous Lushai and Tripura settlements, and wooden eco-cottages along the ridge.",
    liveWeather: {
      temp: "23°C",
      condition: "Misty Clouds",
      rainChance: "25%",
      icon: "fa-cloud-sun"
    },
    estimatedBudget: "৳ 4,800 – ৳ 7,200 / person (2N/3D)",
    budgetBreakdown: {
      busFare: "৳ 1,600 (Dhaka ⇄ Khagrachhari Two-Way)",
      localTransport: "৳ 850 (Chander Gari Shared Seat)",
      stay: "৳ 2,500 (2 Nights Eco-Cottage Share)",
      food: "৳ 1,400 (Bamboo Chicken & Local Meals)"
    },
    nearestBusCounter: "Sayedabad, Arambagh & Kalyanpur (Dhaka) ➔ Khagrachhari Shapla Chottor",
    popularOperators: ["Saintmartin Paribahan (Hyundai AC)", "Ena Transport (Volvo)", "Shanti Paribahan", "Shyamoli NR"],
    highlights: [
      "Helipad sunrise and sunset vantage points",
      "Konglak Para (highest point of Sajek, Tripura indigenous village)",
      "Traditional bamboo chicken & local mountain cuisine",
      "Night star-gazing with zero light pollution"
    ],
    reviews: [
      {
        travelerName: "Tanvir Hasan",
        tag: "CUET '22 • Visited Oct 2026",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        tip: "Bring adequate cash! There are ZERO ATMs in Sajek ridge. Robi and Teletalk have the best hill signal on Ruilui Para."
      },
      {
        travelerName: "Nafisa Tabassum",
        tag: "Family Trip from Dhaka",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        rating: 4.8,
        tip: "The 10:30 AM army convoy from Dighinala gives you ample daytime to check-in and catch the sunset at Konglak."
      }
    ],
    weatherAlert: "Roads from Khagrachhari may have slick curves during heavy rainfall. Maintain convoy speed.",
    coordinates: { lat: 23.3821, lng: 92.2939 }
  },
  {
    id: "tanguar-haor",
    name: "Tanguar Haor & Tahirpur",
    bengaliName: "টাঙ্গুয়ার হাওর",
    division: "Sylhet",
    district: "Sunamganj",
    category: "Wetlands & Houseboats",
    bestSeason: "Monsoon (June - September) for Houseboats; Winter (Nov - Feb) for Migratory Birds",
    seasonTag: "Monsoon Water Wonderland",
    rating: 4.9,
    reviewsCount: 980,
    crowdLevel: "Moderate",
    entryRules: "Registration at Tahirpur Tourist Police Ghat before boarding trawlers or houseboats. Polythene and plastic dumping strictly banned by Forest Dept.",
    permitRequired: false,
    foreignPermitRequired: false,
    thumbnail: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    description: "A Ramsar World Heritage wetland covering over 100 square kilometers, famous for emerald waters, submerged Hijal and Koroch forests, and night stays on traditional wooden houseboats.",
    liveWeather: {
      temp: "26°C",
      condition: "Pleasant Wetland Breeze",
      rainChance: "10%",
      icon: "fa-cloud-sun-rain"
    },
    estimatedBudget: "৳ 6,500 – ৳ 9,500 / person (2N/3D Houseboat)",
    budgetBreakdown: {
      busFare: "৳ 1,400 (Dhaka ⇄ Sunamganj Bus)",
      localTransport: "৳ 350 (Sunamganj to Tahirpur CNG Share)",
      stay: "৳ 4,500 (Houseboat Cabin Share with All Meals)",
      food: "৳ 0 (Included with Licensed Houseboat package)"
    },
    nearestBusCounter: "Sayedabad, Mohakhali & Fakirapool (Dhaka) ➔ Sunamganj Surma Bridge",
    popularOperators: ["Ena Transport", "Hanif Enterprise", "Shyamoli Paribahan", "Al-Mobarok"],
    highlights: [
      "Sleeping under open skies on a traditional luxury wooden houseboat",
      "Watchtower panoramic view of the vast wetland",
      "Freshwater spring of Shimul Bagan (red silk cotton forest)",
      "Niladri Lake (Shahid Siraj Lake - turquoise limestone quarry)"
    ],
    reviews: [
      {
        travelerName: "Zubair Rahman",
        tag: "Solo Traveler from Sylhet",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        tip: "Book houseboats with registered Tourist Police permits. The live duck curry and fresh haor fish dinner while anchored in open water was unforgettable."
      }
    ],
    weatherAlert: "Flash flood advisory common in June-July. Check water levels before entering open haor basin.",
    coordinates: { lat: 25.1232, lng: 91.0722 }
  },
  {
    id: "keokradong",
    name: "Keokradong & Boga Lake",
    bengaliName: "কেওক্রাডং ও বগা লেক",
    division: "Chattogram",
    district: "Bandarban",
    category: "Trekking & Adventure",
    bestSeason: "Winter (November - February)",
    seasonTag: "Trekker's Paradise",
    rating: 4.7,
    reviewsCount: 650,
    crowdLevel: "Low to Moderate",
    entryRules: "Mandatory local registered Bawm/Marma guide from Ruma Bazar. Strict NID/Passport registration at Ruma Army Camp and Boga Lake Checkpost.",
    permitRequired: true,
    foreignPermitRequired: true,
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "One of the most revered trekking routes in Bangladesh, starting from the mysterious volcanic Boga Lake up to Keokradong Peak (3,235 ft), staying at indigenous Bawm bamboo cottages.",
    liveWeather: {
      temp: "19°C",
      condition: "Cool Mountain Air",
      rainChance: "5%",
      icon: "fa-mountain-sun"
    },
    estimatedBudget: "৳ 4,200 – ৳ 6,500 / person (3N/4D Trek)",
    budgetBreakdown: {
      busFare: "৳ 1,800 (Dhaka ⇄ Bandarban Bus)",
      localTransport: "৳ 900 (Bandarban ➔ Ruma ➔ Boga Lake Jeep Share)",
      stay: "৳ 1,200 (2 Nights Indigenous Homestay)",
      food: "৳ 1,100 (Tribal Kitchen Meals & Bawm Coffee)"
    },
    nearestBusCounter: "Sayedabad, Arambagh & Fakirapool ➔ Bandarban Sadar Bus Stand",
    popularOperators: ["Saintmartin Paribahan", "Hanif AC", "S. Alam Service", "Shyamoli NR"],
    highlights: [
      "Mystical Boga Lake freshwater basin at 1,200 ft elevation",
      "Passing through indigenous Darjeeling Para (cleanest village)",
      "360-degree hill tract ridge view from Keokradong summit shelter",
      "Bawm tribal hospitality and homegrown organic coffee"
    ],
    reviews: [
      {
        travelerName: "Sabbir Al-Mamun",
        tag: "BUET Adventure Club",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 4.9,
        tip: "Carry 5-6 photocopies of your NID card. You have to submit them at Ruma Thana, Army camp, and Boga Lake checkpost."
      }
    ],
    weatherAlert: "Trekking prohibited during flash monsoon storms. Check Ruma administration notices.",
    coordinates: { lat: 21.9500, lng: 92.5167 }
  },
  {
    id: "sundarbans",
    name: "Sundarbans Mangrove Forest",
    bengaliName: "সুন্দরবন",
    division: "Khulna",
    district: "Bagerhat / Khulna / Satkhira",
    category: "Wildlife & Mangroves",
    bestSeason: "Winter (November - March)",
    seasonTag: "Wildlife & Expedition",
    rating: 4.9,
    reviewsCount: 1120,
    crowdLevel: "Low (Vessel restricted)",
    entryRules: "Forest Department entry permit required. Mandatory armed forest guards on all tourist motor vessels entering wildlife sanctuaries.",
    permitRequired: true,
    foreignPermitRequired: true,
    thumbnail: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
    description: "The world's largest contiguous tidal mangrove forest and UNESCO World Heritage Site, home to the elusive Royal Bengal Tiger, spotted deer, estuarine crocodiles, and river dolphins.",
    liveWeather: {
      temp: "25°C",
      condition: "Gentle Coastal Wind",
      rainChance: "0%",
      icon: "fa-wind"
    },
    estimatedBudget: "৳ 11,500 – ৳ 16,000 / person (3D/2N Cruise)",
    budgetBreakdown: {
      busFare: "৳ 1,400 (Dhaka ⇄ Mongla / Khulna)",
      localTransport: "৳ 200 (Mongla Ghat Transfer)",
      stay: "৳ 10,000 (Full 3-Day Forest Ship Cruise with Forest Revenue & Armed Guard)",
      food: "৳ 0 (Included in Vessel Package)"
    },
    nearestBusCounter: "Gabtoli, Sayedabad & Kalyanpur ➔ Mongla Tourist Ghat / Khulna Royal Chottor",
    popularOperators: ["Shohag Paribahan (Scania)", "Green Line Water/Bus", "Tungipara Express", "Eagle Paribahan"],
    highlights: [
      "Kotka wildlife sanctuary watchtower and tiger tracks walk",
      "Silent country boat rowing inside Harbaria eco-tourism canals",
      "Karamjal crocodile breeding center and dolphin sanctuary",
      "Hiron Point estuarine wilderness"
    ],
    reviews: [
      {
        travelerName: "Dr. Farhana Ahmed",
        tag: "Wildlife Photographer from Dhaka",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        tip: "Early morning silent rowing inside Harbaria channel was magical. We spotted spotted deer herds and river kingfishers up close."
      }
    ],
    weatherAlert: "Tidal river navigation strictly follows high-tide schedules. Forest permits must be processed 48 hours in advance.",
    coordinates: { lat: 21.9497, lng: 89.1833 }
  },
  {
    id: "sreemangal",
    name: "Sreemangal & Lawachara",
    bengaliName: "শ্রীমঙ্গল ও লাউয়াছড়া",
    division: "Sylhet",
    district: "Moulvibazar",
    category: "Tea Estates & Rainforest",
    bestSeason: "Year Round (Best in Monsoon & Winter)",
    seasonTag: "Green Tea Capital",
    rating: 4.8,
    reviewsCount: 1890,
    crowdLevel: "Moderate",
    entryRules: "No special permits needed for domestic travelers. Entry fee applies at Lawachara National Park and Baikka Beel bird sanctuary.",
    permitRequired: false,
    foreignPermitRequired: false,
    thumbnail: "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80",
    description: "The tea capital of Bangladesh, featuring endless emerald undulating tea hills, dense Lawachara tropical rainforest with endangered Hoolock Gibbons, and the famous Seven-Layer Tea.",
    liveWeather: {
      temp: "24°C",
      condition: "Tropical Rainforest Sun",
      rainChance: "15%",
      icon: "fa-sun"
    },
    estimatedBudget: "৳ 3,500 – ৳ 5,500 / person (2N/3D)",
    budgetBreakdown: {
      busFare: "৳ 900 (Dhaka ⇄ Sreemangal Train / Bus)",
      localTransport: "৳ 600 (Eco-TomTom / Bicycle Hire)",
      stay: "৳ 2,400 (2 Nights Eco-Resort Mud Cottage)",
      food: "৳ 900 (Shatkora Beef Curry & 7-Layer Tea)"
    },
    nearestBusCounter: "Kamalapur Railway Station (Parabat / Kalni Express) & Sayedabad Bus Counters",
    popularOperators: ["Bangladesh Railway Intercity", "Hanif Enterprise", "Ena Transport", "Shyamoli NR"],
    highlights: [
      "Cycling along Finlay and Zareen tea estate trails",
      "Wildlife tracking in Lawachara National Park",
      "Baikka Beel migratory wetland bird sanctuary",
      "Manipuri tribal handloom village in Madhabpur"
    ],
    reviews: [
      {
        travelerName: "Ayman & Sarah",
        tag: "Couple Travelers from Chittagong",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 4.9,
        tip: "Rent a bicycle from Radhanagar and cycle through the internal tea garden roads early morning. Extremely peaceful!"
      }
    ],
    weatherAlert: "Frequent showers during monsoon make tea gardens exceptionally vibrant, but leeches are common on forest trails.",
    coordinates: { lat: 24.3065, lng: 91.7296 }
  },
  {
    id: "saint-martins",
    name: "Saint Martin's Coral Island",
    bengaliName: "সেন্ট মার্টিন দ্বীপ",
    division: "Chattogram",
    district: "Cox's Bazar",
    category: "Coral Island & Beaches",
    bestSeason: "Winter (November - February)",
    seasonTag: "Tropical Island Escape",
    rating: 4.7,
    reviewsCount: 2450,
    crowdLevel: "Regulated / Restricted",
    entryRules: "Govt. travel pass / QR code required via Department of Environment. Night stays are strictly regulated per seasonal environmental guidelines.",
    permitRequired: true,
    foreignPermitRequired: true,
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "Bangladesh's only coral island, boasting crystal clear blue waters, coconut groves, fresh grilled red snappers, and the serene Chera Dwip accessible by foot during low tide.",
    liveWeather: {
      temp: "27°C",
      condition: "Sunny Coastal Warmth",
      rainChance: "0%",
      icon: "fa-sun"
    },
    estimatedBudget: "৳ 6,000 – ৳ 9,000 / person (2N/3D)",
    budgetBreakdown: {
      busFare: "৳ 2,200 (Dhaka ⇄ Teknaf / Cox's Bazar)",
      localTransport: "৳ 1,400 (Bay Cruiser Ship Return Ticket)",
      stay: "৳ 3,000 (2 Nights Beach Cottage Share)",
      food: "৳ 1,200 (Grilled Koral Fish & Green Coconuts)"
    },
    nearestBusCounter: "Sayedabad, Arambagh, Fakirapool ➔ Teknaf Damdamia Ghat / Cox's Bazar Kolatoli",
    popularOperators: ["Saintmartin Paribahan (Hyundai)", "Green Line Scania", "Desh Travels", "Shohag"],
    highlights: [
      "Stargazing by the sound of waves along West Beach",
      "Chera Dwip coral reef exploration at low tide",
      "Fresh coconut water and sea-fish barbecue at beach shacks",
      "Scuba diving and snorkeling near living corals"
    ],
    reviews: [
      {
        travelerName: "Mehedi Hasan",
        tag: "Dhaka University Tour Group",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
        rating: 4.8,
        tip: "Walk down to Chera Dwip early in the morning when the sea is calm. Please do not litter plastic bottles on the coral beds!"
      }
    ],
    weatherAlert: "Ship operations from Teknaf/Cox's Bazar are suspended during rough Bay of Bengal conditions (Signals 3 & 4).",
    coordinates: { lat: 20.6274, lng: 92.3225 }
  }
,
  {
    "id": "coxs-bazar",
    "name": "Cox's Bazar & Marine Drive",
    "bengaliName": "কক্সবাজার ও মেরিন ড্রাইভ",
    "division": "Chattogram",
    "district": "Cox's Bazar",
    "category": "Beach & Ocean",
    "bestSeason": "Winter & Autumn (October - March)",
    "seasonTag": "World's Longest Beach",
    "rating": 4.8,
    "reviewsCount": 3850,
    "crowdLevel": "High on Weekends & Holidays",
    "entryRules": "No special permits required. Tourist Police beach patrol active 24/7 along Laboni, Sugandha, and Kolatoli. Surfing permitted with registered life vests.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "description": "The world's longest unbroken natural sandy sea beach stretching 120 km along the Bay of Bengal, famous for scenic 80 km Marine Drive open-air jeep rides, Inani coral stones, Himchhari hills, and fresh seafood.",
    "liveWeather": {
      "temp": "28°C",
      "condition": "Sunny Coastal Breeze",
      "rainChance": "5%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 5,500 – ৳ 9,000 / person (2N/3D)",
    "budgetBreakdown": {
      "busFare": "৳ 2,000 (Dhaka ⇄ Cox's Bazar AC)",
      "localTransport": "৳ 1,200 (Marine Drive Chander Gari)",
      "stay": "৳ 3,000 (2 Nights Beachfront Hotel Share)",
      "food": "৳ 1,800 (Rupchanda, Koral & Local Fish Platters)"
    },
    "nearestBusCounter": "Sayedabad, Arambagh, Fakirapool, Kalyanpur ➔ Kolatoli Dolphin Chottor",
    "popularOperators": [
      "Green Line (Scania Double Decker)",
      "Desh Travels (Hyundai)",
      "Saintmartin Paribahan",
      "Hanif AC",
      "Ena Volvo"
    ],
    "highlights": [
      "Marine Drive open-top jeep ride hugging the ocean and green hills",
      "Inani Beach and Himchhari freshwater fountain",
      "Fresh sea fish barbecue at Sugandha Beach night shacks",
      "Moheshkhali speed-boat excursion & ancient Adinath Temple"
    ],
    "reviews": [
      {
        "travelerName": "Fahim Shahriar",
        "tag": "Traveler from Dhaka",
        "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "Hire an open-roof Chander Gari on Marine Drive right before sunset. The drive from Kolatoli to Inani with ocean spray is unbeatable."
      },
      {
        "travelerName": "Sumaiya Chowdhury",
        "tag": "CU Wanderlust Club",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        "rating": 4.8,
        "tip": "For peaceful beach vibes without crowds, head south past Inani to Darianagar or Shamlapur."
      }
    ],
    "weatherAlert": "Always obey red warning flags on the beach during depression in the Bay of Bengal.",
    "coordinates": {
      "lat": 21.4272,
      "lng": 92.0058
    }
  },
  {
    "id": "kaptai-lake",
    "name": "Kaptai Lake & Shuvolong Falls",
    "bengaliName": "কাপ্তাই লেক ও শুভলং ঝর্ণা",
    "division": "Chattogram",
    "district": "Rangamati",
    "category": "Lakes & Waterways",
    "bestSeason": "Monsoon & Post-Monsoon (July - February)",
    "seasonTag": "South Asia's Largest Lake",
    "rating": 4.8,
    "reviewsCount": 1250,
    "crowdLevel": "Moderate",
    "entryRules": "Tourist Police pass at Rangamati Hanging Bridge. All engine boats and speedboats require life-jackets before leaving Tabalchhari or Reserve Bazar ghat.",
    "permitRequired": false,
    "foreignPermitRequired": true,
    "thumbnail": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    "description": "A breathtaking emerald lake spreading over 11,000 sq km surrounded by Lushai Hills, featuring traditional Chakma tribal villages, floating bamboo restaurants, and scenic cruises to Shuvolong waterfall.",
    "liveWeather": {
      "temp": "25°C",
      "condition": "Breezy Lake Mist",
      "rainChance": "10%",
      "icon": "fa-cloud-sun"
    },
    "estimatedBudget": "৳ 3,800 – ৳ 5,800 / person (2N/3D)",
    "budgetBreakdown": {
      "busFare": "৳ 1,400 (Dhaka ⇄ Rangamati Two-Way)",
      "localTransport": "৳ 1,000 (Full-Day Reserved Engine Boat Share)",
      "stay": "৳ 1,800 (2 Nights Lakeside Eco-Resort)",
      "food": "৳ 1,200 (Chakma Hebang Fish & Bamboo Sticky Rice)"
    },
    "nearestBusCounter": "Sayedabad & Arambagh ➔ Rangamati Reserve Bazar",
    "popularOperators": [
      "Hanif Enterprise",
      "Shyamoli Paribahan",
      "Unique Service",
      "Saintmartin Paribahan"
    ],
    "highlights": [
      "Cruising the serpentine emerald waters of Kaptai Lake to Shuvolong",
      "Iconic Rangamati Hanging Bridge and Rajban Vihara Buddhist Monastery",
      "Tasting traditional Chakma Hebang fish steamed in banana leaves at floating cafes",
      "Local indigenous handloom market at Tabalchhari"
    ],
    "reviews": [
      {
        "travelerName": "Arijit Chakma",
        "tag": "Local Guide & Native of Rangamati",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "Visit Tuk-Tuk Eco Village by boat for lunch. The panoramic view of the lake while dining on bamboo platforms is magical."
      }
    ],
    "weatherAlert": "Lake waters can get choppy during afternoon storms in monsoon. Wear life jackets at all times.",
    "coordinates": {
      "lat": 22.6533,
      "lng": 92.1753
    }
  },
  {
    "id": "ratargul",
    "name": "Ratargul Freshwater Swamp Forest",
    "bengaliName": "রাতারগুল সোয়াম্প ফরেস্ট",
    "division": "Sylhet",
    "district": "Sylhet (Fatehpur)",
    "category": "Wetlands & Forests",
    "bestSeason": "Monsoon (July - October)",
    "seasonTag": "Amazon of Bengal",
    "rating": 4.7,
    "reviewsCount": 1650,
    "crowdLevel": "Moderate to High on Weekends",
    "entryRules": "Forest Department counter entry pass at Motorghat / Chourangi Ghat. Only hand-paddled wooden dinghy boats permitted inside the conservation zone (motor engines banned).",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80",
    "description": "Known as the 'Amazon of Bangladesh', Ratargul is an evergreen freshwater swamp forest where half the trees submerge underwater during monsoon, creating surreal mirror reflections as you glide on wooden dinghies.",
    "liveWeather": {
      "temp": "26°C",
      "condition": "Tropical Swamp Mist",
      "rainChance": "20%",
      "icon": "fa-cloud-rain"
    },
    "estimatedBudget": "৳ 3,200 – ৳ 4,800 / person (Weekend Excursion)",
    "budgetBreakdown": {
      "busFare": "৳ 1,200 (Dhaka ⇄ Sylhet Train / Bus)",
      "localTransport": "৳ 600 (Sylhet to Motorghat CNG & Paddle Boat)",
      "stay": "৳ 1,600 (1 Night Sylhet Hotel)",
      "food": "৳ 800 (Sylheti Beef Shatkora & Panta Ilish)"
    },
    "nearestBusCounter": "Sayedabad, Mohakhali & Fakirapool ➔ Sylhet Kadamtali Terminal",
    "popularOperators": [
      "Green Line",
      "Ena Transport",
      "Hanif Enterprise",
      "Shyamoli NR"
    ],
    "highlights": [
      "Gliding silently through submerged Koroch and Hijal tree canopies",
      "Climbing the Forest Dept. watchtower for a 360-degree canopy panorama",
      "Spotting monitor lizards, kingfishers, and aquatic wildlife",
      "Combining with a visit to nearby Lalakhal turquoise river"
    ],
    "reviews": [
      {
        "travelerName": "Tanima Rahman",
        "tag": "Photography Enthusiast from Sylhet",
        "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        "rating": 4.9,
        "tip": "Take the earliest boat at 7:30 AM before tourist crowds arrive. The morning mist over the mirror-like water is pure poetry."
      }
    ],
    "weatherAlert": "Water levels drop drastically in dry winter months; optimal visiting window is July to October.",
    "coordinates": {
      "lat": 25.0033,
      "lng": 91.9317
    }
  },
  {
    "id": "jaflong",
    "name": "Jaflong & Zero Point",
    "bengaliName": "জাফলং ও জিরো পয়েন্ট",
    "division": "Sylhet",
    "district": "Sylhet (Gowainghat)",
    "category": "Rivers & Mountain Borders",
    "bestSeason": "Winter (Nov - Feb) for crystal water; Monsoon for waterfalls",
    "seasonTag": "Crystal River Border",
    "rating": 4.6,
    "reviewsCount": 2100,
    "crowdLevel": "High on Weekends",
    "entryRules": "Strict BGB (Border Guard Bangladesh) demarcation line at Zero Point bordering Dawki (India). Crossing the international river border is strictly prohibited.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    "description": "Situated at the foot of India's Meghalaya hills where the Dawki River flows into Bangladesh over rolling stones, Jaflong is famous for crystal-clear emerald water, Khasia tribal settlements, and betel-nut groves.",
    "liveWeather": {
      "temp": "24°C",
      "condition": "Mountain Valley Sun",
      "rainChance": "10%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 3,500 – ৳ 5,200 / person (2D/1N)",
    "budgetBreakdown": {
      "busFare": "৳ 1,200 (Dhaka ⇄ Sylhet AC Bus)",
      "localTransport": "৳ 700 (Sylhet to Jaflong Trawler & Local Bus)",
      "stay": "৳ 1,800 (1 Night Local Cottage / Hotel)",
      "food": "৳ 900 (Local River Fish & Rice Platters)"
    },
    "nearestBusCounter": "Sayedabad & Mohakhali ➔ Sylhet Kadamtali / Sobhanighat",
    "popularOperators": [
      "Ena Transport",
      "Hanif Enterprise",
      "Shyamoli NR",
      "Green Line"
    ],
    "highlights": [
      "Crystal clear pebble waters of the Piyain / Dawki River",
      "Visiting the traditional indigenous Sangrampunji Khasia village",
      "Majestic view of the Dawki Suspension Bridge across the border",
      "Mayabi Jharna (hidden natural waterfall across the river bank)"
    ],
    "reviews": [
      {
        "travelerName": "Nadim Mahmud",
        "tag": "RU Explorer Group",
        "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
        "rating": 4.7,
        "tip": "Take a country boat to Mayabi Jharna on the eastern bank. The cool mountain water cascading through boulders is deeply refreshing."
      }
    ],
    "weatherAlert": "Strong currents at Zero Point during active monsoon rain in the upstream Indian hills.",
    "coordinates": {
      "lat": 25.1633,
      "lng": 92.0167
    }
  },
  {
    "id": "kuakata",
    "name": "Kuakata Sea Beach",
    "bengaliName": "কুয়াকাটা সমুদ্র সৈকত",
    "division": "Barishal",
    "district": "Patuakhali",
    "category": "Beach & Ocean",
    "bestSeason": "Winter & Spring (October - March)",
    "seasonTag": "Daughter of the Sea",
    "rating": 4.8,
    "reviewsCount": 1980,
    "crowdLevel": "Moderate",
    "entryRules": "No special permits required. High-tide swimming flag alerts issued by Tourist Police Kuakata Zone. Padma Bridge provides direct uninterrupted 6-hour highway access from Dhaka.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "description": "Known as 'Sagor Kannya' (Daughter of the Sea), Kuakata is a rare panoramic 30 km wide virgin beach where travelers can watch both the sunrise and sunset over the Bay of Bengal from the exact same shoreline.",
    "liveWeather": {
      "temp": "27°C",
      "condition": "Gentle Sea Breeze",
      "rainChance": "0%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 4,200 – ৳ 6,800 / person (2N/3D)",
    "budgetBreakdown": {
      "busFare": "৳ 1,800 (Dhaka ⇄ Kuakata Direct AC via Padma Bridge)",
      "localTransport": "৳ 700 (Motorbike Beach Tour to Red Crab Beach)",
      "stay": "৳ 2,400 (2 Nights Beachfront Hotel Share)",
      "food": "৳ 1,400 (Fresh Grilled Hilsha, Crabs & Coconut)"
    },
    "nearestBusCounter": "Sayedabad & Gabtoli (via Padma Bridge) ➔ Kuakata Chowrasta",
    "popularOperators": [
      "Sakura Paribahan",
      "Hanif Enterprise",
      "Eagle Paribahan",
      "Green Line"
    ],
    "highlights": [
      "Watching uninterrupted sunrise and sunset from the same beach strip",
      "Lal Kakrar Dwip (Red Crab Island) with thousands of scuttling crabs",
      "Ancient 200-year-old Buddhist Rakhine Temple & sacred water well",
      "Gangamati Reserved Mangrove Forest and Fatrar Chor boat trail"
    ],
    "reviews": [
      {
        "travelerName": "Rezaul Karim",
        "tag": "Barishal Native & Frequent Traveler",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "Hire a registered beach motorcycle in the morning to ride all the way to Jhaubon and Red Crab Island. The beach is wonderfully wide and firm."
      }
    ],
    "weatherAlert": "Tide timings shift daily; always verify high-tide timing with hotel reception before heading out on beach bikes.",
    "coordinates": {
      "lat": 21.8167,
      "lng": 90.1167
    }
  },
  {
    "id": "floating-guava-market",
    "name": "Bhimruli Floating Guava Market",
    "bengaliName": "ভিমরুলী ভাসমান পেয়ারা বাজার",
    "division": "Barishal",
    "district": "Jhalakathi / Pirojpur",
    "category": "Riverine Culture & Agriculture",
    "bestSeason": "Monsoon (July - September)",
    "seasonTag": "Venice of Bengal",
    "rating": 4.8,
    "reviewsCount": 880,
    "crowdLevel": "Moderate",
    "entryRules": "Wooden engine trawlers or hand boats must avoid blocking central canal junctions during morning trading hours (08:00 AM - 11:30 AM).",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    "description": "A 200-year-old floating fruit trading hub on winding canal intersections, where hundreds of wooden paddle boats loaded with fresh green guavas and hog-plums create the lively 'Venice of Bangladesh'.",
    "liveWeather": {
      "temp": "28°C",
      "condition": "Canal Monsoon Sun",
      "rainChance": "30%",
      "icon": "fa-cloud-sun-rain"
    },
    "estimatedBudget": "৳ 2,800 – ৳ 4,500 / person (2D/1N)",
    "budgetBreakdown": {
      "busFare": "৳ 1,200 (Dhaka ⇄ Barishal Launch / Bus)",
      "localTransport": "৳ 600 (Barishal to Bhimruli Trawler Share)",
      "stay": "৳ 1,400 (1 Night Riverview Hotel)",
      "food": "৳ 800 (Barishali Shorshe Ilish & Sweet Curd)"
    },
    "nearestBusCounter": "Sadarghat Launch Terminal (Dhaka ➔ Barishal Overnight Launch) & Sayedabad Bus Counters",
    "popularOperators": [
      "Sundarban Launch Service",
      "Surabhi Launch",
      "Sakura Paribahan",
      "Hanif AC"
    ],
    "highlights": [
      "Cruising through the canal intersections surrounded by lush guava orchards",
      "Watching local farmers barter tons of fresh fruit from wooden boats",
      "Sampling freshly harvested crunchy Barishal guavas right from the boat",
      "Visiting the Kuriana floating timber and floating hog-plum (Amra) market"
    ],
    "reviews": [
      {
        "travelerName": "Tasneem Ferdous",
        "tag": "Architecture Student from Dhaka",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        "rating": 4.9,
        "tip": "Travel by overnight launch from Sadarghat to Barishal, arrive at 6 AM, and take an engine boat directly to Bhimruli for the best morning light."
      }
    ],
    "weatherAlert": "Peak guava season ends by late August. Plan your visit between mid-July and mid-August for peak boat traffic.",
    "coordinates": {
      "lat": 22.65,
      "lng": 90.2
    }
  },
  {
    "id": "birishiri",
    "name": "Susang Durgapur & Birishiri",
    "bengaliName": "বিরিশিরি ও সুসং দুর্গাপুর",
    "division": "Mymensingh",
    "district": "Netrokona",
    "category": "Hills & Turquoise Lakes",
    "bestSeason": "Autumn & Winter (October - March)",
    "seasonTag": "White Ceramic Hill Lake",
    "rating": 4.7,
    "reviewsCount": 1140,
    "crowdLevel": "Low to Moderate",
    "entryRules": "Border area checkpoint at Bijoypur zero point (Meghalaya border). Swimming prohibited in the deep ceramic quarry lake for safety.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    "description": "Famous for the striking China Clay white ceramic hills embracing a vibrant turquoise lake, the crystal-clear shallow Shomeshwari River, and the rich indigenous culture of the Garo and Hajong communities.",
    "liveWeather": {
      "temp": "22°C",
      "condition": "Crisp Valley Breeze",
      "rainChance": "5%",
      "icon": "fa-mountain-sun"
    },
    "estimatedBudget": "৳ 3,000 – ৳ 4,600 / person (2D/1N)",
    "budgetBreakdown": {
      "busFare": "৳ 800 (Dhaka ⇄ Birishiri Bus)",
      "localTransport": "৳ 700 (Rickshaw / Motorbike Tour to Ceramic Lake)",
      "stay": "৳ 1,400 (1 Night Tribal Cultural Academy Guest House)",
      "food": "৳ 700 (Traditional Garo Meals & River Fish)"
    },
    "nearestBusCounter": "Mohakhali Bus Terminal (Dhaka) ➔ Susang Durgapur / Netrokona",
    "popularOperators": [
      "Haor Bilash Paribahan",
      "Sarker Paribahan",
      "Ena Transport"
    ],
    "highlights": [
      "Turquoise blue waters of the China Clay ceramic mountain lake",
      "Crossing the crystal shallow waters of the Shomeshwari River on wooden boats",
      "Historical Ranikhong Catholic Church atop a hillock overlooking the river",
      "Garo Tribal Cultural Academy museum and indigenous handicraft shops"
    ],
    "reviews": [
      {
        "travelerName": "Sajid Anam",
        "tag": "Backpacker from Mymensingh",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        "rating": 4.8,
        "tip": "Hire a battery-run easy bike or motorbike from Durgapur bazaar to tour Bijoypur ceramic lake, Ranikhong church, and Zero point together."
      }
    ],
    "weatherAlert": "Roads near the Shomeshwari river sand extraction points can be dusty in dry winter; carry sunglasses and a face mask.",
    "coordinates": {
      "lat": 25.1258,
      "lng": 90.6558
    }
  },
  {
    "id": "paharpur",
    "name": "Somapura Mahavihara (Paharpur)",
    "bengaliName": "পাহাড়পুর সোমপুর মহাবিহার",
    "division": "Rajshahi",
    "district": "Naogaon",
    "category": "UNESCO Heritage & Archaeology",
    "bestSeason": "Winter (November - February)",
    "seasonTag": "Ancient Buddhist Citadel",
    "rating": 4.9,
    "reviewsCount": 890,
    "crowdLevel": "Low",
    "entryRules": "Department of Archaeology ticket required (৳ 30 domestic / ৳ 500 foreign). Drone photography strictly prohibited without written ministry clearance.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    "description": "An 8th-century UNESCO World Heritage monumental Buddhist monastery complex covering 27 acres, celebrated as the second largest ancient Buddhist university in the subcontinent with intricate terracotta plaques.",
    "liveWeather": {
      "temp": "24°C",
      "condition": "Warm Heritage Sun",
      "rainChance": "0%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 2,800 – ৳ 4,200 / person (2D/1N)",
    "budgetBreakdown": {
      "busFare": "৳ 1,200 (Dhaka ⇄ Joypurhat Train / Bus)",
      "localTransport": "৳ 400 (Joypurhat to Paharpur Auto-Rickshaw)",
      "stay": "৳ 1,400 (1 Night Archaeology Rest House / Hotel)",
      "food": "৳ 700 (North Bengal Dahi & Traditional Thali)"
    },
    "nearestBusCounter": "Kamalapur Railway Station (Drutojan / Ekota Express) & Gabtoli Bus Counters",
    "popularOperators": [
      "Bangladesh Railway Intercity",
      "Hanif Enterprise",
      "SR Travels",
      "Shyamoli NR"
    ],
    "highlights": [
      "Central cruciform temple rising 72 feet above the monastic quadrangle",
      "Over 2,000 surviving terracotta plaques depicting medieval Bengal life",
      "On-site archaeological museum housing recovered Pala Empire bronze statues",
      "Serene landscaped gardens and historical monk dormitory cells"
    ],
    "reviews": [
      {
        "travelerName": "Professor Dr. Shamsul Alam",
        "tag": "Heritage Researcher from Rajshahi University",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "Hire one of the registered Department of Archaeology site guides. The stories behind each terracotta plaque are fascinating."
      }
    ],
    "weatherAlert": "Midday heat can be strong even in early winter; carry an umbrella and drinking water across the 27-acre grounds.",
    "coordinates": {
      "lat": 25.0311,
      "lng": 88.9772
    }
  },
  {
    "id": "panam-nagar",
    "name": "Panam Nagar & Sonargaon",
    "bengaliName": "পানাম নগর ও সোনারগাঁও",
    "division": "Dhaka",
    "district": "Narayanganj",
    "category": "Heritage & Architecture",
    "bestSeason": "Autumn & Winter (October - March)",
    "seasonTag": "Lost Ghost City of Bengal",
    "rating": 4.7,
    "reviewsCount": 2200,
    "crowdLevel": "High on Weekends",
    "entryRules": "Entry ticket required at main gate (৳ 20 domestic). Closed on Sundays. No vandalism or climbing on fragile 19th-century balconies.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=800&q=80",
    "description": "The historic 19th-century merchant city of wealthy Hindu cloth traders featuring 52 ornate colonial European-Baroque brick mansions along a 600m street, adjacent to the ancient 13th-century capital of Sonargaon.",
    "liveWeather": {
      "temp": "27°C",
      "condition": "Pleasant Sunshine",
      "rainChance": "5%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 800 – ৳ 1,500 / person (Day Tour from Dhaka)",
    "budgetBreakdown": {
      "busFare": "৳ 200 (Gulistan ⇄ Mograpara AC Bus)",
      "localTransport": "৳ 150 (Auto-Rickshaw from Mograpara to Panam)",
      "stay": "৳ 0 (Day Excursion from Dhaka)",
      "food": "৳ 600 (Sonargaon Sweets & Local Lunch)"
    },
    "nearestBusCounter": "Gulistan Bus Stand (Dhaka) ➔ Mograpara Chottor Bus (Sonargaon Express, Doel)",
    "popularOperators": [
      "Sonargaon Express",
      "Doel Paribahan",
      "Borak AC Bus"
    ],
    "highlights": [
      "Walking down the eerie 600m colonial mansion street of Panam City",
      "Folk Art & Crafts Museum inside the grand palace of Boro Sardar Bari",
      "Ancient Goaldi Mosque (1519 AD) Sultanate terracotta architecture",
      "Boating on the lotus lake inside the Sonargaon foundation complex"
    ],
    "reviews": [
      {
        "travelerName": "Farzana Yasmin",
        "tag": "Day Tripper from Dhaka",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        "rating": 4.8,
        "tip": "Visit on a weekday morning to have the historic avenue all to yourself for vintage architectural photography."
      }
    ],
    "weatherAlert": "Museum complex and Panam Nagar are closed on Wednesdays and half-day on Thursdays; check official hours before leaving Dhaka.",
    "coordinates": {
      "lat": 23.6483,
      "lng": 90.6017
    }
  },
  {
    "id": "sitakunda",
    "name": "Chandranath Hill & Sitakunda",
    "bengaliName": "সীতাকুণ্ড ও চন্দ্রনাথ পাহাড়",
    "division": "Chattogram",
    "district": "Chattogram (Sitakunda)",
    "category": "Trekking & Holy Peaks",
    "bestSeason": "Winter & Monsoon (July - February)",
    "seasonTag": "Highest Coastal Peak Trek",
    "rating": 4.7,
    "reviewsCount": 1750,
    "crowdLevel": "Moderate (High during Shiv Chaturdashi)",
    "entryRules": "Stairway ascent (1,020 ft elevation). Avoid trekking down after sunset without a flashlight. Safe drinking water points available near the midway ashram.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    "description": "An exhilarating mountain trek climbing over 1,020 feet through sacred green slopes, ancient Hindu temples, and mountain springs, culminating in a breathtaking panoramic vista of the Bay of Bengal coastline.",
    "liveWeather": {
      "temp": "25°C",
      "condition": "Coastal Hill Breeze",
      "rainChance": "10%",
      "icon": "fa-mountain-sun"
    },
    "estimatedBudget": "৳ 2,400 – ৳ 3,800 / person (2D/1N from Dhaka)",
    "budgetBreakdown": {
      "busFare": "৳ 1,100 (Dhaka ⇄ Sitakunda Mail Train / Bus)",
      "localTransport": "৳ 300 (Sitakunda Bypass to Hill Base CNG)",
      "stay": "৳ 1,400 (1 Night Local Hotel / Ashram Guest House)",
      "food": "৳ 700 (Sitakunda Sweet Mezoan & Hill Meals)"
    },
    "nearestBusCounter": "Sayedabad, Arambagh & Fakirapool ➔ Sitakunda Bypass Bus Stand",
    "popularOperators": [
      "Hanif Enterprise",
      "Soudia AC",
      "Shyamoli NR",
      "Ena Transport"
    ],
    "highlights": [
      "Conquering the 1,020-step stairway to Chandranath Temple summit",
      "Spectacular view of the Bay of Bengal and surrounding green ridges",
      "Exploring Sitakunda Eco Park and Sahasradhara Waterfall",
      "Visiting the mysterious volcanic burning gas springs (Bhabanipur)"
    ],
    "reviews": [
      {
        "travelerName": "Kazi Shihab",
        "tag": "CU Adventure Enthusiast",
        "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80",
        "rating": 4.9,
        "tip": "Start climbing at 5:00 AM before the sun gets harsh. The sunrise from the temple steps looking over the coastal plain is sensational."
      }
    ],
    "weatherAlert": "Stairway steps can be slippery during heavy rainfall. Wear shoes with firm rubber grip.",
    "coordinates": {
      "lat": 22.6167,
      "lng": 91.6667
    }
  },
  {
    "id": "bagerhat",
    "name": "Sixty Dome Mosque & Bagerhat Heritage",
    "bengaliName": "ষাট গম্বুজ মসজিদ ও বাগেরহাট",
    "division": "Khulna",
    "district": "Bagerhat",
    "category": "UNESCO Heritage & Medieval Sultanate",
    "bestSeason": "Winter (November - February)",
    "seasonTag": "15th-Century Sultanate Marvel",
    "rating": 4.8,
    "reviewsCount": 1320,
    "crowdLevel": "Moderate",
    "entryRules": "Modest dress required for visiting functional Islamic prayer spaces. Archaeological ticket covers museum and monument courtyard.",
    "permitRequired": false,
    "foreignPermitRequired": false,
    "thumbnail": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    "description": "A UNESCO World Heritage medieval Muslim city founded in the 15th century by saint-general Khan Jahan Ali, crowned by the grand Sixty Dome Mosque (with 77 domes and 60 stone pillars) in Tughlaq-Bengal architecture.",
    "liveWeather": {
      "temp": "26°C",
      "condition": "Warm Heritage Breeze",
      "rainChance": "0%",
      "icon": "fa-sun"
    },
    "estimatedBudget": "৳ 3,200 – ৳ 5,000 / person (2D/1N)",
    "budgetBreakdown": {
      "busFare": "৳ 1,400 (Dhaka ⇄ Bagerhat Direct via Padma Bridge)",
      "localTransport": "৳ 400 (Auto-Rickshaw to Sixty Dome & Khan Jahan Tomb)",
      "stay": "৳ 1,600 (1 Night Hotel in Bagerhat / Khulna)",
      "food": "৳ 800 (Khulna Chuijhal Beef & Coconut Fish)"
    },
    "nearestBusCounter": "Sayedabad & Gabtoli (via Padma Bridge) ➔ Bagerhat Bus Terminal",
    "popularOperators": [
      "Tungipara Express",
      "Eagle Paribahan",
      "Sakura Paribahan",
      "Shohag"
    ],
    "highlights": [
      "The architectural grandeur of Sixty Dome Mosque with 77 domes and 60 pillars",
      "Mazar of Hazrat Khan Jahan Ali and the sacred freshwater marsh crocodile dighi",
      "Nine Dome Mosque and Singar Mosque brick masonry",
      "Tasting authentic Chuijhal mutton curry in nearby Khulna / Bagerhat bazaars"
    ],
    "reviews": [
      {
        "travelerName": "Shafiqul Islam",
        "tag": "Heritage Enthusiast from Dhaka",
        "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "Visit in late afternoon when the warm sunlight streams through the arched terracotta doorways of the Sixty Dome prayer hall."
      }
    ],
    "weatherAlert": "Archaeological site museum closes at 5:00 PM; arrive before 3:30 PM for museum access.",
    "coordinates": {
      "lat": 22.6733,
      "lng": 89.7417
    }
  },
  {
    "id": "thanchi-amiakhum",
    "name": "Thanchi & Amiakhum Falls",
    "bengaliName": "থানচি ও আমিয়াখুম জলপ্রপাত",
    "division": "Chattogram",
    "district": "Bandarban (Deep Hill Tracts)",
    "category": "Remote Expeditions & Waterfalls",
    "bestSeason": "Post-Monsoon & Winter (September - January)",
    "seasonTag": "Deep Jungle Waterfall Expedition",
    "rating": 4.9,
    "reviewsCount": 520,
    "crowdLevel": "Very Low (Rugged adventure)",
    "entryRules": "Mandatory registered local guide from Thanchi Guide Samity. Mandatory BGB and Thanchi Police Station clearance with 6 copies of NID. Foreigners require prior Ministry of Home Affairs clearance.",
    "permitRequired": true,
    "foreignPermitRequired": true,
    "thumbnail": "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    "description": "Regarded by adventurers as the wildest and most pristine waterfall in Bangladesh, hidden deep within the forested hills of Thanchi, requiring scenic boat journeys up the rocky Sangu River and strenuous mountain trekking.",
    "liveWeather": {
      "temp": "20°C",
      "condition": "Deep Canyon Mist",
      "rainChance": "15%",
      "icon": "fa-cloud-sun"
    },
    "estimatedBudget": "৳ 6,500 – ৳ 9,800 / person (4D/3N Expedition)",
    "budgetBreakdown": {
      "busFare": "৳ 1,800 (Dhaka ⇄ Bandarban Bus)",
      "localTransport": "৳ 2,500 (Chander Gari to Thanchi & Sangu River Engine Boat)",
      "stay": "৳ 1,500 (3 Nights Indigenous Remakri Homestay)",
      "food": "৳ 1,200 (Village Meals & High-Energy Trekker Rations)"
    },
    "nearestBusCounter": "Sayedabad & Arambagh ➔ Bandarban Sadar ➔ Thanchi Chander Gari",
    "popularOperators": [
      "Saintmartin Paribahan",
      "Hanif AC",
      "S. Alam Service",
      "Shyamoli NR"
    ],
    "highlights": [
      "Cruising the dramatic boulder-strewn canyon of the Sangu River to Remakri",
      "The thunderous roar of Nafakhum and secluded beauty of Amiakhum cascade",
      "Trekking across Devtakhum natural rock canyon and bamboo raft crossing",
      "Staying with the hospitable Marma and Bawm families at indigenous hamlets"
    ],
    "reviews": [
      {
        "travelerName": "Rashed Chowdhury",
        "tag": "Extensive Hill Tracts Trekker",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        "rating": 5,
        "tip": "This is a serious multi-day trek requiring high fitness. Pack light, carry water purification tablets, and wear trekking sandals with toe protection for walking on river stones."
      }
    ],
    "weatherAlert": "Boat journeys along Sangu River boulder rapids are strictly subject to water levels and BGB clearance.",
    "coordinates": {
      "lat": 21.65,
      "lng": 92.4833
    }
  }
];
