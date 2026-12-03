import { spotNewsData } from "../data/news.js";
import { destinationsData } from "../data/destinations.js?v=18dest";
import { routesData } from "../data/routes.js";
import { staysData } from "../data/stays.js";
import { guidesData } from "../data/guides.js";
import { communityData } from "../data/community.js";
import { emergencyData } from "../data/emergency.js";
import { formatBDT, renderStarRating } from "../utils/formatters.js";
import { renderPoolSection } from "./poolSection.js";
import { renderToolkitSection } from "./toolkitSection.js";
import { t, tEntity, tDivision, tNumber } from "../utils/i18n.js";

export function renderTravelerDashboard(state) {
  const activeTab = state.travelerTab || "destinations";
  const selectedDivision = state.selectedDivision || "All";
  const searchQuery = (state.searchQuery || "").toLowerCase();
  const currentLang = state.lang || "both";

  return `
    <div class="space-y-6">
      
      <!-- Top Seasonal Hero Banner -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#240944] via-[#36135e] to-[#160c32] text-white shadow-xl shadow-purple-950/15 border border-purple-800/40">
        <!-- Ambient Atmospheric Glows -->
        <div class="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-amber-400/20 to-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-20 -left-20 w-72 h-72 bg-gradient-to-tr from-teal-400/15 to-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div class="relative z-10 px-6 py-8 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="max-w-2xl space-y-3">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-semibold tracking-wide">
              <i class="fa-solid fa-cloud-sun-rain text-amber-300"></i>
              <span>${t("hero_badge", currentLang)}</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              ${t("hero_title", currentLang)}
            </h1>
            <p class="text-sm sm:text-base text-purple-100/85 leading-relaxed font-normal">
              ${t("hero_desc", currentLang)}
            </p>
          </div>

          <!-- Quick Stat Chips -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/15 text-center shadow-inner">
              <div class="text-2xl font-black text-white">${tNumber(64, currentLang)}</div>
              <div class="text-[11px] text-purple-200 font-medium">${t("stat_districts", currentLang)}</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/15 text-center shadow-inner">
              <div class="text-2xl font-black text-amber-300">100%</div>
              <div class="text-[11px] text-purple-200 font-medium">${t("stat_guides", currentLang)}</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/15 text-center col-span-2 sm:col-span-1 shadow-inner">
              <div class="text-2xl font-black text-teal-300">${tNumber("24/7", currentLang)}</div>
              <div class="text-[11px] text-purple-200 font-medium">${t("stat_sos", currentLang)}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Traveler Navigation Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 border-b border-purple-200/60 scrollbar-none">
        ${renderTabButton("destinations", "fa-map-pin", t("tab_destinations", currentLang), activeTab)}
        ${renderTabButton("routes", "fa-route", t("tab_routes", currentLang), activeTab)}
        ${renderTabButton("pool", "fa-van-shuttle", t("tab_pool", currentLang), activeTab)}
        ${renderTabButton("toolkit", "fa-toolbox", t("tab_toolkit", currentLang), activeTab)}
        ${renderTabButton("stays", "fa-hotel", t("tab_stays", currentLang), activeTab)}
        ${renderTabButton("guides", "fa-id-badge", t("tab_guides", currentLang), activeTab)}
        ${renderTabButton("news", "fa-newspaper", t("tab_news", currentLang), activeTab)}
        ${renderTabButton("community", "fa-comments", t("tab_community", currentLang), activeTab)}
        ${renderTabButton("emergency", "fa-shield-halved", t("tab_emergency", currentLang), activeTab)}
        ${renderTabButton("my-trips", "fa-suitcase-rolling", `${t("tab_my_trips", currentLang)} (${tNumber(state.userBookings.length, currentLang)})`, activeTab)}
      </div>

      <!-- Tab Content Area -->
      <div id="traveler-tab-content">
        ${renderTabContent(activeTab, state)}
      </div>

    </div>
  `;
}

function renderTabButton(tabId, icon, label, activeTab) {
  const isActive = activeTab === tabId;
  return `
    <button 
      data-traveler-tab="${tabId}"
      class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
        isActive
          ? "bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/30 ring-2 ring-purple-400/20"
          : "bg-white/80 backdrop-blur-sm text-slate-600 hover:text-purple-900 hover:bg-purple-50/90 border border-purple-100/80 shadow-xs"
      }">
      <i class="fa-solid ${icon} ${isActive ? "text-purple-200" : "text-purple-600"}"></i>
      <span>${label}</span>
    </button>
  `;
}

function renderTabContent(activeTab, state) {
  switch (activeTab) {
    case "destinations":
      return renderDestinationsSection(state);
    case "routes":
      return renderRoutesSection(state);
    case "pool":
      return renderPoolSection(state);
    case "toolkit":
      return renderToolkitSection(state);
    case "stays":
      return renderStaysSection(state);
    case "guides":
      return renderGuidesSection(state);
    case "news":
      return renderNewsSection(state);
    case "community":
      return renderCommunitySection(state);
    case "emergency":
      return renderEmergencySection();
    case "my-trips":
      return renderMyTripsSection(state);
    default:
      return renderDestinationsSection(state);
  }
}

