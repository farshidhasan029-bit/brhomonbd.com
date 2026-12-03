// BhromonBD Bilingual Internationalization Engine (English & Bangla)
// Provides localized strings and dual-display helpers across the entire platform

export const translations = {
  // Brand & Global Header
  brand_title: { en: "BhromonBD", bn: "ভ্রমণবিডি" },
  brand_badge: { en: "Travel", bn: "ভ্রমণ" },
  brand_tagline: { 
    en: "Verified Bangladesh Tourism & Community Network", 
    bn: "যাচাইকৃত বাংলাদেশ পর্যটন ও কমিউনিটি নেটওয়ার্ক" 
  },
  currency_label: { en: "৳ BDT", bn: "৳ টাকা" },
  lang_en: { en: "EN", bn: "ইংরেজি" },
  lang_bn: { en: "বাংলা", bn: "বাংলা" },
  lang_both: { en: "Both", bn: "উভয়" },
  sign_in_required: { en: "Sign In Required", bn: "সাইন ইন প্রয়োজন" },
  quick_sos: { en: "SOS 999", bn: "জরুরি ৯৯৯" },
  logout: { en: "Sign Out", bn: "লগআউট" },

  // Role Navigation Switchers
  role_traveler: { en: "Traveler", bn: "ভ্রমণকারী" },
  role_traveler_short: { en: "User", bn: "ইউজার" },
  role_guide: { en: "Tour Guide", bn: "ট্যুর গাইড" },
  role_guide_short: { en: "Guide", bn: "গাইড" },
  role_admin: { en: "Admin", bn: "অ্যাডমিন" },
  role_admin_short: { en: "Admin", bn: "অ্যাডমিন" },

  // Live Top Advisory Banner
  advisory_live_badge: { en: "Live Advisory", bn: "লাইভ সতর্কবার্তা" },
  advisory_dismiss: { en: "Dismiss", bn: "বন্ধ করুন" },

  // Hero Section
  hero_badge: { 
    en: "Live Travel Advisory & Weather Active", 
    bn: "লাইভ ট্রাভেল অ্যাডভাইজরি ও আবহাওয়া পর্যবেক্ষণ সক্রিয়" 
  },
  hero_title: { 
    en: "Explore Beautiful Bangladesh Responsibly", 
    bn: "দায়িত্বশীলতার সাথে সুন্দর বাংলাদেশ অন্বেষণ করুন" 
  },
  hero_desc: { 
    en: "Find verified spots, step-by-step Chander Gari & Boat routes, book certified eco-resorts & houseboats, and travel safely with trusted local guides.", 
    bn: "যাচাইকৃত পর্যটন স্থান, চাঁদের গাড়ি ও নৌকার রুট, সার্টিফাইড রিসোর্ট ও হাউজবোট বুকিং এবং বিশ্বস্ত গাইডের সাথে নিরাপদ ভ্রমণ করুন।" 
  },
  stat_districts: { en: "Districts Covered", bn: "জেলা কভার্ড" },
  stat_guides: { en: "Verified Guides", bn: "যাচাইকৃত গাইড" },
  stat_sos: { en: "Tourist Police SOS", bn: "ট্যুরিস্ট পুলিশ এসওএস" },

  // Traveler Dashboard Tabs
  tab_destinations: { en: "Explore Destinations", bn: "গন্তব্য অন্বেষণ" },
  tab_routes: { en: "Multi-Modal Route Planner", bn: "রুট প্ল্যানার" },
  tab_pool: { en: "Ride & Boat Pool", bn: "চাঁদের গাড়ি ও বোট পুল" },
  tab_toolkit: { en: "Traveler Toolkit", bn: "ভ্রমণকারী টুলকিট" },
  tab_stays: { en: "Stays & Houseboats", bn: "রিসোর্ট ও হাউজবোট" },
  tab_guides: { en: "Hire Verified Guides", bn: "যাচাইকৃত ট্যুর গাইড" },
  tab_news: { en: "Live Spot News", bn: "লাইভ পর্যটন সংবাদ" },
  tab_community: { en: "Community Road Q&A", bn: "কমিউনিটি প্রশ্ন ও উত্তর" },
  tab_emergency: { en: "SOS & Tourist Police", bn: "জরুরি সহায়তা ও পুলিশ" },
  tab_my_trips: { en: "My Trips", bn: "আমার বুকিং ও ট্রিপ" },

  // Mobile Bottom Navigation
  nav_explore: { en: "Explore", bn: "গন্তব্য" },
  nav_routes: { en: "Routes", bn: "রুট" },
  nav_pool: { en: "Pool", bn: "শেয়ারিং" },
  nav_toolkit: { en: "Toolkit", bn: "টুলকিট" },
  nav_trips: { en: "Trips", bn: "ট্রিপস" },

  // Division Filter Pills
  div_all: { en: "All", bn: "সকল" },
  div_chattogram: { en: "Chattogram", bn: "চট্টগ্রাম" },
  div_sylhet: { en: "Sylhet", bn: "সিলেট" },
  div_khulna: { en: "Khulna", bn: "খুলনা" },
  div_barishal: { en: "Barishal", bn: "বরিশাল" },
  div_dhaka: { en: "Dhaka", bn: "ঢাকা" },
  div_rajshahi: { en: "Rajshahi", bn: "রাজশাহী" },
  div_mymensingh: { en: "Mymensingh", bn: "ময়মনসিংহ" },
  div_rangpur: { en: "Rangpur", bn: "রংপুর" },

  // Destination Search & Listing Controls
  search_placeholder: { 
    en: "Search spot, e.g. Sajek, Cox's Bazar, Kuakata...", 
    bn: "গন্তব্য খুঁজুন, যেমন সাজেক, কক্সবাজার, কুয়াকাটা..." 
  },
  showing: { en: "Showing", bn: "প্রদর্শিত হচ্ছে" },
  of: { en: "of", bn: "এর মধ্যে" },
  destinations_unit: { en: "destinations", bn: "টি গন্তব্য" },
  division_suffix: { en: "Division", bn: "বিভাগ" },
  show_all: { en: "Show All", bn: "সবগুলো দেখুন" },
  no_destinations: { 
    en: "No destinations match your search criteria.", 
    bn: "আপনার অনুসন্ধানের সাথে মিল রেখে কোনো পর্যটন স্থান পাওয়া যায়নি।" 
  },

  // Destination Card
  security_escorted: { en: "Security Escorted", bn: "নিরাপত্তা এসকোর্ট প্রাপ্ত" },
  entry_protocol_title: { en: "Entry & Checkpoint Protocol", bn: "প্রবেশ ও চেকপোস্ট নিয়মাবলী" },
  best_season: { en: "Best Season", bn: "ভ্রমণের সেরা সময়" },
  permit_domestic: { en: "Domestic Permit", bn: "অনুমতিপত্র" },
  permit_required: { en: "Required at Camp", bn: "ক্যাম্পে প্রয়োজন" },
  permit_not_required: { en: "No Special Permit", bn: "বিশেষ অনুমতির প্রয়োজন নেই" },
  view_details: { en: "View Details & Guide", bn: "বিস্তারিত ও গাইডলাইন" },
  plan_route: { en: "Plan Route", bn: "রুট দেখুন" },
  favorite_add: { en: "Save", bn: "সংরক্ষণ" },

  // Ride & Boat Pool Section
  pool_badge: { en: "Community Split Fare", bn: "সিট শেয়ারিং ও টিম ফাইন্ডার" },
  pool_title: { en: "Chander Gari & Houseboat Ride Pooling", bn: "চাঁদের গাড়ি ও হাউজবোট শেয়ারিং" },
  pool_desc: { 
    en: "Share empty seats with verified travelers, split fuel & convoy expenses, and travel safely.", 
    bn: "সহযাত্রীদের সাথে খালি সিট শেয়ার করুন, জ্বালানি ও এসকোর্ট খরচ ভাগাভাগি করুন এবং নিরাপদে ভ্রমণ করুন।" 
  },
  pool_post_btn: { en: "Post a Ride / Boat Share", bn: "নতুন রাইড / বোট শেয়ার পোস্ট করুন" },
  pool_army_safe: { en: "Army Convoy Safe • Verified Numbers", bn: "সেনাবাহিনী কনভয় বান্ধব • যাচাইকৃত ফোন" },
  pool_seats_left: { en: "seats left", bn: "সিট বাকি" },
  pool_join_btn: { en: "Request Seat", bn: "সিটের জন্য অনুরোধ" },

  // Traveler Toolkit Section
  toolkit_title: { en: "Traveler Toolkit & Practical Readiness", bn: "ভ্রমণকারী ব্যবহারিক টুলকিট ও প্রস্তুতি" },
  toolkit_subtitle: { 
    en: "Essential checklists, fair fare charts, checkpoint guidelines, and cultural etiquette for smooth journeys.", 
    bn: "চেকলিস্ট, ন্যায্য ভাড়ার তালিকা, চেকপোস্ট নিয়মাবলী এবং স্থানীয় সংস্কৃতির সচেতনতা নির্দেশিকা।" 
  },
  toolkit_tab_checkpoints: { en: "Checkpoint Guides", bn: "চেকপোস্ট গাইড" },
  toolkit_tab_fares: { en: "Fair Fare Charts", bn: "ন্যায্য ভাড়ার তালিকা" },
  toolkit_tab_packing: { en: "Smart Packing", bn: "স্মার্ট প্যাকিং" },
  toolkit_tab_cuisines: { en: "Local Cuisines", bn: "স্থানীয় খাবার ও প্রি-অর্ডার" },
  toolkit_tab_etiquette: { en: "Cultural Etiquette", bn: "সাংস্কৃতিক সচেতনতা" },

  // Stays & Houseboats Section
  stays_title: { en: "Verified Eco-Resorts, Cottages & Houseboats", bn: "যাচাইকৃত রিসোর্ট, কটেজ ও হাউজবোট" },
  stays_subtitle: { 
    en: "Hand-picked, eco-conscious stays with verified power supply, hot water, and indigenous hosting.", 
    bn: "যাচাইকৃত বিদ্যুৎ ও উষ্ণ পানির সুব্যবস্থাসহ পরিবেশবান্ধব কটেজ এবং হাউজবোট বুকিং।" 
  },
  stays_per_night: { en: "/night", bn: "/রাত" },
  stays_book_btn: { en: "Reserve Stay", bn: "বুকিং করুন" },

  // Verified Guides Section
  guides_title: { en: "NID-Verified Indigenous & Forest Guides", bn: "এনআইডি যাচাইকৃত স্থানীয় ও পাহাড়ি গাইড" },
  guides_subtitle: { 
    en: "Authorized guides trained in mountain safety, first aid, local dialect translation, and forest routes.", 
    bn: "পাহাড়ি নিরাপত্তা, প্রাথমিক চিকিৎসা ও স্থানীয় ভাষায় পারদর্শী অনুমোদিত ট্যুর গাইড।" 
  },
  guides_daily_rate: { en: "/day", bn: "/দিন" },
  guides_hire_btn: { en: "Hire Guide", bn: "গাইড বুক করুন" },

  // Live News Section
  news_title: { en: "Live Tourist Spot Updates & Road Bulletins", bn: "লাইভ পর্যটন সংবাদ ও আবহাওয়া বুলেটিন" },
  news_subtitle: { 
    en: "Verified on-the-ground news from Tourist Police desks, district administrations, and local boat associations.", 
    bn: "ট্যুরিস্ট পুলিশ, জেলা প্রশাসন এবং স্থানীয় ট্রলার সমিতি থেকে সরাসরি যাচাইকৃত তাজা খবর।" 
  },
  news_read_more: { en: "Read Full Bulletin", bn: "সম্পূর্ণ বুলেটিন পড়ুন" },

  // Community Road Q&A Section
  community_title: { en: "Community Road & Trail Q&A", bn: "কমিউনিটি প্রশ্ন ও উত্তর মঞ্চ" },
  community_subtitle: { 
    en: "Ask active travelers, jeep drivers, and local guides for real-time trail status and recommendations.", 
    bn: "সরাসরি মাঠপর্যায়ের ভ্রমণকারী এবং চালকদের কাছ থেকে রাস্তার সর্বশেষ পরিস্থিতি জেনে নিন।" 
  },
  community_ask_btn: { en: "Ask a Question", bn: "নতুন প্রশ্ন করুন" },

  // SOS & Emergency Section
  sos_page_title: { en: "Emergency Desks & Safety Protocol", bn: "জরুরি সেবা কেন্দ্র ও নিরাপত্তা তথ্য" },
  sos_page_subtitle: { 
    en: "One-tap direct access to Bangladesh Tourist Police, Army field camps, Fire Service, and Naval control.", 
    bn: "বাংলাদেশ ট্যুরিস্ট পুলিশ, সেনাবাহিনীর ক্যাম্প, ফায়ার সার্ভিস ও নৌ-পুলিশের তাৎক্ষণিক হেল্পলাইন।" 
  },

  // My Trips Section
  trips_title: { en: "My Bookings & Travel Vault", bn: "আমার বুকিং ও ভ্রমণ তালিকা" },
  trips_subtitle: { 
    en: "Your confirmed eco-resort stays, hired guides, and shared vehicle reservations with offline receipts.", 
    bn: "আপনার কনফার্ম হওয়া রিসোর্ট, বুক করা গাইড এবং শেয়ার্ড বাহনের অফলাইন ভাউচার।" 
  },
  trips_empty: { en: "No bookings yet. Start exploring!", bn: "কোনো বুকিং পাওয়া যায়নি। নতুন ভ্রমণ শুরু করুন!" },

  // Emergency Modal
  modal_sos_title: { en: "Emergency One-Tap Dial", bn: "জরুরি ওয়ান-ট্যাপ ডায়াল" },
  modal_sos_subtitle: { 
    en: "Immediate Police, Medical & Tourist assistance", 
    bn: "তাৎক্ষণিক পুলিশ, চিকিৎসা ও পর্যটন জরুরি সেবা" 
  },
  modal_sos_999: { 
    en: "National Emergency Service (Police, Fire, Ambulance)", 
    bn: "জাতীয় জরুরি সেবা ৯৯৯ (পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স)" 
  },
  modal_sos_police: { 
    en: "Bangladesh Tourist Police Control Room", 
    bn: "বাংলাদেশ ট্যুরিস্ট পুলিশ কেন্দ্রীয় নিয়ন্ত্রণ কক্ষ" 
  },
  modal_sos_remote_tip: { 
    en: "Remote Checkpoint Alert: If mobile network is low, report to the nearest Bangladesh Army camp or Union Parishad BGB post.", 
    bn: "প্রত্যন্ত এলাকার নির্দেশনা: মোবাইল নেটওয়ার্ক দুর্বল হলে নিকটস্থ বাংলাদেশ সেনাবাহিনী ক্যাম্প বা বিজিবি পোস্টে যোগাযোগ করুন।" 
  },

  // Modals General
  close: { en: "Close", bn: "বন্ধ করুন" },
  cancel: { en: "Cancel", bn: "বাতিল" },
  confirm: { en: "Confirm", bn: "নিশ্চিত করুন" },
  submit: { en: "Submit", bn: "জমা দিন" },
  back: { en: "Back", bn: "ফিরে যান" },

  // Tour Guide Portal
  guide_portal_title: { en: "Tour Guide Professional Console", bn: "ট্যুর গাইড প্রফেশনাল কনসোল" },
  guide_status_verified: { en: "NID Verified Guide", bn: "এনআইডি যাচাইকৃত সার্টিফাইড গাইড" },
  guide_available_toggle: { en: "Available for Booking", bn: "নতুন বুকিংয়ের জন্য প্রস্তুত" },
  guide_req_heading: { en: "Incoming Tour Inquiries", bn: "নতুন ভ্রমণ অনুরোধ" },
  guide_confirmed_heading: { en: "Confirmed Upcoming Expeditions", bn: "নিশ্চিতকৃত আসন্ন ভ্রমণ" },
  guide_accept_btn: { en: "Accept Tour", bn: "বুকিং গ্রহণ করুন" },
  guide_decline_btn: { en: "Decline", bn: "প্রত্যাখ্যান" },
  guide_total_tours: { en: "Tours Completed", bn: "সম্পন্ন ট্রিপ" },
  guide_rating: { en: "Rating", bn: "গড় রেটিং" },
  guide_earnings: { en: "This Month Earnings", bn: "চলতি মাসের আয়" },

  // Admin Portal
  admin_portal_title: { en: "National Tourism Ops & Safety Administration", bn: "জাতীয় পর্যটন প্রশাসন ও নিয়ন্ত্রণ কেন্দ্র" },
  admin_status_live: { en: "All 64 District Desks Online", bn: "সকল ৬৪ জেলা ডেস্ক সক্রিয়" },
  admin_kyc_queue: { en: "Pending Guide NID Verifications", bn: "গাইড এনআইডি যাচাই পেন্ডিং" },
  admin_broadcast_title: { en: "Broadcast Live Travel Advisory", bn: "লাইভ ট্রাভেল অ্যাডভাইজরি প্রচার করুন" },
  admin_btn_approve: { en: "Approve & License", bn: "অনুমোদন ও লাইসেন্স" },
  admin_btn_reject: { en: "Reject", bn: "বাতিল" },
  admin_active_travelers: { en: "Active Travelers On Ground", bn: "মাঠপর্যায়ে সক্রিয় ভ্রমণকারী" },
  admin_registered_guides: { en: "Licensed Local Guides", bn: "নিবন্ধিত স্থানীয় গাইড" },
  admin_resolved_incidents: { en: "SOS Incidents Handled", bn: "সমাধানকৃত জরুরি ঘটনা" },

  // Authentication Forms
  auth_welcome_traveler: { en: "Welcome Back, Traveler", bn: "ভ্রমণকারী পোর্টালে স্বাগতম" },
  auth_create_traveler: { en: "Create Traveler Account", bn: "ভ্রমণকারী অ্যাকাউন্ট তৈরি করুন" },
  auth_signin_tab: { en: "Sign In", bn: "সাইন ইন" },
  auth_register_tab: { en: "Register", bn: "রেজিস্টার" },
  auth_demo_btn: { en: "One-Click Demo Login", bn: "এক ক্লিকে ডেমো লগইন" },
  auth_google_btn: { en: "Sign In with Google", bn: "গুগল একাউন্ট দিয়ে লগইন" },
  auth_fullname_label: { en: "Full Name", bn: "পূর্ণ নাম" },
  auth_phone_label: { en: "Mobile Number (bKash/Nagad)", bn: "মোবাইল নম্বর (বিকাশ/নগদ)" },
  auth_email_label: { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  auth_password_label: { en: "Password", bn: "পাসওয়ার্ড" },
  auth_guide_title: { en: "Tour Guide Partner Portal", bn: "ট্যুর গাইড পার্টনার পোর্টাল" },
  auth_admin_title: { en: "Tourism Authority & Ops Portal", bn: "পর্যটন নিয়ন্ত্রণ ও প্রশাসন পোর্টাল" },

  // App Footer
  footer_about: { 
    en: "The national digital travel ecosystem for Bangladesh. Live military convoy monitors, licensed Chander Gari & Houseboat ride pooling, Tourist Police emergency desks, and NID-verified indigenous tour guides.", 
    bn: "বাংলাদেশের জাতীয় ডিজিটাল ভ্রমণ ইকোসিস্টেম। লাইভ সেনাবাহিনী কনভয় মনিটর, চাঁদের গাড়ি ও হাউজবোট শেয়ারিং, ট্যুরিস্ট পুলিশ জরুরি সেবা এবং এনআইডি যাচাইকৃত পাহাড়ি গাইড।" 
  },
  footer_gov_reg: { 
    en: "Civil Aviation & Tourism Authority Reg: BPC/2026/8941", 
    bn: "বেসামরিক বিমান পরিবহন ও পর্যটন মন্ত্রণালয় নিবন্ধন: বিপিসি/২০২৬/৮৯৪১" 
  },
  footer_hotlines_title: { en: "Emergency Hotlines", bn: "জরুরি হটলাইন নম্বর" },
  footer_police_label: { en: "Tourist Police", bn: "ট্যুরিস্ট পুলিশ" },
  footer_national_sos: { en: "National Emergency", bn: "জাতীয় জরুরি সেবা" },
  footer_army_camp: { en: "Dighinala Army Camp", bn: "দীঘিনালা আর্মি ক্যাম্প" },
  footer_haor_ghat: { en: "Sunamganj Haor Ghat", bn: "সুনামগঞ্জ হাওর ঘাট" },
  footer_payments_title: { en: "Secured MFS & Cards", bn: "নিরাপদ পেমেন্ট গেটওয়ে" },
  footer_payments_desc: { 
    en: "All bookings held in secure token escrows until trip completion.", 
    bn: "ভ্রমণ সম্পন্ন না হওয়া পর্যন্ত সকল পেমেন্ট নিরাপদ এসক্রোতে সংরক্ষিত থাকে।" 
  },
  footer_copyright: { 
    en: "© 2026 BhromonBD Platform • Built for Responsible Tourism in Bangladesh", 
    bn: "© ২০২৬ ভ্রমণবিডি প্ল্যাটফর্ম • বাংলাদেশে দায়িত্বশীল পর্যটনের জন্য নিবেদিত" 
  },
  footer_leave_no_trace: { en: "Leave No Trace", bn: "পরিবেশ পরিচ্ছন্ন রাখুন" },
  footer_respect_traditions: { en: "Respect Indigenous Traditions", bn: "স্থানীয় সংস্কৃতিকে সম্মান করুন" },
  footer_fair_fares: { en: "Fair Union Fares", bn: "ন্যায্য নির্ধারিত ভাড়া" }
};

// Main Translation Lookup Function
// lang can be: "both" (default), "bn", or "en"
export function t(key, lang = "both", fallback = "") {
  const item = translations[key];
  if (!item) {
    return fallback || key;
  }

  if (lang === "bn") {
    return item.bn || item.en || fallback;
  }
  if (lang === "en") {
    return item.en || item.bn || fallback;
  }

  // Dual "both" mode:
  // If explicitly identical or custom both defined:
  if (item.both) return item.both;
  if (item.en === item.bn) return item.en;
  
  return `${item.en} / ${item.bn}`;
}

// Helper for HTML multi-line / stacked dual labels (useful in buttons & card badges)
export function tStacked(key, lang = "both") {
  const item = translations[key];
  if (!item) return key;

  if (lang === "bn") return item.bn;
  if (lang === "en") return item.en;

  return `<span class="block">${item.en}</span><span class="block text-[0.8em] font-medium opacity-85 leading-tight">${item.bn}</span>`;
}

// Helper for Destination / News Entity Names
export function tEntity(nameEn, nameBn, lang = "both") {
  if (!nameBn) return nameEn;
  if (lang === "bn") return nameBn;
  if (lang === "en") return nameEn;
  return `${nameEn} (${nameBn})`;
}

// Helper for Division Filter Names
const divisionTranslations = {
  "All": { en: "All", bn: "সকল" },
  "Chattogram": { en: "Chattogram", bn: "চট্টগ্রাম" },
  "Sylhet": { en: "Sylhet", bn: "সিলেট" },
  "Khulna": { en: "Khulna", bn: "খুলনা" },
  "Barishal": { en: "Barishal", bn: "বরিশাল" },
  "Dhaka": { en: "Dhaka", bn: "ঢাকা" },
  "Rajshahi": { en: "Rajshahi", bn: "রাজশাহী" },
  "Mymensingh": { en: "Mymensingh", bn: "ময়মনসিংহ" },
  "Rangpur": { en: "Rangpur", bn: "রংপুর" }
};

export function tDivision(div, lang = "both") {
  const item = divisionTranslations[div];
  if (!item) return div;
  if (lang === "bn") return item.bn;
  if (lang === "en") return item.en;
  return `${item.en} / ${item.bn}`;
}

// Convert numbers to Bengali digits when in Bangla mode
export function tNumber(num, lang = "both") {
  if (lang !== "bn") return num;
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/[0-9]/g, d => bengaliDigits[Number(d)]);
}
