import { checkpointsData } from "../data/checkpoints.js";
import { cuisinesData, fairFaresData, packingTemplates, culturalEtiquetteData } from "../data/toolkit.js";
import { formatBDT } from "../utils/formatters.js";
import { t } from "../utils/i18n.js";

export function renderToolkitSection(state) {
  const currentLang = state.lang || "both";
  const currentSubTab = state.toolkitTab || "checkpoints";

  return `
    <div class="space-y-6">
      
      <!-- Toolkit Header Banner -->
      <div class="bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div class="absolute -right-8 -bottom-8 opacity-10 text-9xl text-white pointer-events-none">
          <i class="fa-solid fa-toolbox"></i>
        </div>
        <div class="relative z-10 max-w-3xl space-y-3">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-semibold">
            <i class="fa-solid fa-compass text-teal-300"></i>
            <span>স্মার্ট ট্রাভেলার টুলবক্স • Bangladesh Field Companion</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ${t("toolkit_title", currentLang)}
          </h2>
          <p class="text-sm text-purple-100/90 leading-relaxed">
            ${t("toolkit_subtitle", currentLang)}
          </p>
        </div>
      </div>

      <!-- Internal Sub-Navigation Switcher -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 border-b border-purple-100 scrollbar-none">
        ${renderToolkitTabButton("checkpoints", "fa-id-card-clip", currentLang === "bn" ? "চেকপোস্ট গাইড" : currentLang === "en" ? "Checkpoint Assistant" : "Checkpoints / চেকপোস্ট", currentSubTab)}
        ${renderToolkitTabButton("offline-pass", "fa-qrcode", currentLang === "bn" ? "অফলাইন পাস ও ২জি এসওএস" : currentLang === "en" ? "Offline Pass & 2G SOS" : "Offline Pass / অফলাইন পাস", currentSubTab)}
        ${renderToolkitTabButton("cuisine", "fa-utensils", currentLang === "bn" ? "পাহাড়ি খাবার প্রি-অর্ডার" : currentLang === "en" ? "Mountain Cuisine Pre-Order" : "Cuisine / পাহাড়ি খাবার", currentSubTab)}
        ${renderToolkitTabButton("fair-fares", "fa-scale-balanced", currentLang === "bn" ? "ন্যায্য ভাড়ার তালিকা" : currentLang === "en" ? "Fair Fare Meter" : "Fair Fares / ন্যায্য ভাড়া", currentSubTab)}
        ${renderToolkitTabButton("packing", "fa-list-check", currentLang === "bn" ? "প্যাকিং চেকলিস্ট" : currentLang === "en" ? "Seasonal Packing Checklist" : "Packing / প্যাকিং চেকলিস্ট", currentSubTab)}
        ${renderToolkitTabButton("etiquette", "fa-hand-holding-heart", currentLang === "bn" ? "সাংস্কৃতিক সচেতনতা" : currentLang === "en" ? "Cultural Etiquette" : "Etiquette / আচরণবিধি", currentSubTab)}
      </div>

      <!-- Sub-Tab Content -->
      <div id="toolkit-subtab-container">
        ${renderSubTabContent(currentSubTab, state)}
      </div>

    </div>
  `;
}

function renderToolkitTabButton(tabId, icon, label, current) {
  const isActive = tabId === current;
  return `
    <button 
      data-toolkit-tab="${tabId}"
      class="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
        isActive
          ? "bg-purple-700 text-white shadow-md shadow-purple-700/20"
          : "bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-800 border border-purple-100"
      }">
      <i class="fa-solid ${icon}"></i>
      <span>${label}</span>
    </button>
  `;
}

function renderSubTabContent(tab, state) {
  switch (tab) {
    case "checkpoints":
      return renderCheckpointAssistant(state);
    case "offline-pass":
      return renderOfflinePassSection(state);
    case "cuisine":
      return renderCuisinePreorderSection(state);
    case "fair-fares":
      return renderFairFaresSection(state);
    case "packing":
      return renderPackingChecklistSection(state);
    case "etiquette":
      return renderEtiquetteSection(state);
    default:
      return renderCheckpointAssistant(state);
  }
}

