import { t } from "../utils/i18n.js";

export function renderNavbar(state) {
  const currentRole = state.currentRole || "traveler";
  const currentUser = state.auth ? state.auth[currentRole] : null;
  const activeTab = state.travelerTab || "destinations";
  const bookingsCount = (state.userBookings || []).length;
  const currentLang = state.lang || "both";
  const isDbConnected = state.dbConnected !== false;

  return `
    <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-purple-100/80 shadow-[0_2px_16px_rgba(109,40,217,0.04)] transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          <!-- Logo & Platform Name -->
          <div class="flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0" id="brand-logo-btn">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-purple-700 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-600/30 ring-2 ring-purple-300/30">
              <i class="fa-solid fa-compass text-lg sm:text-xl"></i>
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <span class="font-black text-base sm:text-lg text-slate-900 tracking-tight">Bhromon<span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-indigo-600">BD</span></span>
                <span class="text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded-md border border-purple-200 font-mono">${t("brand_badge", currentLang)}</span>
              </div>
              <p class="text-[11px] text-slate-500 hidden lg:block font-medium">${t("brand_tagline", currentLang)}</p>
            </div>
          </div>

          <!-- Role / Dashboard Switcher Pills -->
          <div class="flex items-center bg-purple-100/50 backdrop-blur-sm p-1 rounded-2xl border border-purple-200/60 shadow-inner shrink-0">
            <button 
              id="role-traveler-btn" 
              class="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === "traveler"
                  ? "bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-md shadow-purple-700/25"
                  : "text-slate-600 hover:text-purple-900 hover:bg-white/80"
              }">
              <i class="fa-solid fa-person-hiking"></i>
              <span class="hidden md:inline">${t("role_traveler", currentLang)}</span>
              <span class="md:hidden">${t("role_traveler_short", currentLang)}</span>
            </button>

            <button 
              id="role-guide-btn" 
              class="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === "guide"
                  ? "bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-md shadow-purple-700/25"
                  : "text-slate-600 hover:text-purple-900 hover:bg-white/80"
              }">
              <i class="fa-solid fa-map-location-dot"></i>
              <span class="hidden md:inline">${t("role_guide", currentLang)}</span>
              <span class="md:hidden">${t("role_guide_short", currentLang)}</span>
            </button>

            <button 
              id="role-admin-btn" 
              class="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === "admin"
                  ? "bg-gradient-to-r from-purple-700 to-indigo-600 text-white shadow-md shadow-purple-700/25"
                  : "text-slate-600 hover:text-purple-900 hover:bg-white/80"
              }">
              <i class="fa-solid fa-shield-halved"></i>
              <span class="hidden md:inline">${t("role_admin", currentLang)}</span>
              <span class="md:hidden">${t("role_admin_short", currentLang)}</span>
            </button>
          </div>

          <!-- Right Side Actions: DB Badge + Language Switcher + User Session Pill + SOS Trigger -->
          <div class="flex items-center gap-2 sm:gap-3 shrink-0">
            
            <!-- Database Live Status Pill -->
            <div id="db-status-badge" class="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
              isDbConnected 
                ? "bg-emerald-50 text-emerald-800 border-emerald-200" 
                : "bg-amber-50 text-amber-800 border-amber-200"
            }" title="${isDbConnected ? "SQLite Database Connected & Active" : "Connecting to Database..."}">
              <span class="w-1.5 h-1.5 rounded-full ${isDbConnected ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}"></span>
              <span class="font-mono text-[10px]"><i class="fa-solid fa-database mr-1 text-[9px]"></i>${isDbConnected ? "SQLite DB" : "DB Offline"}</span>
            </div>

            <!-- Interactive 3-Way Language Switcher -->
            <div class="flex items-center bg-purple-100/60 p-0.5 rounded-xl border border-purple-200/80 shadow-inner">
              <button 
                data-lang-select="both"
                title="Bilingual Mode / উভয় ভাষা"
                class="px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                  currentLang === "both"
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-purple-900"
                }">
                Both/উভয়
              </button>

              <button 
                data-lang-select="bn"
                title="শুধু বাংলা"
                class="px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                  currentLang === "bn"
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-purple-900"
                }">
                বাংলা
              </button>

              <button 
                data-lang-select="en"
                title="English Only"
                class="px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                  currentLang === "en"
                    ? "bg-white text-purple-900 shadow-sm"
                    : "text-slate-600 hover:text-purple-900"
                }">
                EN
              </button>
            </div>

            <!-- User Session Status Pill -->
            ${
              currentUser
                ? `
              <div class="flex items-center gap-2 bg-white py-1 px-2 sm:px-3 rounded-xl border border-purple-200 shadow-sm">
                <img 
                  src="${currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"}" 
                  alt="${currentUser.name}" 
                  class="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border-2 border-purple-500 shrink-0" 
                />
                <div class="hidden sm:block text-left leading-tight">
                  <div class="text-xs font-bold text-slate-800 truncate max-w-[110px]">${currentUser.name}</div>
                  <div class="text-[10px] text-purple-600 capitalize font-semibold">${currentUser.role || currentRole}</div>
                </div>
                <button 
                  id="nav-logout-btn" 
                  title="${t("logout", currentLang)}"
                  class="ml-1 text-slate-400 hover:text-rose-600 p-1 text-xs transition-colors">
                  <i class="fa-solid fa-arrow-right-from-bracket"></i>
                </button>
              </div>
            `
                : `
              <div class="hidden sm:flex items-center gap-1.5 text-xs text-purple-700 font-bold bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-200 shadow-sm">
                <i class="fa-solid fa-lock text-[10px] text-purple-500"></i>
                <span>${t("sign_in_required", currentLang)}</span>
              </div>
            `
            }

            <!-- Quick SOS Button -->
            <button 
              id="quick-sos-btn"
              class="group relative inline-flex items-center gap-1.5 sm:gap-2 bg-white text-rose-600 border border-rose-200 hover:border-rose-400 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold hover:bg-rose-50 transition-all shadow-sm">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <i class="fa-solid fa-phone-volume text-rose-500"></i>
              <span class="font-extrabold">${t("quick_sos", currentLang)}</span>
            </button>

          </div>

        </div>
      </div>
    </header>

    <!-- Mobile-First Floating Bottom Navigation Bar (Visible on mobile/tablets) -->
    ${
      currentRole === "traveler"
        ? `
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-xl border-t border-purple-200/70 py-2 px-3 flex items-center justify-around shadow-[0_-8px_30px_rgba(109,40,217,0.12)]">
        <button 
          data-traveler-tab="destinations"
          class="flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
            activeTab === "destinations" ? "text-purple-700" : "text-slate-500 hover:text-slate-800"
          }">
          <i class="fa-solid fa-compass text-base ${activeTab === "destinations" ? "text-purple-700" : "text-slate-400"}"></i>
          <span>${t("nav_explore", currentLang)}</span>
        </button>

        <button 
          data-traveler-tab="routes"
          class="flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
            activeTab === "routes" ? "text-purple-700" : "text-slate-500 hover:text-slate-800"
          }">
          <i class="fa-solid fa-route text-base ${activeTab === "routes" ? "text-purple-700" : "text-slate-400"}"></i>
          <span>${t("nav_routes", currentLang)}</span>
        </button>

        <button 
          data-traveler-tab="pool"
          class="flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
            activeTab === "pool" ? "text-purple-700" : "text-slate-500 hover:text-slate-800"
          }">
          <i class="fa-solid fa-van-shuttle text-base ${activeTab === "pool" ? "text-purple-700" : "text-slate-400"}"></i>
          <span>${t("nav_pool", currentLang)}</span>
        </button>

        <button 
          data-traveler-tab="toolkit"
          class="flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
            activeTab === "toolkit" ? "text-purple-700" : "text-slate-500 hover:text-slate-800"
          }">
          <i class="fa-solid fa-toolbox text-base ${activeTab === "toolkit" ? "text-purple-700" : "text-slate-400"}"></i>
          <span>${t("nav_toolkit", currentLang)}</span>
        </button>

        <button 
          data-traveler-tab="my-trips"
          class="relative flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
            activeTab === "my-trips" ? "text-purple-700" : "text-slate-500 hover:text-slate-800"
          }">
          ${
            bookingsCount > 0
              ? `<span class="absolute top-0 right-1 w-4 h-4 bg-purple-700 text-white rounded-full flex items-center justify-center text-[9px] font-extrabold">${bookingsCount}</span>`
              : ""
          }
          <i class="fa-solid fa-suitcase-rolling text-base ${activeTab === "my-trips" ? "text-purple-700" : "text-slate-400"}"></i>
          <span>${t("nav_trips", currentLang)}</span>
        </button>
      </nav>
    `
        : ""
    }
  `;
}
