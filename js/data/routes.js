export const routesData = [
  {
    id: "dhaka-to-sajek",
    origin: "Dhaka",
    destination: "Sajek Valley",
    totalDuration: "10 - 12 hours",
    estimatedCost: "৳ 2,200 - ৳ 3,800 per person",
    overview: "Journey via AC/Non-AC Highway bus to Khagrachhari, followed by an open-top 4x4 Chander Gari escorted by Bangladesh Army convoy from Dighinala.",
    legs: [
      {
        step: 1,
        mode: "Highway Bus (AC / Non-AC)",
        provider: "Shanti, Saintmartin Paribahan, Ena, Shyamoli",
        from: "Sayedabad / Arambagh / Gabtoli, Dhaka",
        to: "Khagrachhari Sadar",
        duration: "7 - 8 hours (Overnight recommended)",
        approxCost: "৳ 800 - ৳ 1,400",
        notes: "Departs around 10:00 PM - 11:30 PM. Arrives Khagrachhari early morning (06:00 AM) to catch morning convoy."
      },
      {
        step: 2,
        mode: "Chander Gari (4x4 Jeep) or Mahindra",
        provider: "Khagrachhari Jeep Drivers Association",
        from: "Khagrachhari Bus Stand",
        to: "Dighinala Army Checkpost",
        duration: "45 minutes",
        approxCost: "৳ 200 - ৳ 300 (shared) or ৳ 2,000 (reserve)",
        notes: "Driver will register all passengers' NIDs at the counter."
      },
      {
        step: 3,
        mode: "Chander Gari with Military Escort Convoy",
        provider: "Bangladesh Army Escorted Convoy",
        from: "Dighinala Checkpost / Baghaihat",
        to: "Sajek Valley (Ruilui Para)",
        duration: "2 - 2.5 hours",
        approxCost: "Included in Jeep package (৳ 8,000 - ৳ 10,000 two-way Jeep for 10-12 people)",
        notes: "Crucial: Convoy departs strictly at 10:30 AM and 03:00 PM. Missing the convoy means waiting until the next slot."
      }
    ],
    tips: [
      "Hire a full Chander Gari if traveling in a group of 8–12 persons for cost efficiency.",
      "Always carry photocopy and original National ID card or Passport for army checkpoints.",
      "Bring cash as there are very limited ATMs on top of Sajek Valley."
    ]
  },
  {
    id: "dhaka-to-tanguar-haor",
    origin: "Dhaka",
    destination: "Tanguar Haor",
    totalDuration: "8 - 10 hours",
    estimatedCost: "৳ 2,500 - ৳ 7,500 per person (includes houseboat stay)",
    overview: "Direct highway bus to Sunamganj town, followed by local CNG/bike to Tahirpur ghat, where wooden trawlers and luxury houseboats await.",
    legs: [
      {
        step: 1,
        mode: "Interdistrict Bus",
        provider: "Mamun Paribahan, Shyamoli, Hanif",
        from: "Sayedabad / Fakirapool, Dhaka",
        to: "Sunamganj Bus Terminal",
        duration: "6.5 - 7.5 hours",
        approxCost: "৳ 700 - ৳ 1,100",
        notes: "Take overnight bus (10:30 PM) to arrive at Sunamganj early morning by 06:00 AM."
      },
      {
        step: 2,
        mode: "CNG Auto-Rickshaw / Leguna / Motorbike",
        provider: "Local Transit Union",
        from: "Sunamganj Surma Bridge",
        to: "Tahirpur Ghat",
        duration: "1 - 1.5 hours",
        approxCost: "৳ 150 - ৳ 200 (shared CNG) or ৳ 600 (reserved)",
        notes: "Scenic road crossing small wetlands and village bazaars."
      },
      {
        step: 3,
        mode: "Traditional Wooden Houseboat / Engine Trawler",
        provider: "Registered Tahirpur Boat Owners Association",
        from: "Tahirpur Ghat / Madhyanagar",
        to: "Tanguar Haor, Shimul Bagan & Watchtower",
        duration: "Full day / 2-day cruising",
        approxCost: "৳ 1,500 - ৳ 5,500 per person/day (includes 3 fresh meals)",
        notes: "Registration required at Tahirpur Tourist Police counter. Wear life jackets during heavy monsoon waves."
      }
    ],
    tips: [
      "Book houseboats 2-3 weeks in advance for weekend trips in peak monsoon (July-August).",
      "Bring power banks; solar panels on houseboats may charge slowly on rainy days.",
      "Do not throw plastic, polythene or soap into the protected Ramsar sanctuary."
    ]
  },
  {
    id: "dhaka-to-keokradong",
    origin: "Dhaka",
    destination: "Keokradong Summit",
    totalDuration: "14 - 18 hours",
    estimatedCost: "৳ 3,500 - ৳ 5,500 per person",
    overview: "Overnight bus to Bandarban town, Chander Gari across winding hill roads to Ruma Bazar, mandatory army registration, 4x4 to Boga Lake, and high-altitude trekking.",
    legs: [
      {
        step: 1,
        mode: "AC / Non-AC Highway Bus",
        provider: "Saintmartin Travels, Shyamoli, Hanif, Unique",
        from: "Arambagh / Sayedabad, Dhaka",
        to: "Bandarban Bus Station",
        duration: "7.5 - 9 hours",
        approxCost: "৳ 900 - ৳ 1,600",
        notes: "Overnight journey is standard. Arrive Bandarban town at sunrise."
      },
      {
        step: 2,
        mode: "Hill Chander Gari (4x4) or Local Bus",
        provider: "Bandarban Jeep Malik Samity",
        from: "Ruma Jeep Station, Bandarban",
        to: "Ruma Bazar Checkpost",
        duration: "2 - 2.5 hours",
        approxCost: "৳ 150 (bus) or ৳ 4,000 (reserved Jeep)",
        notes: "Compulsory registration with local guide at Ruma Police Thana and Army Camp."
      },
      {
        step: 3,
        mode: "Off-road 4x4 Mountain Jeep",
        provider: "Local Bawm Chander Gari Operators",
        from: "Ruma Bazar",
        to: "Boga Lake (1,200 ft)",
        duration: "1.5 - 2 hours",
        approxCost: "৳ 300 (shared) or ৳ 3,000 (reserved Jeep)",
        notes: "Steep muddy switchbacks. In extreme monsoon, this leg may need to be trekked."
      },
      {
        step: 4,
        mode: "Guided Mountain Trek",
        provider: "Registered Bawm Indigenous Guide",
        from: "Boga Lake",
        to: "Keokradong Summit (3,235 ft)",
        duration: "3 - 4 hours hike",
        approxCost: "৳ 1,000 - ৳ 1,500 guide fee per day (split among group)",
        notes: "Rest stop at Darjeeling Para. Carry electrolyte oral saline and hiking poles."
      }
    ],
    tips: [
      "Hiring a registered local indigenous guide at Ruma Bazar is legally mandatory.",
      "Bring 5-6 photocopies of your NID card for checkposts at Ruma, Boga Lake, and Keokradong.",
      "Respect indigenous Bawm and Marma customs; do not take photos inside homes without asking."
    ]
  },
  {
    id: "dhaka-to-sundarbans",
    origin: "Dhaka",
    destination: "Sundarbans Wildlife Sanctuary",
    totalDuration: "3 Days / 2 Nights Package",
    estimatedCost: "৳ 12,000 - ৳ 22,000 all-inclusive package",
    overview: "Travel to Khulna or Mongla port by train, paddle launch or highway bus, then embark on an eco-tourism ship with armed forest guards.",
    legs: [
      {
        step: 1,
        mode: "Train (Sundarban Express) or Highway Bus",
        provider: "Bangladesh Railway / Green Line / Shohagh",
        from: "Kamalapur Station or Kalyanpur, Dhaka",
        to: "Khulna Station or Mongla Port",
        duration: "5 - 7 hours (via Padma Bridge)",
        approxCost: "৳ 600 - ৳ 1,500",
        notes: "Post-Padma bridge travel time to Khulna has dropped drastically."
      },
      {
        step: 2,
        mode: "Eco-Cruiser Vessel with Armed Forest Guards",
        provider: "Verified Sundarbans Tour Operators",
        from: "Mongla Port Ghat / Khulna Jailghat",
        to: "Harbaria, Kotka, Kochikhali, Jamtola Beach",
        duration: "3 Days round-trip cruise",
        approxCost: "৳ 12,000 - ৳ 22,000 (covers cabin, all meals, forest revenue, guard escort)",
        notes: "Vessels navigate according to high and low tides."
      }
    ],
    tips: [
      "Never wander off marked wooden boardwalks inside the sanctuary.",
      "Wear earthy, mute-colored clothing (khaki, dark green, brown) to avoid startling wildlife.",
      "Absolute silence must be maintained during canal country boat cruises."
    ]
  }
];
