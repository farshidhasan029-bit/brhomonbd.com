export const cuisinesData = [
  {
    id: "food-sajek-01",
    spotId: "sajek-valley",
    spotName: "Sajek Valley",
    dishName: "Traditional Bamboo Chicken",
    bengaliName: "বাঁশ মুরগি (ব্যাম্বু চিকেন)",
    price: 650,
    servings: "2-3 Persons",
    prepTimeHours: 3.5,
    kitchenSource: "Ruilui Para Tribal Cottage Kitchen",
    thumbnail: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    description: "Free-range local hill chicken marinated with wild hill ginger, garlic, and indigenous mountain herbs, stuffed inside raw green bamboo tubes and slow-roasted over natural woodfire embers.",
    includes: ["Whole Bamboo Roast Chicken", "Steamed Sticky Rice (Jhum Binni)", "Hill Papaya Mash (Bhorta)", "Fresh Mountain Green Salad"],
    orderingTip: "Raw bamboo takes 3+ hours to infuse flavor. Pre-order while departing Dighinala convoy so it is ready upon arrival!"
  },
  {
    id: "food-tanguar-02",
    spotId: "tanguar-haor",
    spotName: "Tanguar Haor & Tahirpur",
    dishName: "Haor Duck Bhuna & Fresh Boal Fish Feast",
    bengaliName: "হাওরের হাঁস ভুনা ও তাজা বোয়াল মাছের ঝোল",
    price: 750,
    servings: "2 Persons",
    prepTimeHours: 2.5,
    kitchenSource: "Tahirpur Ghat & Houseboat Chef",
    thumbnail: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    description: "Locally raised black duck slow-cooked in mustard oil with whole roasted garlic cloves and spicy Sunamganj garam masala, accompanied by freshwater Boal fish caught live from the wetland.",
    includes: ["Spicy Duck Bhuna", "Fresh Haor Fish Curry", "Aromatic Kalijira Rice", "Lentil Daal with Green Mango"],
    orderingTip: "Pre-order with your houseboat captain 2 hours before anchoring for dinner under the starlit wetland sky."
  },
  {
    id: "food-keokradong-03",
    spotId: "keokradong",
    spotName: "Keokradong & Boga Lake",
    dishName: "Indigenous Bawm Mountain Chicken & Organic Coffee",
    bengaliName: "বম আদিবাসী পাহাড়ি মুরগি ও অরগানিক কফি",
    price: 550,
    servings: "2 Persons",
    prepTimeHours: 3,
    kitchenSource: "Siam's Homestay Kitchen, Boga Lake",
    thumbnail: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80",
    description: "Organic hill chicken cooked with tender wild bamboo shoots (বাশ কোরল), indigenous basil leaves, and hill turmeric. Served with hot brewed coffee grown right on Boga Lake's slopes.",
    includes: ["Mountain Chicken with Bamboo Shoots", "Hill Red Rice (Jhum Dhan)", "Green Chili Mash", "Freshly Roasted Bawm Coffee"],
    orderingTip: "Your Ruma guide will telephone the homestay from Ruma Bazar so the pot is boiling by the time your 4x4 climbs up to Boga Lake."
  },
  {
    id: "food-sreemangal-04",
    spotId: "sreemangal",
    spotName: "Sreemangal & Lawachara",
    dishName: "Sylheti Shatkora Beef Curry & 7-Layer Tea",
    bengaliName: "সিলেটি সাতকড়া গরুর মাংস ও সাত রঙের চা",
    price: 600,
    servings: "2 Persons",
    prepTimeHours: 2,
    kitchenSource: "Radhanagar Eco-Kitchen, Sreemangal",
    thumbnail: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    description: "Tender beef chunks simmered with the rare indigenous citrus fruit 'Shatkora' (Citrus macroptera) found only in Sylhet hills, followed by Nilkantha's famous Seven-Layer Rainbow Tea.",
    includes: ["Shatkora Beef Curry", "Polao / Steamed Rice", "Traditional Mixed Bhorta", "Original Nilkantha 7-Layer Tea"],
    orderingTip: "Shatkora's unique citrus bitterness pairs perfectly with rich curries after a long day of cycling in tea estates."
  }
];

