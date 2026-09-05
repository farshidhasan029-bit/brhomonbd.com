export function renderNavbar(currentRole, onRoleChange, onEmergencyClick) {
  return `
    <header class="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          
          <!-- Logo & Platform Name -->
          <div class="flex items-center gap-3 cursor-pointer" id="brand-logo-btn">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-600/20">
              <i class="fa-solid fa-compass text-xl"></i>
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <span class="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Bhromon<span class="text-emerald-600 dark:text-emerald-400">BD</span></span>
                <span class="text-[10px] font-semibold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded">ভ্রমণ</span>
              </div>
              <p class="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">Bangladesh Travel & Community Network</p>
            </div>
          </div>

          <!-- Role / Dashboard Switcher Pills -->
          <div class="flex items-center bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60 shadow-inner">
            <button 
              id="role-traveler-btn" 
              class="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                currentRole === "traveler"
                  ? "bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }">
              <i class="fa-solid fa-person-hiking"></i>
              <span class="hidden md:inline">Traveler</span>
              <span class="md:hidden">User</span>
            </button>

            <button 
              id="role-guide-btn" 
              class="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                currentRole === "guide"
                  ? "bg-white dark:bg-slate-700 text-emerald-700 dark:text-emerald-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }">
              <i class="fa-solid fa-map-location-dot"></i>
              <span class="hidden md:inline">Tour Guide</span>
              <span class="md:hidden">Guide</span>
            </button>

            <button 
              id="role-admin-btn" 
              class="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                currentRole === "admin"
                  ? "bg-white dark:bg-slate-700 text-purple-700 dark:text-purple-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }">
              <i class="fa-solid fa-shield-halved"></i>
              <span class="hidden md:inline">Admin</span>
              <span class="md:hidden">Admin</span>
            </button>
          </div>

          <!-- Quick Action Buttons: SOS & Language -->
          <div class="flex items-center gap-2 sm:gap-3">
            <button 
              id="quick-sos-btn"
              class="group relative inline-flex items-center gap-2 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold hover:bg-rose-600 hover:text-white dark:hover:bg-rose-600 dark:hover:text-white transition-all shadow-sm">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <i class="fa-solid fa-phone-volume"></i>
              <span class="font-bold">SOS 999</span>
            </button>

            <div class="hidden lg:flex items-center text-xs font-medium text-slate-500 border-l border-slate-200 dark:border-slate-800 pl-3">
              <span class="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">BD Standard Time</span>
            </div>
          </div>

        </div>
      </div>
    </header>
  `;
}
