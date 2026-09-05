import { destinationsData } from "../data/destinations.js";
import { routesData } from "../data/routes.js";
import { staysData } from "../data/stays.js";
import { guidesData } from "../data/guides.js";
import { communityData } from "../data/community.js";
import { emergencyData } from "../data/emergency.js";
import { formatBDT, renderStarRating } from "../utils/formatters.js";

export function renderTravelerDashboard(state) {
  const activeTab = state.travelerTab || "destinations";
  const selectedDivision = state.selectedDivision || "All";
  const searchQuery = (state.searchQuery || "").toLowerCase();

  return `
    <div class="space-y-6">
      
      <!-- Top Seasonal Hero Banner -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white shadow-xl">
        <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div class="relative z-10 px-6 py-8 sm:px-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="max-w-2xl space-y-3">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wide">
              <i class="fa-solid fa-cloud-sun-rain"></i>
              <span>Live Monsoon & Autumn Travel Advisory Active</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Explore Beautiful Bangladesh Responsibly
            </h1>
            <p class="text-sm sm:text-base text-emerald-100/80 leading-relaxed">
              Find verified spots, step-by-step Chander Gari & Boat routes, book certified eco-resorts & houseboats, and travel safely with trusted local guides.
            </p>
          </div>

          <!-- Quick Stat Chips -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
              <div class="text-xl font-bold text-white">64</div>
              <div class="text-[11px] text-emerald-200">Districts Covered</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center">
              <div class="text-xl font-bold text-emerald-300">100%</div>
              <div class="text-[11px] text-emerald-200">NID Verified Guides</div>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10 text-center col-span-2 sm:col-span-1">
              <div class="text-xl font-bold text-teal-300">24/7</div>
              <div class="text-[11px] text-emerald-200">Tourist Police SOS</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Traveler Navigation Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 scrollbar-none">
        ${renderTabButton("destinations", "fa-map-pin", "Explore Destinations", activeTab)}
        ${renderTabButton("routes", "fa-route", "Multi-Modal Route Planner", activeTab)}
        ${renderTabButton("stays", "fa-hotel", "Stays & Houseboats", activeTab)}
        ${renderTabButton("guides", "fa-id-badge", "Hire Verified Guides", activeTab)}
        ${renderTabButton("community", "fa-comments", "Community Road Q&A", activeTab)}
        ${renderTabButton("emergency", "fa-shield-halved", "SOS & Tourist Police", activeTab)}
        ${renderTabButton("my-trips", "fa-suitcase-rolling", `My Trips (${state.userBookings.length})`, activeTab)}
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
      class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
        isActive
          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
          : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/60"
      }">
      <i class="fa-solid ${icon}"></i>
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
    case "stays":
      return renderStaysSection(state);
    case "guides":
      return renderGuidesSection(state);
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
  const divisions = ["All", "Chattogram", "Sylhet", "Khulna", "Barishal"];
  const currentDiv = state.selectedDivision || "All";
  const query = (state.searchQuery || "").toLowerCase();

  const filtered = destinationsData.filter(dest => {
    const matchesDiv = currentDiv === "All" || dest.division === currentDiv;
    const matchesQuery = 
      dest.name.toLowerCase().includes(query) ||
      dest.district.toLowerCase().includes(query) ||
      dest.category.toLowerCase().includes(query);
    return matchesDiv && matchesQuery;
  });

  return `
    <div class="space-y-6">
      <!-- Search & Filters -->
      <div class="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <!-- Division Pills -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          ${divisions
            .map(
              div => `
            <button 
              data-division-filter="${div}"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                currentDiv === div
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }">
              ${div} ${div !== "All" ? "Division" : ""}
            </button>
          `
            )
            .join("")}
        </div>

        <!-- Search Input -->
        <div class="relative min-w-[260px]">
          <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
          <input 
            type="text" 
            id="destination-search-input"
            value="${state.searchQuery || ""}"
            placeholder="Search spot, e.g. Sajek, Tanguar, Keokradong..."
            class="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <!-- Destination Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${
          filtered.length === 0
            ? `<div class="col-span-full py-12 text-center text-slate-500">No destinations match your search criteria.</div>`
            : filtered.map(dest => renderDestinationCard(dest)).join("")
        }
      </div>
    </div>
  `;
}

function renderDestinationCard(dest) {
  return `
    <div class="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        <!-- Thumbnail with Badges -->
        <div class="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img 
            src="${dest.thumbnail}" 
            alt="${dest.name}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-600/90 text-white backdrop-blur-md">
              ${dest.seasonTag}
            </span>
            ${
              dest.entryRules.includes("Military") || dest.entryRules.includes("Police")
                ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/90 text-white backdrop-blur-md">
                    <i class="fa-solid fa-shield-halved mr-1"></i>Security Escorted
                   </span>`
                : ""
            }
          </div>

          <div class="absolute bottom-3 left-3 right-3 text-white">
            <div class="flex items-baseline justify-between">
              <div>
                <h3 class="font-bold text-lg leading-snug">${dest.name}</h3>
                <p class="text-xs text-slate-300 font-medium">${dest.bengaliName} • ${dest.district}</p>
              </div>
              <div class="bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg">
                ${renderStarRating(dest.rating)}
              </div>
            </div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-5 space-y-3.5">
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            ${dest.description}
          </p>

          <!-- Checkpoint / Entry Notice Box -->
          <div class="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 rounded-xl p-3 text-xs text-amber-900 dark:text-amber-200">
            <div class="font-semibold flex items-center gap-1.5 mb-1 text-amber-800 dark:text-amber-300">
              <i class="fa-solid fa-circle-exclamation"></i>
              <span>Entry & Checkpoint Protocol</span>
            </div>
            <p class="text-[11px] leading-relaxed">${dest.entryRules}</p>
          </div>

          <!-- Quick Details -->
          <div class="grid grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <span class="font-semibold text-slate-700 dark:text-slate-300">Best Season:</span>
              <p class="text-[11px] truncate">${dest.bestSeason}</p>
            </div>
            <div>
              <span class="font-semibold text-slate-700 dark:text-slate-300">Domestic Permit:</span>
              <p class="text-[11px]">${dest.permitRequired ? "Required at Camp" : "No Special Permit"}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Footer -->
      <div class="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-700/50">
        <button 
          data-view-spot-details="${dest.id}"
          class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1">
          <span>Full Guide & Trails</span>
          <i class="fa-solid fa-arrow-right text-[10px]"></i>
        </button>

        <button 
          data-plan-route-to="${dest.name}"
          class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:bg-emerald-600 dark:hover:bg-emerald-400 transition-colors flex items-center gap-1.5">
          <i class="fa-solid fa-route"></i>
          <span>Check Routes</span>
        </button>
      </div>
    </div>
  `;
}

