import { poolsData } from "../data/pools.js";
import { formatBDT } from "../utils/formatters.js";
import { t, tNumber } from "../utils/i18n.js";

export function renderPoolSection(state) {
  const currentLang = state.lang || "both";
  const pools = state.userPools || poolsData;
  const selectedSpot = state.selectedPoolSpot || "all";
  const query = (state.poolSearchQuery || "").toLowerCase();

  const filteredPools = pools.filter(pool => {
    const matchesSpot = selectedSpot === "all" || pool.spotId === selectedSpot;
    const matchesQuery =
      pool.title.toLowerCase().includes(query) ||
      pool.spotName.toLowerCase().includes(query) ||
      pool.pickupLocation.toLowerCase().includes(query) ||
      pool.type.toLowerCase().includes(query);
    return matchesSpot && matchesQuery;
  });

  return `
    <div class="space-y-6">
      
      <!-- Ride & Boat Pooling Header Banner -->
      <div class="bg-gradient-to-r from-purple-800 via-indigo-800 to-purple-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div class="absolute -right-10 -bottom-10 opacity-10 text-9xl text-white pointer-events-none">
          <i class="fa-solid fa-van-shuttle"></i>
        </div>
        <div class="relative z-10 max-w-3xl space-y-3">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-semibold">
            <i class="fa-solid fa-people-group text-teal-300"></i>
            <span>${t("pool_badge", currentLang)}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ${t("pool_title", currentLang)}
          </h2>
          <p class="text-sm text-purple-100/90 leading-relaxed">
            ${t("pool_desc", currentLang)}
          </p>
          <div class="pt-2 flex flex-wrap gap-3">
            <button 
              id="open-post-pool-modal-btn"
              class="px-5 py-2.5 rounded-xl bg-white text-purple-900 font-extrabold text-sm hover:bg-purple-50 transition-all shadow-lg flex items-center gap-2">
              <i class="fa-solid fa-plus-circle text-purple-700"></i>
              <span>${t("pool_post_btn", currentLang)}</span>
            </button>
            <div class="flex items-center gap-2 text-xs text-purple-200 bg-purple-950/40 px-3 py-2 rounded-xl border border-purple-400/20">
              <i class="fa-solid fa-shield-halved text-teal-300"></i>
              <span>${t("pool_army_safe", currentLang)}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters & Search Toolbar -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-purple-100 shadow-sm">
        
        <!-- Spot Filter Pills -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          ${renderFilterPill("all", "All Vehicles", selectedSpot)}
          ${renderFilterPill("sajek-valley", "Sajek Chander Gari", selectedSpot)}
          ${renderFilterPill("tanguar-haor", "Tanguar Houseboat", selectedSpot)}
          ${renderFilterPill("keokradong", "Boga / Keokradong Jeep", selectedSpot)}
        </div>

        <!-- Search Bar -->
        <div class="relative min-w-[240px]">
          <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400 text-xs"></i>
          <input 
            type="text" 
            id="pool-search-input"
            value="${state.poolSearchQuery || ""}"
            placeholder="Search pickup, spot, or vehicle..." 
            class="w-full pl-9 pr-4 py-2 bg-purple-50/50 rounded-xl border border-purple-100 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
          />
        </div>
      </div>

      <!-- Active Pools Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        ${
          filteredPools.length > 0
            ? filteredPools.map(pool => renderPoolCard(pool)).join("")
            : renderEmptyPoolsState()
        }
      </div>

      <!-- Educational Safety & Union Regulations Notice -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div class="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2">
          <div class="w-8 h-8 rounded-xl bg-purple-700 text-white flex items-center justify-center text-sm">
            <i class="fa-solid fa-clock"></i>
          </div>
          <h4 class="font-bold text-xs text-purple-950">Fixed Convoy Timings</h4>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            Dighinala Army Camp Sajek convoys depart sharply at 10:30 AM and 02:30 PM. Group pooling ensures everyone meets at Shapla Chottor on time.
          </p>
        </div>

        <div class="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2">
          <div class="w-8 h-8 rounded-xl bg-purple-700 text-white flex items-center justify-center text-sm">
            <i class="fa-solid fa-hand-holding-dollar"></i>
          </div>
          <h4 class="font-bold text-xs text-purple-950">Direct Driver Split</h4>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            Fares are split transparently. Pay your portion directly to the organizer or vehicle captain. No broker or hidden syndicate markups.
          </p>
        </div>

        <div class="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-2">
          <div class="w-8 h-8 rounded-xl bg-purple-700 text-white flex items-center justify-center text-sm">
            <i class="fa-solid fa-shield-cat"></i>
          </div>
          <h4 class="font-bold text-xs text-purple-950">Verified Co-Travelers</h4>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            Organizers are verified through BhromonBD with Bangladeshi NID and mobile OTP, ensuring family & solo female traveler safety.
          </p>
        </div>
      </div>

    </div>
  `;
}

function renderFilterPill(spotKey, label, current) {
  const isActive = current === spotKey;
  return `
    <button 
      data-pool-filter="${spotKey}"
      class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
        isActive
          ? "bg-purple-700 text-white shadow-sm shadow-purple-700/20"
          : "bg-purple-50 text-slate-600 hover:bg-purple-100/70 hover:text-purple-800"
      }">
      ${label}
    </button>
  `;
}