export const fairFaresData = [
  {
    id: "fare-01",
    hub: "Khagrachhari & Sajek",
    route: "Khagrachhari Bus Stand ➔ Dighinala Checkpost",
    vehicleType: "Mahindra 3-Wheeler / Shared Leguna",
    sharedFare: "৳ 80 - ৳ 100 per seat",
    reservedFare: "৳ 700 - ৳ 800 reserve",
    duration: "45 mins",
    verifiedBy: "Khagrachhari Jeep & Auto Owners Samity",
    notes: "Rates are fixed. Drivers cannot charge extra luggage fee for standard backpacks."
  },
  {
    id: "fare-02",
    hub: "Khagrachhari & Sajek",
    route: "Dighinala ➔ Sajek Valley (Ruilui Para)",
    vehicleType: "Chander Gari (4WD Open-Top Jeep)",
    sharedFare: "৳ 750 - ৳ 900 per seat (two-way)",
    reservedFare: "৳ 8,500 - ৳ 10,500 (2 days / 1 night full jeep for 10-12 pax)",
    duration: "2.5 hours",
    verifiedBy: "Baghaihat Convoy Transport Union",
    notes: "Fare covers military convoy escort, waiting charge overnight in Sajek, and return ride to Dighinala/Khagrachhari."
  },
  {
    id: "fare-03",
    hub: "Sunamganj & Tanguar Haor",
    route: "Sunamganj Surma Bridge ➔ Tahirpur Boat Ghat",
    vehicleType: "CNG Auto-Rickshaw",
    sharedFare: "৳ 150 - ৳ 180 per seat",
    reservedFare: "৳ 600 - ৳ 700 reserve (up to 4-5 pax)",
    duration: "1 hour 15 mins",
    verifiedBy: "Sunamganj District Auto-Rickshaw Union",
    notes: "Do not pay more than ৳ 700 for reserved CNG even during weekend rush."
  },
  {
    id: "fare-04",
    hub: "Sunamganj & Tanguar Haor",
    route: "Tahirpur Ghat ➔ Niladri Lake (Shahid Siraj Lake)",
    vehicleType: "Motorbike / TomTom (Easy Bike)",
    sharedFare: "৳ 120 (Bike single) | ৳ 30 (TomTom shared)",
    reservedFare: "৳ 250 - ৳ 300 (Bike reserve) | ৳ 200 (TomTom)",
    duration: "30 mins",
    verifiedBy: "Tahirpur Upazila Drivers Union",
    notes: "Scenic border road via Shimul Bagan and Jadukata river bank."
  },
  {
    id: "fare-05",
    hub: "Cox's Bazar",
    route: "Kolatoli Beach ➔ Inani Marine Drive Beach",
    vehicleType: "Electric TomTom / Open Auto",
    sharedFare: "৳ 40 - ৳ 50 per seat",
    reservedFare: "৳ 350 - ৳ 450 reserve",
    duration: "40 mins",
    verifiedBy: "Cox's Bazar Tourist Police Rate Regulation",
    notes: "Show the official rate card if beachside touts quote ৳ 800+."
  },
  {
    id: "fare-06",
    hub: "Bandarban",
    route: "Bandarban Town ➔ Ruma Bazar",
    vehicleType: "Chander Gari / Hill Public Bus",
    sharedFare: "৳ 140 (Bus) | ৳ 300 (Shared Chander Gari)",
    reservedFare: "৳ 3,500 - ৳ 4,200 (Reserved Jeep)",
    duration: "2 hours",
    verifiedBy: "Bandarban Jeep Malik Samity",
    notes: "Compulsory registration with Ruma guide at Ruma jeep counter."
  }
];

export const packingTemplates = {
  "sajek-valley": {
    name: "Sajek Valley Hill Ridge",
    bestMonths: "Monsoon & Autumn (July - November)",
    sections: [
      {
        category: "Mandatory Documents & Money",
        items: [
          { name: "Original NID or Smart Card", mandatory: true, reason: "Checked at Dighinala Army Camp" },
          { name: "Photocopies of NID (2 copies)", mandatory: true, reason: "Submitted to checkpoint clerk" },
          { name: "Adequate Cash in BDT (৳ 5,000+)", mandatory: true, reason: "ZERO ATMs available on top of Sajek ridge" }
        ]
      },
      {
        category: "Electronics & Backup Power",
        items: [
          { name: "High-capacity Power Bank (20,000mAh)", mandatory: true, reason: "Grid power drops during storms; solar backup takes hours" },
          { name: "Teletalk / Robi SIM Card", mandatory: false, reason: "Best mobile reception on Ruilui Para ridge" }
        ]
      },
      {
        category: "Clothing & Weather",
        items: [
          { name: "Light Windbreaker / Raincoat", mandatory: true, reason: "Open-top Chander Gari catches sudden hill rains" },
          { name: "Comfortable trekking shoes / sneakers", mandatory: true, reason: "Konglak Para summit climb is rocky" },
          { name: "Anti-motion sickness medicine (Avomine)", mandatory: false, reason: "Winding 4x4 switchbacks from Khagrachhari" }
        ]
      }
    ]
  },
  "tanguar-haor": {
    name: "Tanguar Haor Wetland & Houseboats",
    bestMonths: "Monsoon (June - September)",
    sections: [
      {
        category: "Water Safety & Electronics Protection",
        items: [
          { name: "Waterproof Dry Bag (10L - 20L)", mandatory: true, reason: "Protects cameras, phones, and wallets from haor waves" },
          { name: "Floating Waterproof Phone Pouch with Lanyard", mandatory: true, reason: "Prevents dropping phone into 30-ft deep haor waters" },
          { name: "Power Bank with Multi-cable", mandatory: true, reason: "Houseboat solar inverters may charge slowly on cloudy days" }
        ]
      },
      {
        category: "Clothing & Personal Care",
        items: [
          { name: "Quick-dry nylon clothing (avoid heavy denim)", mandatory: true, reason: "Dries rapidly in humid water environments" },
          { name: "Non-slip rubber sandals / water shoes", mandatory: true, reason: "Wooden houseboat decks get slippery when wet" },
          { name: "Biodegradable soap / shampoo", mandatory: true, reason: "Ramsar sanctuary rules prohibit chemical detergents" },
          { name: "Oral Saline & Mosquito Repellent (Odomos)", mandatory: true, reason: "Essential for evening anchorage" }
        ]
      }
    ]
  },
  "keokradong": {
    name: "Keokradong & Boga Lake Mountain Trek",
    bestMonths: "Winter (November - February)",
    sections: [
      {
        category: "Permits & Checkpoint Essentials",
        items: [
          { name: "National ID (NID) Photocopies (5-6 copies)", mandatory: true, reason: "Handed over at 4 separate Army/Police camps" },
          { name: "Passport Photos (2 copies)", mandatory: false, reason: "Required if visiting deep border villages" }
        ]
      },
      {
        category: "Trail & Hiking Gear",
        items: [
          { name: "Sturdy Hiking Shoes with Deep Traction", mandatory: true, reason: "Steep mud and clay trails on Darjeeling Para ridge" },
          { name: "Trekking Poles (Walking Stick)", mandatory: true, reason: "Saves knees during Boga Lake steep climb" },
          { name: "Leech Socks & Salt / Tobacco Water Spray", mandatory: true, reason: "Crucial if trekking immediately after rain" },
          { name: "Electrolyte ORS Sachets (6-8 packets)", mandatory: true, reason: "Dehydration is common on prolonged mountain climbs" }
        ]
      }
    ]
  }
};