// -------------------------------------------------------------
// 1. CHECKPOINT ASSISTANT
// -------------------------------------------------------------
function renderCheckpointAssistant(state) {
  const spotId = state.selectedCheckpointSpot || "sajek-valley";
  const travelerType = state.checkpointTravelerType || "domestic"; // "domestic" | "foreign"
  const spot = checkpointsData.find(c => c.spotId === spotId) || checkpointsData[0];
  const rules = travelerType === "domestic" ? spot.domesticRules : spot.foreignRules;

  return `
    <div class="space-y-6">
      
      <!-- Selection Bar -->
      <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <!-- Spot Selector Pills -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          ${checkpointsData.map(c => `
            <button 
              data-checkpoint-spot="${c.spotId}"
              class="px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                spotId === c.spotId
                  ? "bg-purple-700 text-white shadow-sm"
                  : "bg-purple-50 text-slate-600 hover:bg-purple-100/70"
              }">
              ${c.spotName}
            </button>
          `).join("")}
        </div>

        <!-- Domestic vs Foreigner Toggle -->
        <div class="flex items-center bg-purple-50 p-1 rounded-2xl border border-purple-100 self-start md:self-auto">
          <button 
            data-checkpoint-traveler-type="domestic"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              travelerType === "domestic" ? "bg-white text-purple-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }">
            <i class="fa-solid fa-flag mr-1 text-purple-700"></i>BD Citizen (NID)
          </button>
          <button 
            data-checkpoint-traveler-type="foreign"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              travelerType === "foreign" ? "bg-white text-purple-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }">
            <i class="fa-solid fa-passport mr-1 text-teal-600"></i>Foreign National
          </button>
        </div>
      </div>

      <!-- Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            ${travelerType === "domestic" ? "NID Photocopies Required" : "Prior Notice Window"}
          </div>
          <div class="text-2xl font-black text-purple-700">
            ${travelerType === "domestic" ? `${rules.photocopiesNeeded} Copies` : rules.noticeRequired}
          </div>
          <div class="text-[11px] text-slate-500">
            ${travelerType === "domestic" ? "Mandatory at army counters" : "Submit to Rangamati/Bandarban DC"}
          </div>
        </div>

        <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Local Guide Requirement</div>
          <div class="text-xl font-black ${rules.guideMandatory ? "text-amber-600" : "text-emerald-600"}">
            ${rules.guideMandatory ? "Mandatory By Law" : "Optional (Self-guided)"}
          </div>
          <div class="text-[11px] text-slate-500">
            ${rules.guideMandatory ? "Hire at official Guide Samity" : "Recommend for first-timers"}
          </div>
        </div>

        <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Gate / Convoy Curfew</div>
          <div class="text-xl font-black text-rose-600">
            ${travelerType === "domestic" ? rules.gateClosingTime : "Pre-Clearance Required"}
          </div>
          <div class="text-[11px] text-slate-500">Strictly enforced security hours</div>
        </div>

        <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm space-y-1">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Permit / Entry Fee</div>
          <div class="text-lg font-black text-slate-800">
            ${travelerType === "domestic" ? rules.permitFee : "Revenue Fee applicable"}
          </div>
          <div class="text-[11px] text-slate-500 truncate">Official union & forest rates</div>
        </div>

      </div>

      <!-- Instructions Alert Box -->
      <div class="bg-purple-50/70 p-5 rounded-3xl border border-purple-100 flex items-start gap-4">
        <div class="w-10 h-10 rounded-2xl bg-purple-700 text-white flex items-center justify-center shrink-0">
          <i class="fa-solid fa-circle-info text-lg"></i>
        </div>
        <div class="space-y-1 text-xs text-slate-700">
          <h4 class="font-bold text-purple-950 text-sm">
            Official Advisory for ${spot.spotName} (${travelerType === "domestic" ? "Domestic" : "Foreign"} Protocol)
          </h4>
          <p class="leading-relaxed">
            ${rules.instructions}
          </p>
          ${
            travelerType === "foreign" && rules.approvalAuthority
              ? `<div class="mt-2 text-purple-900 font-semibold bg-purple-100/60 p-2.5 rounded-xl border border-purple-200/50">
                  <i class="fa-solid fa-stamp mr-1 text-purple-700"></i>Clearing Authority: ${rules.approvalAuthority}
                </div>`
              : ""
          }
        </div>
      </div>

      <!-- Checkpoint Progression Sequence -->
      <div class="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-extrabold text-slate-900">
            <i class="fa-solid fa-shield-halved text-purple-700 mr-2"></i>Official Checkpoint Route & Clearance Points
          </h3>
          <span class="text-xs text-slate-400 font-medium">${spot.checkpostsList.length} Security Gates</span>
        </div>

        <div class="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-purple-200">
          ${spot.checkpostsList.map((cp, idx) => `
            <div class="relative group">
              <!-- Dot Indicator -->
              <div class="absolute -left-[27px] top-1 w-5 h-5 rounded-full bg-purple-700 text-white flex items-center justify-center text-[10px] font-bold ring-4 ring-white">
                ${idx + 1}
              </div>
              <div class="bg-purple-50/40 p-4 rounded-2xl border border-purple-100/70 hover:border-purple-200 transition-all space-y-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-bold text-xs text-slate-900">${cp.name}</h4>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                    <i class="fa-regular fa-clock mr-1"></i>${cp.hours}
                  </span>
                </div>
                <div class="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <i class="fa-solid fa-map-pin text-purple-500"></i>
                  <span>${cp.location}</span>
                </div>
                <div class="text-xs text-purple-900 font-medium pt-1">
                  <strong>Action Required:</strong> ${cp.action}
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 2. OFFLINE TRAIL POCKET PASS & 2G SOS
// -------------------------------------------------------------
function renderOfflinePassSection(state) {
  const traveler = state.auth && state.auth.traveler ? state.auth.traveler : {
    name: "Farhan Karim",
    phone: "+880 1711-234567",
    division: "Dhaka"
  };

  return `
    <div class="space-y-6">
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Offline Pass Card (Printable / Offline Ready) -->
        <div class="bg-white rounded-3xl border-2 border-purple-200 p-6 sm:p-8 shadow-lg space-y-6 relative overflow-hidden" id="printable-offline-pass">
          
          <!-- Watermark Shield -->
          <div class="absolute -right-8 -top-8 opacity-5 text-9xl text-purple-900 pointer-events-none">
            <i class="fa-solid fa-shield-halved"></i>
          </div>

          <!-- Pass Header -->
          <div class="flex items-center justify-between border-b border-purple-100 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-purple-700 text-white flex items-center justify-center text-xl shadow-md">
                <i class="fa-solid fa-mountain-sun"></i>
              </div>
              <div>
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-purple-700">Official Trail Pocket Pass</div>
                <h3 class="text-lg font-black text-slate-900">BhromonBD Off-Grid Card</h3>
                <div class="text-[11px] text-slate-500">Valid for Zero-Connectivity Zones</div>
              </div>
            </div>
            <div class="text-right">
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                <i class="fa-solid fa-circle-check"></i>Verified
              </span>
              <div class="text-[10px] font-mono text-slate-400 mt-1">ID: BBD-${Date.now().toString().slice(-6)}</div>
            </div>
          </div>

          <!-- Traveler Details Grid -->
          <div class="grid grid-cols-2 gap-4 text-xs">
            <div class="p-3 rounded-2xl bg-purple-50/50 border border-purple-100">
              <div class="text-[10px] text-slate-400 font-bold uppercase">Traveler Name</div>
              <div class="font-extrabold text-slate-900 text-sm mt-0.5">${traveler.name}</div>
              <div class="text-[11px] text-slate-500">${traveler.phone}</div>
            </div>

            <div class="p-3 rounded-2xl bg-purple-50/50 border border-purple-100">
              <div class="text-[10px] text-slate-400 font-bold uppercase">Identity & Blood Group</div>
              <div class="font-extrabold text-slate-900 text-sm mt-0.5">NID Verified (•••• 4921)</div>
              <div class="text-[11px] text-rose-600 font-bold">Blood Group: B+ Positive</div>
            </div>

            <div class="p-3 rounded-2xl bg-purple-50/50 border border-purple-100">
              <div class="text-[10px] text-slate-400 font-bold uppercase">Emergency Next of Kin</div>
              <div class="font-bold text-slate-800 mt-0.5">Mrs. S. Karim (Spouse)</div>
              <div class="text-[11px] text-slate-600 font-mono">+880 1819-987123</div>
            </div>

            <div class="p-3 rounded-2xl bg-purple-50/50 border border-purple-100">
              <div class="text-[10px] text-slate-400 font-bold uppercase">Tourist Police Hotlines</div>
              <div class="font-bold text-purple-900 mt-0.5">01320-163599 (HQ)</div>
              <div class="text-[11px] text-slate-600 font-mono">01320-108399 (Bandarban)</div>
            </div>
          </div>

          <!-- QR Simulation Barcode -->
          <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div class="space-y-0.5">
              <div class="text-xs font-bold text-slate-800">Army Checkpost Scan Token</div>
              <div class="text-[10px] text-slate-500">Scan at Dighinala / Ruma checkposts for quick registry</div>
            </div>
            <div class="w-12 h-12 bg-purple-900 rounded-lg flex items-center justify-center text-white text-2xl">
              <i class="fa-solid fa-qrcode"></i>
            </div>
          </div>

          <!-- Pass Action Buttons -->
          <div class="flex items-center gap-3 pt-2">
            <button 
              id="print-offline-pass-btn"
              class="flex-1 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-all shadow-md flex items-center justify-center gap-2">
              <i class="fa-solid fa-print"></i>
              <span>Print / Save PDF</span>
            </button>
            <button 
              id="cache-offline-pass-btn"
              class="px-4 py-2.5 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 transition-all border border-purple-200 flex items-center gap-1.5">
              <i class="fa-solid fa-download"></i>
              <span>Save Offline</span>
            </button>
          </div>

        </div>

        <!-- 2G SMS Distress Emergency Generator -->
        <div class="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 shadow-sm space-y-5">
          
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold">
              <i class="fa-solid fa-tower-cell"></i>No 4G/Internet Required
            </div>
            <h3 class="text-lg font-black text-slate-900">
              2G SMS Distress Emergency Text
            </h3>
            <p class="text-xs text-slate-500 leading-relaxed">
              When trekking Keokradong, Amiakhum, or Tanguar Haor, mobile data often cuts off completely, but 2G SMS works through simple tower handshakes. Use this generator to draft a pre-formatted SOS text to send via native phone SMS.
            </p>
          </div>

          <!-- Distress Form -->
          <div class="space-y-3 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Select Current Location / Trail</label>
              <select id="sos-location-select" class="w-full p-2.5 rounded-xl bg-purple-50 border border-purple-100 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600">
                <option value="Sajek Valley (Konglak / Ruilui ridge)">Sajek Valley (Konglak / Ruilui ridge)</option>
                <option value="Boga Lake to Keokradong Trail">Boga Lake to Keokradong Trail (Bandarban)</option>
                <option value="Thanchi to Remakri / Nafakhum River">Thanchi to Remakri / Nafakhum River</option>
                <option value="Tanguar Haor (Watchtower / Golabari)">Tanguar Haor (Watchtower / Golabari)</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Nature of Emergency</label>
              <select id="sos-nature-select" class="w-full p-2.5 rounded-xl bg-purple-50 border border-purple-100 text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600">
                <option value="Medical Emergency / Altitude Sickness / Injury">Medical Emergency / Altitude Sickness / Injury</option>
                <option value="Lost on Trail / Separated from Guide">Lost on Trail / Separated from Guide</option>
                <option value="Vehicle Breakdown / Stranded in Mountain">Vehicle Breakdown / Stranded in Mountain</option>
                <option value="Flash Flood / River Crossing Blocked">Flash Flood / River Crossing Blocked</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Pre-Formatted SMS Preview</label>
              <div id="sos-sms-preview" class="p-3.5 rounded-xl bg-slate-900 text-purple-200 font-mono text-[11px] leading-relaxed break-words">
                [BHROMON-SOS] Farhan Karim (+8801711234567) NEEDS IMMEDIATE RESCUE at Sajek Valley (Konglak / Ruilui ridge). Issue: Medical Emergency / Altitude Sickness. Battery Low. Please alert Tourist Police 01320163599 & Army Camp.
              </div>
            </div>

            <div class="flex items-center gap-3 pt-2">
              <button 
                id="copy-sos-sms-btn"
                class="flex-1 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-all shadow-md flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-copy"></i>
                <span>Copy SMS to Clipboard</span>
              </button>
              <a 
                id="native-sms-link"
                href="sms:01320163599?body=%5BBHROMON-SOS%5D%20Farhan%20Karim%20NEEDS%20HELP"
                class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-all flex items-center gap-1.5 shadow-md">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Send SMS</span>
              </a>
            </div>

          </div>

        </div>

      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 3. MOUNTAIN CUISINE PRE-ORDER
// -------------------------------------------------------------
function renderCuisinePreorderSection(state) {
  return `
    <div class="space-y-6">
      
      <!-- Cuisine Highlight Intro -->
      <div class="bg-amber-50 rounded-3xl p-6 border border-amber-200 text-amber-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1 max-w-2xl">
          <div class="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
            <i class="fa-solid fa-fire-burner"></i>
            <span>আদিবাসী ঐতিহ্যবাহী রান্না • Authentic Slow-Food Experience</span>
          </div>
          <h3 class="text-lg font-black text-amber-950">Why Pre-Ordering Indigenous Meals is Essential</h3>
          <p class="text-xs text-amber-900/80 leading-relaxed">
            True Hill Tracts Bamboo Chicken takes 3+ hours of slow charcoal embers, and Haor duck curries are sourced live from wetland duck farmers upon order. Pre-ordering ensures warm, authentic indigenous food is ready the minute you arrive from your arduous journey!
          </p>
        </div>
        <div class="shrink-0 bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-amber-200 text-center">
          <div class="text-xl font-black text-amber-700">3 Hours</div>
          <div class="text-[10px] text-amber-900 font-bold uppercase">Average Prep Time</div>
        </div>
      </div>

      <!-- Cuisine Menu Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${cuisinesData.map(dish => `
          <div class="bg-white rounded-3xl border border-purple-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-purple-200 transition-all">
            
            <!-- Dish Image & Badge -->
            <div class="relative h-48 w-full overflow-hidden">
              <img 
                src="${dish.thumbnail}" 
                alt="${dish.dishName}"
                class="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div class="absolute top-3 left-3 bg-purple-900/90 backdrop-blur-md text-white px-3 py-1 rounded-xl text-xs font-bold">
                <i class="fa-solid fa-map-pin mr-1 text-purple-300"></i>${dish.spotName}
              </div>

              <div class="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-xl text-xs font-bold shadow-md">
                <i class="fa-regular fa-clock mr-1"></i>${dish.prepTimeHours} hrs prep
              </div>

              <div class="absolute bottom-3 left-3 right-3 text-white">
                <div class="text-xs text-purple-200 font-medium">${dish.bengaliName}</div>
                <h4 class="text-lg font-black">${dish.dishName}</h4>
              </div>
            </div>

            <!-- Content Area -->
            <div class="p-5 space-y-4 flex-1 flex flex-col justify-between">
              
              <div class="space-y-2">
                <p class="text-xs text-slate-600 leading-relaxed">
                  ${dish.description}
                </p>

                <!-- Includes list -->
                <div class="space-y-1">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Platter Includes:</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${dish.includes.map(item => `
                      <span class="text-[10px] px-2 py-0.5 rounded-lg bg-purple-50 text-purple-800 font-medium border border-purple-100">
                        <i class="fa-solid fa-check text-purple-600 mr-1"></i>${item}
                      </span>
                    `).join("")}
                  </div>
                </div>

                <div class="p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-[11px] text-purple-900 flex items-start gap-2">
                  <i class="fa-solid fa-lightbulb text-amber-500 shrink-0 mt-0.5"></i>
                  <span>${dish.orderingTip}</span>
                </div>
              </div>

              <!-- Price & Preorder Action -->
              <div class="pt-3 border-t border-purple-100 flex items-center justify-between">
                <div>
                  <div class="text-xl font-black text-purple-700">${formatBDT(dish.price)}</div>
                  <div class="text-[10px] text-slate-500">${dish.servings} • ${dish.kitchenSource}</div>
                </div>

                <button 
                  data-preorder-dish="${dish.id}"
                  class="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md shadow-purple-700/20 transition-all flex items-center gap-1.5">
                  <i class="fa-solid fa-bowl-food"></i>
                  <span>Pre-Order for Arrival</span>
                </button>
              </div>

            </div>

          </div>
        `).join("")}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 4. FAIR FARE & SCAM PREVENTION METER
// -------------------------------------------------------------
function renderFairFaresSection(state) {
  const selectedHub = state.selectedFareHub || "all";

  const filteredFares = fairFaresData.filter(fare => {
    if (selectedHub === "all") return true;
    return fare.hub.toLowerCase().includes(selectedHub.toLowerCase());
  });

  return `
    <div class="space-y-6">
      
      <!-- Fair Fare Explanation & Disclaimer Banner -->
      <div class="bg-gradient-to-r from-emerald-900 via-teal-900 to-purple-900 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5 max-w-2xl">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
            <i class="fa-solid fa-scale-balanced"></i>
            <span>সরকারী ও ইউনিয়ন নির্ধারিত ভাড়া চার্ট • Scam Prevention Index</span>
          </div>
          <h3 class="text-xl sm:text-2xl font-black">Transport Union Benchmark Fares</h3>
          <p class="text-xs text-purple-100/80 leading-relaxed">
            Eliminate tout extortion and overcharging. Tap "Show Driver Rate Card" on any route below to reveal an authentic, high-contrast Bengali rate card verified by Local Jeep & CNG Unions and Tourist Police.
          </p>
        </div>
        <div class="shrink-0 flex items-center gap-2">
          <div class="p-3 bg-white/10 rounded-2xl border border-white/20 text-center">
            <i class="fa-solid fa-mobile-screen-button text-2xl text-emerald-300"></i>
            <div class="text-[10px] text-purple-200 mt-1 font-bold">Driver Screen Mode</div>
          </div>
        </div>
      </div>

      <!-- Hub Selector Pills -->
      <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        ${renderHubFilterPill("all", "All Hubs", selectedHub)}
        ${renderHubFilterPill("Khagrachhari", "Khagrachhari & Sajek", selectedHub)}
        ${renderHubFilterPill("Sunamganj", "Sunamganj & Tanguar", selectedHub)}
        ${renderHubFilterPill("Cox's Bazar", "Cox's Bazar", selectedHub)}
        ${renderHubFilterPill("Bandarban", "Bandarban & Ruma", selectedHub)}
      </div>

      <!-- Fares Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${filteredFares.map(fare => `
          <div class="bg-white rounded-3xl border border-purple-100 shadow-sm p-5 space-y-4 hover:border-purple-200 transition-all flex flex-col justify-between">
            
            <div class="space-y-2">
              <div class="flex items-center justify-between text-xs">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100">
                  ${fare.hub}
                </span>
                <span class="text-slate-400 font-medium">
                  <i class="fa-regular fa-clock mr-1"></i>${fare.duration}
                </span>
              </div>

              <h4 class="font-black text-slate-900 text-sm leading-snug">
                ${fare.route}
              </h4>

              <div class="text-xs font-semibold text-purple-900 bg-purple-50/60 p-2 rounded-xl flex items-center gap-2">
                <i class="fa-solid fa-van-shuttle text-purple-600"></i>
                <span>${fare.vehicleType}</span>
              </div>
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-2 py-2 border-y border-purple-50 text-xs">
              <div class="flex items-center justify-between">
                <span class="text-slate-500 font-medium">Shared Seat:</span>
                <span class="font-extrabold text-emerald-700">${fare.sharedFare}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-500 font-medium">Full Vehicle Reserve:</span>
                <span class="font-extrabold text-purple-700">${fare.reservedFare}</span>
              </div>
            </div>

            <!-- Notes & Verified By -->
            <div class="space-y-2">
              <p class="text-[11px] text-slate-500 leading-relaxed italic">
                "${fare.notes}"
              </p>
              <div class="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                <i class="fa-solid fa-stamp text-teal-600"></i>
                <span class="truncate">Verified: ${fare.verifiedBy}</span>
              </div>
            </div>

            <!-- Show Driver Rate Card Trigger -->
            <button 
              data-show-driver-fare="${fare.id}"
              class="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-xs transition-all shadow-md flex items-center justify-center gap-2">
              <i class="fa-solid fa-id-badge"></i>
              <span>Show Driver Rate Card (ভাড়া চার্ট)</span>
            </button>

          </div>
        `).join("")}
      </div>

    </div>
  `;
}

function renderHubFilterPill(hubKey, label, current) {
  const isActive = current === hubKey;
  return `
    <button 
      data-fare-hub="${hubKey}"
      class="px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
        isActive
          ? "bg-purple-700 text-white shadow-sm"
          : "bg-purple-50 text-slate-600 hover:bg-purple-100/70"
      }">
      ${label}
    </button>
  `;
}

// -------------------------------------------------------------
// 5. SMART SEASONAL PACKING CHECKLIST
// -------------------------------------------------------------
function renderPackingChecklistSection(state) {
  const spotKey = state.selectedPackingSpot || "sajek-valley";
  const template = packingTemplates[spotKey] || packingTemplates["sajek-valley"];
  const checkedMap = state.checkedPackingItems || {};

  // Compute total items and completed items
  let totalItems = 0;
  let packedItems = 0;

  template.sections.forEach(sec => {
    sec.items.forEach(item => {
      totalItems += 1;
      const key = `${spotKey}-${item.name}`;
      if (checkedMap[key]) packedItems += 1;
    });
  });

  const percent = totalItems > 0 ? Math.round((packedItems / totalItems) * 100) : 0;

  return `
    <div class="space-y-6">
      
      <!-- Packing Toolbar -->
      <div class="bg-white p-5 rounded-3xl border border-purple-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          ${Object.keys(packingTemplates).map(key => `
            <button 
              data-packing-spot="${key}"
              class="px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                spotKey === key
                  ? "bg-purple-700 text-white shadow-sm"
                  : "bg-purple-50 text-slate-600 hover:bg-purple-100/70"
              }">
              ${packingTemplates[key].name}
            </button>
          `).join("")}
        </div>

        <div class="flex items-center gap-3">
          <div class="text-right">
            <div class="text-xs font-extrabold text-slate-900">${packedItems} of ${totalItems} Packed (${percent}%)</div>
            <div class="text-[10px] text-slate-500">Best Season: ${template.bestMonths}</div>
          </div>
          <button 
            id="reset-packing-btn"
            class="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-all border border-purple-200">
            Reset List
          </button>
        </div>
      </div>

      <!-- Packing Progress Bar -->
      <div class="w-full h-3 rounded-full bg-purple-100 overflow-hidden shadow-inner">
        <div 
          class="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-purple-600 via-indigo-600 to-emerald-500"
          style="width: ${percent}%">
        </div>
      </div>

      <!-- Packing Categories -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${template.sections.map(section => `
          <div class="bg-white rounded-3xl border border-purple-100 p-6 shadow-sm space-y-4">
            
            <div class="flex items-center justify-between border-b border-purple-50 pb-3">
              <h4 class="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <i class="fa-solid fa-box-archive text-purple-700"></i>
                <span>${section.category}</span>
              </h4>
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">${section.items.length} Items</span>
            </div>

            <div class="space-y-3">
              ${section.items.map(item => {
                const itemKey = `${spotKey}-${item.name}`;
                const isChecked = Boolean(checkedMap[itemKey]);

                return `
                  <label class="flex items-start gap-3 p-3 rounded-2xl transition-all cursor-pointer ${
                    isChecked
                      ? "bg-purple-50/50 border border-purple-200 line-through opacity-75"
                      : "bg-slate-50/60 border border-slate-100 hover:border-purple-200"
                  }">
                    <input 
                      type="checkbox" 
                      data-toggle-pack-item="${itemKey}"
                      ${isChecked ? "checked" : ""}
                      class="mt-1 w-4 h-4 rounded text-purple-700 focus:ring-purple-600 border-purple-200 rounded cursor-pointer"
                    />
                    <div class="flex-1 text-xs">
                      <div class="font-bold flex items-center gap-2">
                        <span class="${isChecked ? "text-slate-500" : "text-slate-900"}">${item.name}</span>
                        ${
                          item.mandatory
                            ? `<span class="text-[9px] px-1.5 py-0.2 rounded bg-rose-100 text-rose-800 font-extrabold uppercase">Essential</span>`
                            : `<span class="text-[9px] px-1.5 py-0.2 rounded bg-purple-100 text-purple-800 font-medium">Recommended</span>`
                        }
                      </div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${item.reason}</div>
                    </div>
                  </label>
                `;
              }).join("")}
            </div>

          </div>
        `).join("")}
      </div>

    </div>
  `;
}