function renderPoolCard(pool) {
  const percentBooked = Math.round((pool.bookedSeats / pool.totalCapacity) * 100);
  const isHouseboat = pool.type.toLowerCase().includes("houseboat") || pool.type.toLowerCase().includes("boat");
  const isFull = pool.availableSeats <= 0;

  return `
    <div class="bg-white rounded-3xl border border-purple-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all p-5 sm:p-6 flex flex-col justify-between space-y-4">
      
      <!-- Top Vehicle & Seat Status Row -->
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${
              isHouseboat
                ? "bg-teal-50 text-teal-700 border border-teal-200"
                : "bg-purple-50 text-purple-700 border border-purple-200"
            }">
              <i class="fa-solid ${isHouseboat ? "fa-sailboat" : "fa-truck-pickup"}"></i>
              <span>${pool.type}</span>
            </span>
            <span class="text-xs font-bold text-purple-900 bg-purple-50 px-2 py-0.5 rounded-md">
              ${pool.spotName}
            </span>
          </div>
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            ${pool.title}
          </h3>
        </div>

        <div class="text-right shrink-0">
          <div class="text-lg sm:text-xl font-extrabold text-purple-700">
            ${formatBDT(pool.costPerSeat)}
          </div>
          <div class="text-[11px] text-slate-500 font-medium">per seat / pax</div>
        </div>
      </div>

      <!-- Organizer Profile Strip -->
      <div class="flex items-center gap-3 p-3 rounded-2xl bg-purple-50/40 border border-purple-100/60">
        <img 
          src="${pool.organizerAvatar}" 
          alt="${pool.organizerName}"
          class="w-10 h-10 rounded-full object-cover ring-2 ring-purple-600/30"
        />
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-900 truncate">${pool.organizerName}</span>
            <span class="text-[10px] px-1.5 py-0.2 rounded bg-purple-100 text-purple-800 font-semibold">${pool.organizerRole}</span>
          </div>
          <div class="text-[11px] text-slate-500 truncate">
            <i class="fa-solid fa-phone text-teal-600 mr-1"></i>${pool.contactPhone}
          </div>
        </div>
      </div>

      <!-- Schedule & Departure details -->
      <div class="grid grid-cols-2 gap-3 text-xs">
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
          <div class="text-[10px] uppercase font-bold text-slate-400">Date & Timing</div>
          <div class="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
            <i class="fa-solid fa-calendar-day text-purple-600"></i>
            <span>${pool.date}</span>
          </div>
          <div class="text-[11px] text-slate-600 mt-0.5">${pool.departureTime}</div>
        </div>

        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
          <div class="text-[10px] uppercase font-bold text-slate-400">Pickup Station</div>
          <div class="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
            <i class="fa-solid fa-location-dot text-rose-500"></i>
            <span class="truncate">${pool.pickupLocation}</span>
          </div>
          <div class="text-[11px] text-slate-600 mt-0.5 truncate">${pool.vehicleDetails}</div>
        </div>
      </div>

      <!-- Description & Preferences -->
      <p class="text-xs text-slate-600 leading-relaxed">
        ${pool.description}
      </p>

      <!-- Preferences Tags -->
      <div class="flex flex-wrap gap-1.5">
        ${pool.preferences.map(pref => `
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100">
            <i class="fa-solid fa-check text-purple-500 mr-1"></i>${pref}
          </span>
        `).join("")}
      </div>

      <!-- Seat Progress Bar & Request Action -->
      <div class="pt-2 border-t border-purple-100/60 space-y-3">
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="font-semibold text-slate-600">Seat Capacity Status</span>
            <span class="font-extrabold ${isFull ? "text-rose-600" : "text-emerald-700"}">
              ${isFull ? "Fully Booked" : `${pool.availableSeats} of ${pool.totalCapacity} seats open`}
            </span>
          </div>
          <div class="w-full h-2 rounded-full bg-purple-100 overflow-hidden">
            <div 
              class="h-full rounded-full transition-all duration-500 ${isFull ? "bg-rose-500" : "bg-gradient-to-r from-purple-600 to-indigo-600"}"
              style="width: ${percentBooked}%">
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 pt-1">
          <div class="text-xs text-slate-500">
            <span class="font-bold text-purple-900">${pool.bookedSeats}</span> booked • <span class="font-bold text-purple-900">${pool.availableSeats}</span> remaining
          </div>
          <button 
            data-request-pool-seat="${pool.id}"
            ${isFull ? "disabled" : ""}
            class="px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
              isFull
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-purple-700 hover:bg-purple-800 text-white shadow-md shadow-purple-700/20"
            }">
            <i class="fa-solid fa-user-plus"></i>
            <span>${isFull ? "Full" : "Request Seat / Join Team"}</span>
          </button>
        </div>
      </div>

    </div>
  `;
}

function renderEmptyPoolsState() {
  return `
    <div class="col-span-full bg-white rounded-3xl border border-purple-100 p-10 text-center space-y-3">
      <div class="w-16 h-16 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto text-2xl">
        <i class="fa-solid fa-car-side"></i>
      </div>
      <h3 class="text-lg font-bold text-slate-800">No Active Ride Pools Found</h3>
      <p class="text-xs text-slate-500 max-w-md mx-auto">
        No travelers have posted a ride or boat share matching your filter yet. Be the first to share your booked vehicle and split costs!
      </p>
      <button 
        id="open-post-pool-modal-btn"
        class="mt-2 px-5 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-all shadow-md">
        + Post First Pool Request
      </button>
    </div>
  `;
}