export const culturalEtiquetteData = {
  pledge: [
    "I will respect local indigenous traditions and ask permission before taking photos of village residents, particularly elders and women.",
    "I will carry all non-biodegradable waste (plastics, poly-bags, water bottles) back to town and practice Leave No Trace.",
    "I will not blast loud bluetooth speakers in serene hill villages, sacred forests, or wildlife sanctuaries.",
    "I will hire certified local and indigenous guides and pay fair union rates to support the local mountain economy."
  ],
  dosAndDonts: [
    { type: "do", rule: "Do greet indigenous village elders with a respectful head nod or traditional greeting (Chakma: 'Juju')." },
    { type: "do", rule: "Do remove shoes before stepping onto wooden verandas or home thresholds in Bawm and Marma villages." },
    { type: "dont", rule: "Don't touch sacred ritual bamboo poles, village boundary altars, or holy rocks near Boga Lake." },
    { type: "dont", rule: "Don't dump soaps, shampoo, or plastic into Tanguar Haor or mountain stream waterfalls." }
  ],
  phrasebook: [
    {
      language: "Chakma (চাকমা)",
      region: "Rangamati & Sajek Valley",
      phrases: [
        { bengali: "নমস্কার / হ্যালো", phrase: "Juju", phonetic: "জু-জু", meaning: "Respectful Hello / Greetings" },
        { bengali: "ধন্যবাদ", phrase: "Dhonyobad / Shukriya", phonetic: "ধন্যবাদ", meaning: "Thank you" },
        { bengali: "কেমন আছেন?", phrase: "Tumi kemon acho?", phonetic: "তুমি কেমন আচো?", meaning: "How are you?" },
        { bengali: "খাবার খুব সুস্বাদু", phrase: "Khana khub mojaw", phonetic: "খানা খুব মজাও", meaning: "The food is very delicious" }
      ]
    },
    {
      language: "Marma (মারমা)",
      region: "Bandarban & Ruma",
      phrases: [
        { bengali: "নমস্কার", phrase: "Waiso / Mingalaba", phonetic: "ওয়াইসো / মিঙ্গালাবা", meaning: "Formal Auspicious Greeting" },
        { bengali: "ধন্যবাদ", phrase: "Kye-zu-tin-ba-de", phonetic: "কে-জু-তিন-বা-দে", meaning: "Thank you very much" },
        { bengali: "পানি খাব", phrase: "Ye thouk-meh", phonetic: "ইয়ে থৌক-মেহ", meaning: "I would like to drink water" }
      ]
    },
    {
      language: "Bawm (বম)",
      region: "Boga Lake & Keokradong Peak",
      phrases: [
        { bengali: "হ্যালো / স্বাগতম", phrase: "Chibai", phonetic: "চি-বাই", meaning: "Peaceful Welcome / Hello" },
        { bengali: "ধন্যবাদ", phrase: "Ka lawm e", phonetic: "কা লম এ", meaning: "Thank you from the heart" },
        { bengali: "পাহাড় খুব সুন্দর", phrase: "Tlang cu a mawi tuk", phonetic: "ত্লাং চু আ মউই তুক", meaning: "The mountain is very beautiful" }
      ]
    }
  ]
};