// -------------------------------------------------------------
// 6. INDIGENOUS CULTURAL ETIQUETTE & PHRASEBOOK
// -------------------------------------------------------------
function renderEtiquetteSection(state) {
  const hasPledged = Boolean(state.userHasPledged);

  return `
    <div class="space-y-6">
      
      <!-- Responsible Traveler Pledge Card -->
      <div class="bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden space-y-5">
        <div class="relative z-10 max-w-3xl space-y-3">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-bold">
            <i class="fa-solid fa-leaf text-teal-300"></i>
            <span>দায়িত্বশীল পর্যটক অঙ্গীকার • Responsible Traveler Pledge</span>
          </div>
          <h3 class="text-2xl font-black">Leave Only Footprints, Take Only Memories</h3>
          <p class="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
            The hill tracts and wetlands of Bangladesh are sacred ancestral homes to dozens of indigenous communities. We ask every traveler to treat their homes, waters, and traditions with the highest level of dignity and respect.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          ${culturalEtiquetteData.pledge.map((item, idx) => `
            <div class="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-start gap-2.5">
              <span class="w-5 h-5 rounded-full bg-teal-400 text-slate-900 font-black text-xs flex items-center justify-center shrink-0">
                ${idx + 1}
              </span>
              <span class="text-purple-100 text-[11px] leading-relaxed">${item}</span>
            </div>
          `).join("")}
        </div>

        <div class="pt-2 flex items-center justify-between flex-wrap gap-4">
          <button 
            id="toggle-pledge-btn"
            class="px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 shadow-lg ${
              hasPledged
                ? "bg-emerald-500 text-white hover:bg-emerald-600"
                : "bg-white text-purple-900 hover:bg-purple-50"
            }">
            <i class="fa-solid ${hasPledged ? "fa-circle-check" : "fa-hand-fist"}"></i>
            <span>${hasPledged ? "Pledge Signed & Active (Badge Granted)" : "I Take the Responsible Traveler Pledge"}</span>
          </button>
          
          <div class="text-xs text-purple-300">
            <i class="fa-solid fa-shield-halved mr-1 text-teal-400"></i>Supported by Bawm, Chakma & Marma Cultural Trusts
          </div>
        </div>
      </div>

      <!-- Sacred Dos and Don'ts -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- DOs -->
        <div class="bg-white rounded-3xl border border-emerald-200 p-6 shadow-sm space-y-4">
          <div class="flex items-center gap-3 border-b border-emerald-100 pb-3">
            <div class="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <i class="fa-solid fa-check"></i>
            </div>
            <h4 class="font-black text-sm text-slate-900">Respectful Community Do's</h4>
          </div>
          <div class="space-y-3">
            ${culturalEtiquetteData.dosAndDonts.filter(d => d.type === "do").map(item => `
              <div class="flex items-start gap-3 text-xs text-slate-700 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                <i class="fa-solid fa-circle-check text-emerald-600 mt-0.5"></i>
                <span class="leading-relaxed">${item.rule}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- DONTs -->
        <div class="bg-white rounded-3xl border border-rose-200 p-6 shadow-sm space-y-4">
          <div class="flex items-center gap-3 border-b border-rose-100 pb-3">
            <div class="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center font-bold">
              <i class="fa-solid fa-xmark"></i>
            </div>
            <h4 class="font-black text-sm text-slate-900">Strict Prohibitions (Don'ts)</h4>
          </div>
          <div class="space-y-3">
            ${culturalEtiquetteData.dosAndDonts.filter(d => d.type === "dont").map(item => `
              <div class="flex items-start gap-3 text-xs text-slate-700 bg-rose-50/50 p-3 rounded-2xl border border-rose-100">
                <i class="fa-solid fa-circle-xmark text-rose-600 mt-0.5"></i>
                <span class="leading-relaxed">${item.rule}</span>
              </div>
            `).join("")}
          </div>
        </div>

      </div>

      <!-- Mini Tribal Phrasebook -->
      <div class="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 shadow-sm space-y-6">
        
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-50 pb-4">
          <div>
            <h3 class="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <i class="fa-solid fa-language text-purple-700"></i>
              <span>Indigenous Mini-Phrasebook (মৈত্রী শব্দকোষ)</span>
            </h3>
            <p class="text-xs text-slate-500">
              Speaking even a single phrase in an indigenous host's mother tongue brings genuine smiles and heartwarming hospitality.
            </p>
          </div>
        </div>

        <!-- Language Tabs / Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${culturalEtiquetteData.phrasebook.map(lang => `
            <div class="bg-purple-50/40 rounded-2xl p-5 border border-purple-100/80 space-y-4">
              
              <div class="border-b border-purple-100/60 pb-2">
                <h4 class="font-extrabold text-sm text-purple-950">${lang.language}</h4>
                <div class="text-[11px] text-purple-700 font-medium">${lang.region}</div>
              </div>

              <div class="space-y-3">
                ${lang.phrases.map(p => `
                  <div class="bg-white p-3 rounded-xl border border-purple-100/60 space-y-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-black text-purple-800 text-sm">"${p.phrase}"</span>
                      <span class="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">${p.phonetic}</span>
                    </div>
                    <div class="text-xs text-slate-700 font-medium">${p.bengali}</div>
                    <div class="text-[10px] text-slate-400 italic">${p.meaning}</div>
                  </div>
                `).join("")}
              </div>

            </div>
          `).join("")}
        </div>

      </div>

    </div>
  `;
}