// 1. Destinations Section
function renderDestinationsSection(state) {
  const currentLang = state.lang || "both";
  const divisions = ["All", "Chattogram", "Sylhet", "Khulna", "Barishal", "Dhaka", "Rajshahi", "Mymensingh"];
  const currentDiv = state.selectedDivision || "All";
  const query = (state.searchQuery || "").toLowerCase();

  const filtered = destinationsData.filter(dest => {
    const matchesDiv = currentDiv === "All" || dest.division === currentDiv;
    const matchesQuery = 
      dest.name.toLowerCase().includes(query) ||
      (dest.bengaliName && dest.bengaliName.toLowerCase().includes(query)) ||
      dest.district.toLowerCase().includes(query) ||
      dest.category.toLowerCase().includes(query);
    return matchesDiv && matchesQuery;
  });

  return `
    <div class="space-y-6">
      <!-- Search & Filters -->
      <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <!-- Division Pills with Dynamic Spot Counts -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          ${divisions
            .map(div => {
              const count = div === "All"
                ? destinationsData.length
                : destinationsData.filter(d => d.division === div).length;
              return `
                <button 
                  data-division-filter="${div}"
                  class="px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    currentDiv === div
                      ? "bg-purple-700 text-white shadow-sm shadow-purple-600/30"
                      : "bg-white text-slate-600 hover:bg-purple-50 hover:text-purple-800 border border-purple-100/60"
                  }">
                  ${tDivision(div, currentLang)}
                  <span class="ml-1 text-[11px] ${currentDiv === div ? "text-purple-200" : "text-purple-600"}">(${tNumber(count, currentLang)})</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <!-- Search Input -->
        <div class="relative min-w-[260px]">
          <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400 text-sm"></i>
          <input 
            type="text" 
            id="destination-search-input"
            value="${state.searchQuery || ""}"
            placeholder="${t("search_placeholder", currentLang)}"
            class="w-full pl-9 pr-4 py-2 bg-white border border-purple-100 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
        </div>
      </div>

      <!-- Live Results Counter & Reset Action -->
      <div class="flex items-center justify-between text-xs text-slate-500 px-1">
        <div class="flex items-center gap-2">
          <span>${t("showing", currentLang)} <strong class="text-purple-800 font-extrabold text-sm">${tNumber(filtered.length, currentLang)}</strong> ${t("of", currentLang)} <strong class="text-slate-800 font-bold">${tNumber(destinationsData.length, currentLang)}</strong> ${t("destinations_unit", currentLang)}</span>
          ${currentDiv !== "All" ? `<span class="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 font-bold text-[11px]">${tDivision(currentDiv, currentLang)}</span>` : ""}
          ${query ? `<span class="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 font-bold text-[11px]">"${query}"</span>` : ""}
        </div>
        ${(currentDiv !== "All" || query) ? `
          <button 
            data-clear-dest-filters="true"
            class="text-xs font-bold text-purple-700 hover:text-purple-900 underline flex items-center gap-1.5 transition-colors">
            <i class="fa-solid fa-rotate-left text-[10px]"></i>
            <span>${t("show_all", currentLang)} (${tNumber(destinationsData.length, currentLang)})</span>
          </button>
        ` : ""}
      </div>

      <!-- Destination Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${
          filtered.length === 0
            ? `<div class="col-span-full py-12 text-center text-slate-500">${t("no_destinations", currentLang)}</div>`
            : filtered.map(dest => renderDestinationCard(dest, currentLang)).join("")
        }
      </div>
    </div>
  `;
}

function renderDestinationCard(dest, lang = "both") {
  const spotRoute = routesData.find(r => r.destinationId === dest.id || r.id === dest.id || r.id === `dhaka-to-${dest.id}`);

  return `
    <div class="group bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden border border-purple-100/80 shadow-[0_4px_20px_-2px_rgba(109,40,217,0.05)] hover:shadow-[0_16px_36px_-6px_rgba(109,40,217,0.14)] hover:border-purple-300/80 transition-all duration-300 flex flex-col justify-between card-hover-fx">
      <div>
        <!-- Thumbnail with Badges -->
        <div class="relative h-48 sm:h-52 w-full overflow-hidden bg-purple-50/40">
          <img 
            src="${dest.thumbnail}" 
            alt="${dest.name}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
          
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-sm backdrop-blur-md">
              ${dest.seasonTag}
            </span>
            ${
              dest.entryRules && (dest.entryRules.includes("Military") || dest.entryRules.includes("Police"))
                ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/90 text-white backdrop-blur-md shadow-sm">
                    <i class="fa-solid fa-shield-halved mr-1"></i>${t("security_escorted", lang)}
                   </span>`
                : ""
            }
          </div>

          <!-- Top-Right Distinctive Route Badge -->
          <button 
            data-plan-route-to="${dest.id}"
            title="${lang === "bn" ? "রুট পরিকল্পনা দেখুন" : "View Distinctive Route Plan"}"
            class="absolute top-3 right-3 bg-black/60 hover:bg-purple-700 text-white px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md transition-all flex items-center gap-1.5 shadow-sm border border-white/20 hover:scale-105 z-10">
            <i class="fa-solid fa-route text-amber-300 text-[10px]"></i>
            <span>${lang === "bn" ? "রুট প্ল্যান" : lang === "en" ? "Route" : "Route / রুট"}</span>
          </button>

          <div class="absolute bottom-3 left-3 right-3 text-white">
            <div class="flex items-baseline justify-between">
              <div>
                <h3 class="font-extrabold text-lg leading-snug">${tEntity(dest.name, dest.bengaliName, lang)}</h3>
                <p class="text-xs text-purple-200 font-medium">${dest.district} • ${tDivision(dest.division, lang)}</p>
              </div>
              <div class="bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg">
                ${renderStarRating(dest.rating)}
              </div>
            </div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-5 space-y-3.5">
          <p class="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed font-normal">
            ${dest.description}
          </p>

          <!-- Checkpoint / Entry Notice Box -->
          <div class="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3 text-xs text-amber-900 space-y-0.5">
            <div class="font-bold flex items-center gap-1.5 mb-1 text-amber-800">
              <i class="fa-solid fa-circle-exclamation"></i>
              <span>${t("entry_protocol_title", lang)}</span>
            </div>
            <p class="text-[11px] leading-relaxed text-amber-900/90">${dest.entryRules}</p>
          </div>

          <!-- Quick Details -->
          <div class="grid grid-cols-2 gap-2 text-xs text-slate-500 bg-purple-50/40 p-2.5 rounded-2xl border border-purple-100/60">
            <div>
              <span class="font-bold text-slate-700">${t("best_season", lang)}:</span>
              <p class="text-[11px] truncate text-purple-900 font-medium">${dest.bestSeason}</p>
            </div>
            <div>
              <span class="font-bold text-slate-700">${t("permit_domestic", lang)}:</span>
              <p class="text-[11px] text-purple-900 font-medium">${dest.permitRequired ? t("permit_required", lang) : t("permit_not_required", lang)}</p>
            </div>
          </div>

          <!-- Quick Route Preview Pill (Clickable) -->
          ${
            spotRoute
              ? `
            <div 
              data-plan-route-to="${dest.id}"
              role="button"
              tabindex="0"
              title="${lang === "bn" ? "ক্লিক করে পৃথক রুট দেখুন" : "Click to view distinctive route"}"
              class="cursor-pointer group/pill p-2.5 bg-gradient-to-r from-purple-50 via-indigo-50/60 to-purple-50/80 hover:from-purple-100 hover:via-indigo-100 hover:to-purple-100 border border-purple-200/70 hover:border-purple-400 rounded-2xl flex items-center justify-between text-xs text-purple-950 transition-all shadow-xs">
              <div class="flex items-center gap-1.5 truncate">
                <span class="w-5 h-5 rounded-full bg-purple-700 text-white flex items-center justify-center text-[10px] shrink-0 group-hover/pill:scale-110 transition-transform">
                  <i class="fa-solid fa-route text-[9px] text-amber-300"></i>
                </span>
                <span class="font-bold text-[11px] text-purple-900 truncate">
                  ${spotRoute.origin} ➔ ${spotRoute.legs.map(l => l.mode.split(' ')[0]).join(' ➔ ')}
                </span>
              </div>
              <span class="text-[10px] font-bold text-purple-700 shrink-0 bg-white px-2 py-0.5 rounded-lg border border-purple-200 shadow-xs flex items-center gap-1 group-hover/pill:bg-purple-700 group-hover/pill:text-white transition-colors">
                <i class="fa-regular fa-clock text-[9px]"></i>
                ${spotRoute.totalDuration}
              </span>
            </div>
          `
              : ""
          }
        </div>
      </div>

      <!-- Action Footer -->
      <div class="px-5 pb-5 pt-3 flex items-center justify-between border-t border-purple-100/70 gap-2">
        <button 
          data-view-spot-news="${dest.id}"
          class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-purple-700 hover:text-purple-900 hover:bg-purple-50 transition-colors flex items-center gap-1">
          <i class="fa-solid fa-newspaper text-[11px]"></i>
          <span>${lang === "bn" ? "সংবাদ" : lang === "en" ? "Live News" : "News / সংবাদ"}</span>
        </button>

        <div class="flex items-center gap-1.5">
          <button 
            data-view-spot-details="${dest.id}"
            class="px-3 py-1.5 rounded-xl text-xs font-bold text-purple-800 hover:text-purple-950 hover:bg-purple-100/70 transition-colors flex items-center gap-1">
            <span>${lang === "bn" ? "গাইড ও তথ্য" : lang === "en" ? "Guide & Trails" : "Guide / গাইড"}</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>

          <button 
            data-plan-route-to="${dest.id}"
            title="${lang === "bn" ? "রুট পরিকল্পনা দেখুন" : "View Distinctive Plan Route"}"
            class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-800 hover:to-indigo-700 text-white text-xs font-bold shadow-sm shadow-purple-600/25 transition-all flex items-center gap-1.5 hover:scale-[1.03]">
            <i class="fa-solid fa-route text-amber-300 text-[11px]"></i>
            <span>${lang === "bn" ? "রুট দেখুন" : lang === "en" ? "Plan Route" : "Routes / রুট"}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

// 2. Routes Section
function renderRoutesSection(state) {
  const selectedRouteId = state.selectedRouteId || routesData[0].id;
  const currentRoute = routesData.find(
    r => r.id === selectedRouteId || 
         r.destinationId === selectedRouteId || 
         r.id === `dhaka-to-${selectedRouteId}` || 
         `dhaka-to-${r.destinationId}` === selectedRouteId
  ) || routesData[0];
  const lang = state.lang || "both";

  return `
    <div class="space-y-6">
      
      <!-- Route Selector Banner -->
      <div class="bg-white p-5 sm:p-6 rounded-2xl border border-purple-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-signs-post text-purple-700"></i>
            <span>${lang === "bn" ? "বাংলাদেশ মাল্টি-মোডাল ভ্রমণ রুট ও যাতায়াত পরিকল্পনা" : lang === "en" ? "Multi-Modal Bangladesh Route Explorer" : "Multi-Modal Route Explorer / রুট ও যাতায়াত পরিকল্পনা"}</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">
            ${lang === "bn" ? "হাইওয়ে বাস, রেলওয়ে, পাহাড়ি চান্দের গাড়ি ও নৌকা যোগে ১৮টি পর্যটন স্পটের প্রকৃত রুট।" : "Real step-by-step connections spanning Highway Buses, Railway, 4x4 Chander Gari, and Trawlers across all 18 destinations."}
          </p>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <label class="text-xs font-semibold text-slate-600">${lang === "bn" ? "রুট নির্বাচন করুন:" : "Select Route:"}</label>
          <select 
            id="route-selector-dropdown"
            class="bg-purple-50/50 border border-purple-200 text-slate-900 text-xs sm:text-sm rounded-xl px-3 py-2 font-semibold focus:ring-2 focus:ring-purple-600 focus:outline-none">
            ${routesData
              .map(
                r => `
              <option value="${r.id}" ${r.id === currentRoute.id ? "selected" : ""}>
                ${r.origin} ➔ ${tEntity(r.destination, r.bengaliDestination, lang)} (${r.totalDuration})
              </option>
            `
              )
              .join("")}
          </select>
        </div>
      </div>

      <!-- Active Route Overview -->
      <div class="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4 border border-purple-900/30">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-800/40 pb-4">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-purple-400">Complete Journey Plan / পূর্ণাঙ্গ ভ্রমণ রুট</div>
            <h3 class="text-2xl font-extrabold mt-0.5">${currentRoute.origin} ➔ ${tEntity(currentRoute.destination, currentRoute.bengaliDestination, lang)}</h3>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button 
              data-view-spot-details="${currentRoute.destinationId}"
              class="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm">
              <i class="fa-solid fa-map-location-dot text-purple-300"></i>
              <span>${lang === "bn" ? "গন্তব্যের গাইড দেখুন" : lang === "en" ? "View Spot Guide" : "Spot Guide / গন্তব্য গাইড"}</span>
            </button>
            <div class="bg-white/10 px-3 py-1.5 rounded-xl text-xs font-medium">
              <i class="fa-regular fa-clock mr-1 text-purple-300"></i> ${currentRoute.totalDuration}
            </div>
            <div class="bg-purple-500/20 border border-purple-400/30 px-3 py-1.5 rounded-xl text-xs font-semibold text-purple-300">
              <i class="fa-solid fa-bangladeshi-taka-sign mr-1"></i> ${currentRoute.estimatedCost}
            </div>
          </div>
        </div>
        <p class="text-sm text-purple-100/90 leading-relaxed">${currentRoute.overview}</p>
      </div>

      <!-- Step-by-Step Legs Breakdown -->
      <div class="space-y-4">
        <h4 class="text-base font-bold text-slate-900 text-slate-900 flex items-center gap-2">
          <i class="fa-solid fa-timeline text-purple-700"></i>
          <span>Transit Legs Breakdown</span>
        </h4>

        <div class="grid grid-cols-1 gap-4">
          ${currentRoute.legs
            .map(
              (leg, idx) => `
            <div class="bg-white bg-white p-5 rounded-2xl border border-purple-100 border-purple-100/80 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-start">
              
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-emerald-950 text-purple-800 dark:text-purple-300 flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
                  ${leg.step}
                </div>
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-base text-slate-900 text-slate-900">${leg.mode}</span>
                    <span class="text-xs px-2 py-0.5 rounded-md bg-slate-100 bg-purple-50 text-slate-600 text-slate-600 font-medium">
                      ${leg.provider}
                    </span>
                  </div>
                  <div class="text-xs text-slate-500 text-slate-500 flex items-center gap-2 flex-wrap">
                    <span class="font-medium text-slate-700 text-slate-600"><i class="fa-solid fa-location-dot text-purple-700 mr-1"></i>${leg.from}</span>
                    <i class="fa-solid fa-arrow-right text-[10px] text-slate-400"></i>
                    <span class="font-medium text-slate-700 text-slate-600"><i class="fa-solid fa-flag-checkered text-rose-500 mr-1"></i>${leg.to}</span>
                  </div>
                  <p class="text-xs text-slate-600 text-slate-500 mt-2 bg-purple-50/30 bg-purple-50/40/50 p-2.5 rounded-xl border border-purple-100/60 dark:border-slate-800">
                    <i class="fa-solid fa-circle-info text-purple-700 mr-1"></i>${leg.notes}
                  </p>
                </div>
              </div>

              <div class="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-purple-100/60 border-purple-100 gap-2">
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 uppercase font-semibold">Leg Duration</span>
                  <div class="text-xs sm:text-sm font-bold text-slate-800 text-slate-800">${leg.duration}</div>
                </div>
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 uppercase font-semibold">Est. Fare</span>
                  <div class="text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-600">${leg.approxCost}</div>
                </div>
              </div>

            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Essential Transit Tips -->
      <div class="bg-purple-50 dark:bg-emerald-950/30 border border-purple-200 dark:border-emerald-800/40 rounded-2xl p-5 space-y-2">
        <h5 class="font-bold text-sm text-emerald-900 dark:text-purple-200 flex items-center gap-2">
          <i class="fa-solid fa-lightbulb text-amber-500"></i>
          <span>Local Route Advisories & Checkpoint Protocols</span>
        </h5>
        <ul class="space-y-1.5 text-xs text-purple-900 dark:text-purple-300 list-disc list-inside">
          ${currentRoute.tips.map(tip => `<li>${tip}</li>`).join("")}
        </ul>
      </div>

    </div>
  `;
}

// 3. Stays Section
function renderStaysSection(state) {
  return `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white bg-white p-5 rounded-2xl border border-purple-100 border-purple-100 shadow-sm">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-house-chimney-window text-purple-700"></i>
            <span>Verified Eco-Cottages, Houseboats & Homestays</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 text-slate-500">
            Handpicked stays featuring reliable generator/solar backup, hot water, and indigenous dining.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-slate-500">Local MFS Accepted:</span>
          <span class="px-2 py-1 rounded bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">bKash</span>
          <span class="px-2 py-1 rounded bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold">Nagad</span>
        </div>
      </div>

      <!-- Stays Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${staysData.map(stay => renderStayCard(stay)).join("")}
      </div>
    </div>
  `;
}

function renderStayCard(stay) {
  return `
    <div class="bg-white bg-white rounded-2xl overflow-hidden border border-purple-100 border-purple-100/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
      <div>
        <div class="relative h-48 w-full overflow-hidden bg-slate-100 bg-purple-50/40">
          <img src="${stay.thumbnail}" alt="${stay.name}" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-xs font-semibold">
            ${stay.type}
          </div>
          <div class="absolute top-3 right-3 bg-white/95 bg-purple-50/40/95 backdrop-blur-md px-2 py-1 rounded-lg">
            ${renderStarRating(stay.rating)}
          </div>
          <div class="absolute bottom-3 left-3 text-white">
            <span class="text-xs bg-purple-700/90 backdrop-blur-sm px-2 py-0.5 rounded font-medium">
              <i class="fa-solid fa-circle-check mr-1"></i>Verified Host: ${stay.hostName}
            </span>
          </div>
        </div>

        <div class="p-5 space-y-3">
          <div>
            <h3 class="font-bold text-base text-slate-900 text-slate-900">${stay.name}</h3>
            <p class="text-xs text-slate-500 text-slate-500"><i class="fa-solid fa-location-dot mr-1 text-purple-700"></i>${stay.location}</p>
          </div>

          <p class="text-xs text-slate-600 text-slate-600 line-clamp-2">${stay.description}</p>

          <!-- Amenities Badges -->
          <div class="space-y-1">
            <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Key BD Amenities</span>
            <div class="flex flex-wrap gap-1.5">
              ${stay.amenities.slice(0, 4).map(amenity => `
                <span class="text-[11px] px-2 py-0.5 rounded-md bg-purple-50 dark:bg-emerald-950/40 text-purple-800 dark:text-purple-300 font-medium border border-purple-100 dark:border-emerald-900/50">
                  ${amenity}
                </span>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Card Bottom -->
      <div class="p-5 pt-0 border-t border-purple-100/60 border-purple-100/50 flex items-center justify-between mt-3">
        <div>
          <span class="text-[10px] text-slate-400 uppercase">Starts From</span>
          <div class="text-base font-extrabold text-purple-700 dark:text-purple-600">
            ${formatBDT(stay.pricePerNight)} <span class="text-xs font-normal text-slate-400">/ night</span>
          </div>
        </div>
        <button 
          data-book-stay-btn="${stay.id}"
          class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5">
          <i class="fa-solid fa-calendar-check"></i>
          <span>Book Now</span>
        </button>
      </div>
    </div>
  `;
}

// 4. Guides Section
function renderGuidesSection(state) {
  return `
    <div class="space-y-6">
      <div class="bg-white bg-white p-5 rounded-2xl border border-purple-100 border-purple-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-user-check text-purple-700"></i>
            <span>Verified Local & Indigenous Tour Guides</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 text-slate-500">
            Every guide holds verified National ID and Tourist Police clearance. Required for high-altitude treks and remote checkpoints.
          </p>
        </div>
        <div class="flex items-center gap-2 text-xs font-semibold text-purple-700 bg-purple-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-purple-200">
          <i class="fa-solid fa-shield-halved"></i>
          <span>Tourist Police Background Checked</span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${guidesData.filter(g => g.verificationStatus === "verified").map(guide => renderGuideCard(guide)).join("")}
      </div>
    </div>
  `;
}

function renderGuideCard(guide) {
  return `
    <div class="bg-white bg-white rounded-2xl p-5 border border-purple-100 border-purple-100 shadow-sm hover:shadow-md transition-all space-y-4">
      <div class="flex items-start gap-4">
        <div class="relative">
          <img src="${guide.avatar}" alt="${guide.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500 shadow-sm" />
          <span class="absolute -bottom-1 -right-1 bg-purple-700 text-white rounded-full p-1 text-[10px] leading-none" title="Verified Guide">
            <i class="fa-solid fa-check"></i>
          </span>
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-bold text-base text-slate-900 text-slate-900 truncate">${guide.name}</h3>
            <div class="text-sm font-extrabold text-purple-700 dark:text-purple-600 shrink-0">
              ${formatBDT(guide.dailyRate)} <span class="text-xs font-normal text-slate-400">/ day</span>
            </div>
          </div>
          <p class="text-xs text-slate-500 text-slate-500"><i class="fa-solid fa-location-dot text-purple-700 mr-1"></i>${guide.baseLocation}</p>
          
          <div class="flex items-center gap-3 mt-1.5 text-xs">
            ${renderStarRating(guide.rating)}
            <span class="text-slate-400">•</span>
            <span class="text-slate-600 text-slate-600 font-medium">${guide.completedTours} Tours Completed</span>
          </div>
        </div>
      </div>

      <!-- Badges -->
      <div class="flex flex-wrap gap-1.5">
        ${guide.badges.map(b => `
          <span class="text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${
            b.includes("Indigenous")
              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300"
              : "bg-purple-100 text-purple-900 dark:bg-emerald-950 dark:text-purple-300 border border-purple-200"
          }">
            <i class="fa-solid fa-certificate text-[9px] mr-1"></i>${b}
          </span>
        `).join("")}
      </div>

      <!-- Bio -->
      <p class="text-xs text-slate-600 text-slate-600 leading-relaxed">${guide.bio}</p>

      <!-- Languages & Specialties -->
      <div class="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-purple-100/60 border-purple-100/60">
        <div>
          <span class="font-semibold text-slate-500">Languages:</span>
          <p class="text-slate-700 text-slate-600 font-medium">${guide.languages.join(", ")}</p>
        </div>
        <div>
          <span class="font-semibold text-slate-500">Specialties:</span>
          <p class="text-slate-700 text-slate-600 font-medium truncate">${guide.specialties.slice(0, 2).join(", ")}</p>
        </div>
      </div>

      <!-- Card Action Buttons -->
      <div class="flex items-center gap-2 pt-2">
        <button 
          data-hire-guide-btn="${guide.id}"
          class="flex-1 py-2 px-3 rounded-xl bg-purple-700 text-white text-xs font-bold hover:bg-purple-700 hover:bg-purple-800 transition-colors flex items-center justify-center gap-1.5">
          <i class="fa-solid fa-paper-plane"></i>
          <span>Send Booking Request</span>
        </button>
        <a 
          href="https://wa.me/${guide.whatsapp.replace(/[^0-9]/g, '')}" 
          target="_blank"
          class="p-2 rounded-xl bg-purple-50 dark:bg-emerald-950/40 text-purple-800 dark:text-purple-300 hover:bg-purple-100 border border-purple-200 text-xs font-semibold flex items-center gap-1">
          <i class="fa-brands fa-whatsapp text-base"></i>
        </a>
      </div>
    </div>
  `;
}

// 5. Community Section
function renderCommunitySection(state) {
  return `
    <div class="space-y-6">
      <!-- Header with Ask Button -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white bg-white p-5 rounded-2xl border border-purple-100 border-purple-100 shadow-sm">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-people-roof text-purple-700"></i>
            <span>Local Community Road & Trail Assistance</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 text-slate-500">
            Ask verified locals, guides, and recent travelers real-time questions regarding road conditions, river levels, and permits.
          </p>
        </div>

        <button 
          id="open-ask-question-modal-btn"
          class="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-purple-600/20 flex items-center gap-2 shrink-0">
          <i class="fa-solid fa-circle-question"></i>
          <span>Ask Community Question</span>
        </button>
      </div>

      <!-- Community Q&A Feed -->
      <div class="space-y-4">
        ${communityData.map(post => renderCommunityPost(post)).join("")}
      </div>
    </div>
  `;
}

function renderCommunityPost(post) {
  return `
    <div class="bg-white bg-white rounded-2xl p-5 border border-purple-100 border-purple-100 shadow-sm space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3">
          <img src="${post.authorAvatar}" alt="${post.author}" class="w-10 h-10 rounded-full object-cover border border-purple-100" />
          <div>
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-slate-900 text-slate-900">${post.author}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-slate-100 bg-purple-50 text-slate-600 text-slate-600 font-medium">${post.authorRole}</span>
            </div>
            <p class="text-xs text-slate-400">${post.timestamp} • <i class="fa-solid fa-location-dot text-purple-700 mr-1"></i>${post.location}</p>
          </div>
        </div>

        <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 dark:bg-emerald-950/50 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-emerald-800">
          ${post.category}
        </span>
      </div>

      <div>
        <h4 class="font-bold text-base text-slate-900 text-slate-900 mb-1.5">${post.title}</h4>
        <p class="text-xs sm:text-sm text-slate-600 text-slate-600 leading-relaxed">${post.content}</p>
      </div>

      <!-- Verified Answers List -->
      <div class="bg-purple-50/30 bg-purple-50/40/60 rounded-xl p-4 space-y-3 border border-purple-100/60 border-purple-100/60">
        <div class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-reply text-purple-700"></i>
          <span>Verified Local Answers (${post.answers.length})</span>
        </div>

        ${post.answers.map(ans => `
          <div class="space-y-1.5 pl-3 border-l-2 border-purple-500">
            <div class="flex items-center gap-2">
              <span class="font-bold text-xs text-slate-800 text-slate-800">${ans.author}</span>
              ${ans.verifiedBadge ? `<span class="text-[10px] bg-purple-700 text-white px-1.5 py-0.2 rounded font-semibold"><i class="fa-solid fa-check mr-1"></i>${ans.authorRole}</span>` : ""}
              <span class="text-[10px] text-slate-400">• ${ans.timestamp}</span>
            </div>
            <p class="text-xs text-slate-600 text-slate-600 leading-relaxed">${ans.content}</p>
          </div>
        `).join("")}
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-purple-100/60 border-purple-100/50 text-xs text-slate-500">
        <button 
          data-upvote-post="${post.id}"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold text-slate-700 text-slate-600">
          <i class="fa-regular fa-thumbs-up text-purple-700"></i>
          <span>Helpful (${post.upvotes})</span>
        </button>
        <button 
          data-reply-post="${post.id}"
          class="text-purple-700 dark:text-purple-600 font-semibold hover:underline">
          Reply / Add Local Intel
        </button>
      </div>
    </div>
  `;
}

// 6. Emergency Section
function renderEmergencySection() {
  return `
    <div class="space-y-6">
      
      <!-- Top Emergency Warning -->
      <div class="bg-rose-50 dark:bg-rose-950/30 border-2 border-rose-500/30 rounded-2xl p-6 space-y-3">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-rose-600/30">
            <i class="fa-solid fa-triangle-exclamation"></i>
          </div>
          <div>
            <h2 class="text-xl font-extrabold text-rose-900 dark:text-rose-200">Emergency & Tourist Police Assistance Hub</h2>
            <p class="text-xs sm:text-sm text-rose-800/80 dark:text-rose-300">Keep these verified hotlines handy during travel across hill tracts, offshore islands, and haor wetlands.</p>
          </div>
        </div>
      </div>

      <!-- Primary Hotlines -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${emergencyData.nationalHotlines.map(h => `
          <div class="bg-white bg-white p-6 rounded-2xl border border-purple-100 border-purple-100 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  h.color === "red" ? "bg-rose-100 text-rose-700" : "bg-purple-100 text-purple-800"
                }">
                  ${h.type}
                </span>
                <i class="fa-solid fa-phone text-slate-400"></i>
              </div>
              <h3 class="text-lg font-bold text-slate-900 text-slate-900 mt-2">${h.name}</h3>
              <p class="text-xs text-slate-500 text-slate-500 mt-1">${h.description}</p>
            </div>

            <div class="pt-4 border-t border-purple-100/60 border-purple-100 flex items-center justify-between">
              <div class="text-2xl font-black text-slate-900 text-slate-900 tracking-wider font-mono">${h.number}</div>
              <a 
                href="tel:${h.number}" 
                class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm">
                <i class="fa-solid fa-phone-volume"></i>
                <span>Direct Dial</span>
              </a>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Regional Tourist Police Zones -->
      <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
        <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
          <i class="fa-solid fa-building-shield text-purple-700"></i>
          <span>Regional Tourist Police Commands</span>
        </h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${emergencyData.regionalTouristPolice.map(reg => `
            <div class="bg-purple-50/30 bg-purple-50/40/60 p-4 rounded-xl border border-purple-100/60 dark:border-slate-800 space-y-2">
              <div class="flex items-start justify-between">
                <h4 class="font-bold text-sm text-slate-900 text-slate-900">${reg.region}</h4>
                <a href="tel:${reg.contact}" class="text-xs font-bold text-purple-700 hover:underline"><i class="fa-solid fa-phone mr-1"></i>${reg.contact}</a>
              </div>
              <p class="text-xs text-slate-500 text-slate-500"><span class="font-semibold">Coverage:</span> ${reg.locationsCovered}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Remote Upazila Hospitals & Rescue -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Upazila Hospitals -->
        <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
          <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-hospital text-rose-500"></i>
            <span>Upazila Medical Facilities (Remote Hubs)</span>
          </h3>
          <div class="space-y-3">
            ${emergencyData.remoteMedicalCenters.map(med => `
              <div class="text-xs space-y-1 pb-2 border-b border-purple-100/60 dark:border-slate-800 last:border-0">
                <div class="flex justify-between font-bold text-slate-800 text-slate-800">
                  <span>${med.name}</span>
                  <a href="tel:${med.phone}" class="text-purple-700 hover:underline">${med.phone}</a>
                </div>
                <div class="text-slate-500">${med.area}</div>
                <div class="text-[11px] text-slate-400">${med.facility}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Coast Guard & Forest Command -->
        <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
          <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-life-ring text-teal-500"></i>
            <span>Coast Guard & Forest Department</span>
          </h3>
          <div class="space-y-3">
            ${emergencyData.coastalAndForestRescues.map(c => `
              <div class="text-xs space-y-1 pb-2 border-b border-purple-100/60 dark:border-slate-800 last:border-0">
                <div class="flex justify-between font-bold text-slate-800 text-slate-800">
                  <span>${c.agency}</span>
                  <a href="tel:${c.contact}" class="text-purple-700 hover:underline">${c.contact}</a>
                </div>
                <div class="text-[11px] text-slate-500">${c.coverage}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

    </div>
  `;
}

// 7. My Trips & Bookings Section
function renderMyTripsSection(state) {
  const bookings = state.userBookings || [];

  return `
    <div class="space-y-6">
      <div class="bg-white bg-white p-5 rounded-2xl border border-purple-100 border-purple-100 shadow-sm flex items-center justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 text-slate-900 flex items-center gap-2">
            <i class="fa-solid fa-suitcase-rolling text-purple-700"></i>
            <span>My Booked Trips & Guide Hires</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 text-slate-500">
            Keep your stay vouchers, bKash payment receipts, and guide meetup points handy.
          </p>
        </div>
      </div>

      ${
        bookings.length === 0
          ? `
          <div class="bg-white bg-white rounded-2xl p-12 text-center border border-purple-100 border-purple-100 space-y-3">
            <div class="w-16 h-16 rounded-full bg-slate-100 bg-purple-50 text-slate-400 flex items-center justify-center mx-auto text-2xl">
              <i class="fa-solid fa-calendar-xmark"></i>
            </div>
            <h3 class="font-bold text-base text-slate-800 text-slate-800">No trips booked yet</h3>
            <p class="text-xs text-slate-500 max-w-sm mx-auto">
              Explore our verified eco-cottages or connect with local guides to book your first Bangladesh adventure!
            </p>
          </div>
        `
          : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${bookings.map(b => renderBookingItem(b)).join("")}
          </div>
        `
      }
    </div>
  `;
}

function renderBookingItem(b) {
  return `
    <div class="bg-white bg-white rounded-2xl p-5 border border-purple-100 border-purple-100 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-purple-100/60 border-purple-100 pb-3">
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
            b.type === "pool"
              ? "bg-indigo-100 text-indigo-800"
              : b.type === "meal"
              ? "bg-amber-100 text-amber-800"
              : b.type === "stay"
              ? "bg-purple-100 text-purple-800"
              : "bg-emerald-100 text-emerald-800"
          }">
            ${
              b.type === "pool"
                ? "Ride / Boat Share"
                : b.type === "meal"
                ? "Cuisine Pre-Order"
                : b.type === "stay"
                ? "Stay Booking"
                : "Guide Hire"
            }
          </span>
          <h4 class="font-bold text-base text-slate-900 text-slate-900 mt-1">${b.title}</h4>
        </div>
        <div class="text-right">
          <span class="text-xs font-bold text-purple-700 dark:text-purple-600">${formatBDT(b.amount)}</span>
          <div class="text-[10px] text-slate-400 font-mono">Trx: ${b.trxId || "BKASH-99120"}</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 text-slate-600">
        <div><span class="text-slate-400">Date:</span> ${b.date}</div>
        <div><span class="text-slate-400">Guests:</span> ${b.guests || 2} Persons</div>
        <div><span class="text-slate-400">Location:</span> ${b.location}</div>
        <div><span class="text-slate-400">Status:</span> <span class="text-purple-700 font-bold">Confirmed</span></div>
      </div>
    </div>
  `;
}


// 7. Live Spot News Section
function renderNewsSection(state) {
  const newsList = state.spotNewsList || spotNewsData;
  const selectedSpot = state.selectedNewsSpot || "all";
  const selectedCategory = state.selectedNewsCategory || "all";
  const searchQuery = (state.newsSearchQuery || "").toLowerCase();

  const spotsList = [
    { id: "all", name: "All Tourist Spots" },
    { id: "sajek-valley", name: "Sajek Valley" },
    { id: "tanguar-haor", name: "Tanguar Haor" },
    { id: "saint-martins", name: "Saint Martin's Island" },
    { id: "keokradong", name: "Keokradong & Boga Lake" },
    { id: "sundarbans", name: "Sundarbans Forest" },
    { id: "sreemangal", name: "Sreemangal & Lawachara" }
  ];

  const categoriesList = [
    "all",
    "Road & Transit",
    "Weather & Water Level",
    "Permits & Environment",
    "Wildlife & Eco"
  ];

  const filteredNews = newsList.filter(item => {
    const matchesSpot = selectedSpot === "all" || item.spotId === selectedSpot;
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesQuery = 
      item.title.toLowerCase().includes(searchQuery) ||
      (item.bengaliTitle && item.bengaliTitle.toLowerCase().includes(searchQuery)) ||
      item.spotName.toLowerCase().includes(searchQuery) ||
      item.summary.toLowerCase().includes(searchQuery);
    return matchesSpot && matchesCategory && matchesQuery;
  });

  const breakingNews = newsList.filter(n => n.urgency === "Breaking / Alert" || n.urgency === "Advisory");

  return `
    <div class="space-y-6">
      
      <!-- Breaking News Ticker Banner -->
      ${breakingNews.length > 0 ? `
        <div class="bg-gradient-to-r from-purple-900 via-indigo-950 to-purple-950 text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-4 border border-purple-800">
          <div class="flex items-center gap-3 overflow-hidden">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-rose-600 text-white shrink-0 animate-pulse flex items-center gap-1.5">
              <i class="fa-solid fa-bolt"></i>
              <span>Spot Alert</span>
            </span>
            <div class="text-xs sm:text-sm font-semibold truncate">
              <strong>${breakingNews[0].spotName}:</strong> ${breakingNews[0].title}
            </div>
          </div>
          <button 
            data-read-news="${breakingNews[0].id}"
            class="text-xs font-bold text-purple-300 hover:text-white underline shrink-0">
            View Details
          </button>
        </div>
      ` : ""}

      <!-- News Portal Header & Controls -->
      <div class="bg-white p-5 sm:p-6 rounded-2xl border border-purple-100 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-purple-100/60 pb-4">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold uppercase mb-1">
              <i class="fa-solid fa-satellite-dish"></i>
              <span>Official Tourism Dispatches</span>
            </div>
            <h2 class="text-xl font-extrabold text-slate-900 tracking-tight">Tourist Spot Live News & Updates</h2>
            <p class="text-xs text-slate-500 font-medium">Real-time alerts, checkpoint rules, convoy schedules, and weather conditions direct from spot authorities.</p>
          </div>

          <!-- Spot Selector Dropdown -->
          <div class="flex items-center gap-2 shrink-0">
            <label class="text-xs font-bold text-slate-700">Filter Spot:</label>
            <select 
              id="news-spot-filter-select"
              class="px-3 py-2 bg-purple-50/50 border border-purple-200 rounded-xl text-xs font-bold text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-600">
              ${spotsList.map(s => `
                <option value="${s.id}" ${selectedSpot === s.id ? "selected" : ""}>${s.name}</option>
              `).join("")}
            </select>
          </div>
        </div>

        <!-- Category Pills & Search Bar -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            ${categoriesList.map(cat => `
              <button 
                data-news-category="${cat}"
                class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-purple-700 text-white shadow-sm shadow-purple-600/20"
                    : "bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-100"
                }">
                ${cat === "all" ? "All Updates" : cat}
              </button>
            `).join("")}
          </div>

          <div class="relative min-w-[240px]">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400 text-xs"></i>
            <input 
              type="text" 
              id="news-search-input"
              value="${state.newsSearchQuery || ""}"
              placeholder="Search spot news..."
              class="w-full pl-9 pr-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-purple-600 focus:bg-white"
            />
          </div>
        </div>
      </div>

      <!-- News Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filteredNews.length === 0 ? `
          <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-purple-100 space-y-3">
            <div class="w-14 h-14 rounded-full bg-purple-50 text-purple-400 flex items-center justify-center text-xl mx-auto">
              <i class="fa-solid fa-newspaper"></i>
            </div>
            <h3 class="font-bold text-sm text-slate-800">No live news found for this spot</h3>
            <p class="text-xs text-slate-500 max-w-sm mx-auto">There are no active alerts or advisories matching your current filter. Check back shortly!</p>
          </div>
        ` : filteredNews.map(item => renderSpotNewsCard(item)).join("")}
      </div>

    </div>
  `;
}

function renderSpotNewsCard(item) {
  const isBreaking = item.urgency === "Breaking / Alert";
  const isAdvisory = item.urgency === "Advisory";

  return `
    <div class="bg-white rounded-2xl overflow-hidden border border-purple-100 shadow-sm hover:shadow-xl hover:shadow-purple-700/10 transition-all flex flex-col justify-between">
      <div>
        <div class="relative h-44 w-full overflow-hidden bg-purple-50">
          <img src="${item.thumbnail}" alt="${item.title}" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
              isBreaking ? "bg-rose-600 text-white" : isAdvisory ? "bg-amber-500 text-white" : "bg-purple-700 text-white"
            }">
              ${item.urgency}
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-sm">
              <i class="fa-solid fa-location-dot mr-1 text-purple-300"></i>${item.spotName}
            </span>
          </div>

          <div class="absolute bottom-2.5 left-3 right-3 text-white">
            <span class="text-[11px] text-purple-200 font-semibold">${item.category} • ${item.publishedAt}</span>
          </div>
        </div>

        <div class="p-5 space-y-2.5">
          <h3 class="font-bold text-sm sm:text-base text-slate-900 leading-snug hover:text-purple-700 transition-colors">
            ${item.title}
          </h3>
          <p class="text-xs font-semibold text-purple-800">${item.bengaliTitle}</p>
          <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed font-normal">${item.summary}</p>

          <div class="pt-2 border-t border-purple-50 flex items-center justify-between text-[11px] text-slate-500">
            <span class="truncate max-w-[200px]"><i class="fa-solid fa-circle-check text-purple-600 mr-1"></i>${item.source}</span>
          </div>
        </div>
      </div>

      <div class="px-5 pb-5 pt-0">
        <button 
          data-read-news="${item.id}"
          class="w-full py-2.5 px-4 rounded-xl bg-purple-50 hover:bg-purple-700 hover:text-white text-purple-800 font-bold text-xs transition-all border border-purple-200/80 flex items-center justify-center gap-1.5 shadow-sm">
          <span>Read Full Dispatch</span>
          <i class="fa-solid fa-arrow-right text-[10px]"></i>
        </button>
      </div>
    </div>
  `;
}