// 2. Routes Section
function renderRoutesSection(state) {
  const selectedRouteId = state.selectedRouteId || routesData[0].id;
  const currentRoute = routesData.find(r => r.id === selectedRouteId) || routesData[0];

  return `
    <div class="space-y-6">
      
      <!-- Route Selector Banner -->
      <div class="bg-white dark:bg-slate-800 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-signs-post text-emerald-600"></i>
            <span>Multi-Modal Bangladesh Route Explorer</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real step-by-step connections spanning Highway Buses, Bangladesh Railway, 4x4 Chander Gari, and Trawlers.
          </p>
        </div>

        <div class="flex items-center gap-2">
          <label class="text-xs font-semibold text-slate-600 dark:text-slate-300">Select Route:</label>
          <select 
            id="route-selector-dropdown"
            class="bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white text-xs sm:text-sm rounded-xl px-3 py-2 font-medium focus:ring-2 focus:ring-emerald-500">
            ${routesData
              .map(
                r => `
              <option value="${r.id}" ${r.id === currentRoute.id ? "selected" : ""}>
                ${r.origin} ➔ ${r.destination} (${r.totalDuration})
              </option>
            `
              )
              .join("")}
          </select>
        </div>
      </div>

      <!-- Active Route Overview -->
      <div class="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-md space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-emerald-400">Complete Journey Plan</div>
            <h3 class="text-2xl font-extrabold mt-0.5">${currentRoute.origin} to ${currentRoute.destination}</h3>
          </div>
          <div class="flex items-center gap-3">
            <div class="bg-white/10 px-3 py-1.5 rounded-xl text-xs font-medium">
              <i class="fa-regular fa-clock mr-1 text-emerald-300"></i> ${currentRoute.totalDuration}
            </div>
            <div class="bg-emerald-500/20 border border-emerald-400/30 px-3 py-1.5 rounded-xl text-xs font-semibold text-emerald-300">
              <i class="fa-solid fa-bangladeshi-taka-sign mr-1"></i> ${currentRoute.estimatedCost}
            </div>
          </div>
        </div>
        <p class="text-sm text-slate-300 leading-relaxed">${currentRoute.overview}</p>
      </div>

      <!-- Step-by-Step Legs Breakdown -->
      <div class="space-y-4">
        <h4 class="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fa-solid fa-timeline text-emerald-600"></i>
          <span>Transit Legs Breakdown</span>
        </h4>

        <div class="grid grid-cols-1 gap-4">
          ${currentRoute.legs
            .map(
              (leg, idx) => `
            <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-start">
              
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
                  ${leg.step}
                </div>
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-base text-slate-900 dark:text-white">${leg.mode}</span>
                    <span class="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                      ${leg.provider}
                    </span>
                  </div>
                  <div class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                    <span class="font-medium text-slate-700 dark:text-slate-300"><i class="fa-solid fa-location-dot text-emerald-600 mr-1"></i>${leg.from}</span>
                    <i class="fa-solid fa-arrow-right text-[10px] text-slate-400"></i>
                    <span class="font-medium text-slate-700 dark:text-slate-300"><i class="fa-solid fa-flag-checkered text-rose-500 mr-1"></i>${leg.to}</span>
                  </div>
                  <p class="text-xs text-slate-600 dark:text-slate-400 mt-2 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                    <i class="fa-solid fa-circle-info text-emerald-600 mr-1"></i>${leg.notes}
                  </p>
                </div>
              </div>

              <div class="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-700 gap-2">
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 uppercase font-semibold">Leg Duration</span>
                  <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">${leg.duration}</div>
                </div>
                <div class="text-right">
                  <span class="text-[10px] text-slate-400 uppercase font-semibold">Est. Fare</span>
                  <div class="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400">${leg.approxCost}</div>
                </div>
              </div>

            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Essential Transit Tips -->
      <div class="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl p-5 space-y-2">
        <h5 class="font-bold text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <i class="fa-solid fa-lightbulb text-amber-500"></i>
          <span>Local Route Advisories & Checkpoint Protocols</span>
        </h5>
        <ul class="space-y-1.5 text-xs text-emerald-800 dark:text-emerald-300 list-disc list-inside">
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
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-house-chimney-window text-emerald-600"></i>
            <span>Verified Eco-Cottages, Houseboats & Homestays</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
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
    <div class="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
      <div>
        <div class="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          <img src="${stay.thumbnail}" alt="${stay.name}" class="w-full h-full object-cover" loading="lazy" />
          <div class="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-xs font-semibold">
            ${stay.type}
          </div>
          <div class="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-2 py-1 rounded-lg">
            ${renderStarRating(stay.rating)}
          </div>
          <div class="absolute bottom-3 left-3 text-white">
            <span class="text-xs bg-emerald-600/90 backdrop-blur-sm px-2 py-0.5 rounded font-medium">
              <i class="fa-solid fa-circle-check mr-1"></i>Verified Host: ${stay.hostName}
            </span>
          </div>
        </div>

        <div class="p-5 space-y-3">
          <div>
            <h3 class="font-bold text-base text-slate-900 dark:text-white">${stay.name}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400"><i class="fa-solid fa-location-dot mr-1 text-emerald-600"></i>${stay.location}</p>
          </div>

          <p class="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">${stay.description}</p>

          <!-- Amenities Badges -->
          <div class="space-y-1">
            <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Key BD Amenities</span>
            <div class="flex flex-wrap gap-1.5">
              ${stay.amenities.slice(0, 4).map(amenity => `
                <span class="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-medium border border-emerald-100 dark:border-emerald-900/50">
                  ${amenity}
                </span>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Booking Card Bottom -->
      <div class="p-5 pt-0 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between mt-3">
        <div>
          <span class="text-[10px] text-slate-400 uppercase">Starts From</span>
          <div class="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
            ${formatBDT(stay.pricePerNight)} <span class="text-xs font-normal text-slate-400">/ night</span>
          </div>
        </div>
        <button 
          data-book-stay-btn="${stay.id}"
          class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1.5">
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
      <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-user-check text-emerald-600"></i>
            <span>Verified Local & Indigenous Tour Guides</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Every guide holds verified National ID and Tourist Police clearance. Required for high-altitude treks and remote checkpoints.
          </p>
        </div>
        <div class="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-200">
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
    <div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all space-y-4">
      <div class="flex items-start gap-4">
        <div class="relative">
          <img src="${guide.avatar}" alt="${guide.name}" class="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-sm" />
          <span class="absolute -bottom-1 -right-1 bg-emerald-600 text-white rounded-full p-1 text-[10px] leading-none" title="Verified Guide">
            <i class="fa-solid fa-check"></i>
          </span>
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="font-bold text-base text-slate-900 dark:text-white truncate">${guide.name}</h3>
            <div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 shrink-0">
              ${formatBDT(guide.dailyRate)} <span class="text-xs font-normal text-slate-400">/ day</span>
            </div>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400"><i class="fa-solid fa-location-dot text-emerald-600 mr-1"></i>${guide.baseLocation}</p>
          
          <div class="flex items-center gap-3 mt-1.5 text-xs">
            ${renderStarRating(guide.rating)}
            <span class="text-slate-400">•</span>
            <span class="text-slate-600 dark:text-slate-300 font-medium">${guide.completedTours} Tours Completed</span>
          </div>
        </div>
      </div>

      <!-- Badges -->
      <div class="flex flex-wrap gap-1.5">
        ${guide.badges.map(b => `
          <span class="text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${
            b.includes("Indigenous")
              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300"
              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200"
          }">
            <i class="fa-solid fa-certificate text-[9px] mr-1"></i>${b}
          </span>
        `).join("")}
      </div>

      <!-- Bio -->
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${guide.bio}</p>

      <!-- Languages & Specialties -->
      <div class="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-700/60">
        <div>
          <span class="font-semibold text-slate-500">Languages:</span>
          <p class="text-slate-700 dark:text-slate-300 font-medium">${guide.languages.join(", ")}</p>
        </div>
        <div>
          <span class="font-semibold text-slate-500">Specialties:</span>
          <p class="text-slate-700 dark:text-slate-300 font-medium truncate">${guide.specialties.slice(0, 2).join(", ")}</p>
        </div>
      </div>

      <!-- Card Action Buttons -->
      <div class="flex items-center gap-2 pt-2">
        <button 
          data-hire-guide-btn="${guide.id}"
          class="flex-1 py-2 px-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:bg-emerald-600 dark:hover:bg-emerald-400 transition-colors flex items-center justify-center gap-1.5">
          <i class="fa-solid fa-paper-plane"></i>
          <span>Send Booking Request</span>
        </button>
        <a 
          href="https://wa.me/${guide.whatsapp.replace(/[^0-9]/g, '')}" 
          target="_blank"
          class="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold flex items-center gap-1">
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
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-people-roof text-emerald-600"></i>
            <span>Local Community Road & Trail Assistance</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Ask verified locals, guides, and recent travelers real-time questions regarding road conditions, river levels, and permits.
          </p>
        </div>

        <button 
          id="open-ask-question-modal-btn"
          class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center gap-2 shrink-0">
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
    <div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3">
          <img src="${post.authorAvatar}" alt="${post.author}" class="w-10 h-10 rounded-full object-cover border border-slate-200" />
          <div>
            <div class="flex items-center gap-2">
              <span class="font-bold text-sm text-slate-900 dark:text-white">${post.author}</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium">${post.authorRole}</span>
            </div>
            <p class="text-xs text-slate-400">${post.timestamp} • <i class="fa-solid fa-location-dot text-emerald-600 mr-1"></i>${post.location}</p>
          </div>
        </div>

        <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          ${post.category}
        </span>
      </div>

      <div>
        <h4 class="font-bold text-base text-slate-900 dark:text-white mb-1.5">${post.title}</h4>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${post.content}</p>
      </div>

      <!-- Verified Answers List -->
      <div class="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 space-y-3 border border-slate-100 dark:border-slate-700/60">
        <div class="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <i class="fa-solid fa-reply text-emerald-600"></i>
          <span>Verified Local Answers (${post.answers.length})</span>
        </div>

        ${post.answers.map(ans => `
          <div class="space-y-1.5 pl-3 border-l-2 border-emerald-500">
            <div class="flex items-center gap-2">
              <span class="font-bold text-xs text-slate-800 dark:text-slate-200">${ans.author}</span>
              ${ans.verifiedBadge ? `<span class="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded font-semibold"><i class="fa-solid fa-check mr-1"></i>${ans.authorRole}</span>` : ""}
              <span class="text-[10px] text-slate-400">• ${ans.timestamp}</span>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${ans.content}</p>
          </div>
        `).join("")}
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700/50 text-xs text-slate-500">
        <button 
          data-upvote-post="${post.id}"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-300">
          <i class="fa-regular fa-thumbs-up text-emerald-600"></i>
          <span>Helpful (${post.upvotes})</span>
        </button>
        <button 
          data-reply-post="${post.id}"
          class="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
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
          <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  h.color === "red" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"
                }">
                  ${h.type}
                </span>
                <i class="fa-solid fa-phone text-slate-400"></i>
              </div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-2">${h.name}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${h.description}</p>
            </div>

            <div class="pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div class="text-2xl font-black text-slate-900 dark:text-white tracking-wider font-mono">${h.number}</div>
              <a 
                href="tel:${h.number}" 
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm">
                <i class="fa-solid fa-phone-volume"></i>
                <span>Direct Dial</span>
              </a>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Regional Tourist Police Zones -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <i class="fa-solid fa-building-shield text-emerald-600"></i>
          <span>Regional Tourist Police Commands</span>
        </h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${emergencyData.regionalTouristPolice.map(reg => `
            <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
              <div class="flex items-start justify-between">
                <h4 class="font-bold text-sm text-slate-900 dark:text-white">${reg.region}</h4>
                <a href="tel:${reg.contact}" class="text-xs font-bold text-emerald-600 hover:underline"><i class="fa-solid fa-phone mr-1"></i>${reg.contact}</a>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400"><span class="font-semibold">Coverage:</span> ${reg.locationsCovered}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Remote Upazila Hospitals & Rescue -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Upazila Hospitals -->
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-hospital text-rose-500"></i>
            <span>Upazila Medical Facilities (Remote Hubs)</span>
          </h3>
          <div class="space-y-3">
            ${emergencyData.remoteMedicalCenters.map(med => `
              <div class="text-xs space-y-1 pb-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                <div class="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span>${med.name}</span>
                  <a href="tel:${med.phone}" class="text-emerald-600 hover:underline">${med.phone}</a>
                </div>
                <div class="text-slate-500">${med.area}</div>
                <div class="text-[11px] text-slate-400">${med.facility}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Coast Guard & Forest Command -->
        <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-life-ring text-teal-500"></i>
            <span>Coast Guard & Forest Department</span>
          </h3>
          <div class="space-y-3">
            ${emergencyData.coastalAndForestRescues.map(c => `
              <div class="text-xs space-y-1 pb-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                <div class="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span>${c.agency}</span>
                  <a href="tel:${c.contact}" class="text-emerald-600 hover:underline">${c.contact}</a>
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
      <div class="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-suitcase-rolling text-emerald-600"></i>
            <span>My Booked Trips & Guide Hires</span>
          </h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Keep your stay vouchers, bKash payment receipts, and guide meetup points handy.
          </p>
        </div>
      </div>

      ${
        bookings.length === 0
          ? `
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-700 space-y-3">
            <div class="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mx-auto text-2xl">
              <i class="fa-solid fa-calendar-xmark"></i>
            </div>
            <h3 class="font-bold text-base text-slate-800 dark:text-slate-200">No trips booked yet</h3>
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
    <div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
      <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            ${b.type === "stay" ? "Stay Booking" : "Guide Hire"}
          </span>
          <h4 class="font-bold text-base text-slate-900 dark:text-white mt-1">${b.title}</h4>
        </div>
        <div class="text-right">
          <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400">${formatBDT(b.amount)}</span>
          <div class="text-[10px] text-slate-400 font-mono">Trx: ${b.trxId || "BKASH-99120"}</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
        <div><span class="text-slate-400">Date:</span> ${b.date}</div>
        <div><span class="text-slate-400">Guests:</span> ${b.guests || 2} Persons</div>
        <div><span class="text-slate-400">Location:</span> ${b.location}</div>
        <div><span class="text-slate-400">Status:</span> <span class="text-emerald-600 font-bold">Confirmed</span></div>
      </div>
    </div>
  `;
}
