import { t } from "../../utils/i18n.js";

export function renderAdminLogin(state) {
  const currentLang = state.lang || "both";

  return `
    <div class="max-w-md mx-auto my-6 sm:my-12 bg-white rounded-3xl border border-purple-100 shadow-2xl shadow-purple-900/10 overflow-hidden">
      
      <!-- Top Security Banner -->
      <div class="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 p-6 text-white text-center relative">
        <div class="w-14 h-14 rounded-2xl bg-purple-600/30 border border-purple-400/40 text-purple-300 flex items-center justify-center text-2xl mx-auto shadow-inner mb-3">
          <i class="fa-solid fa-shield-halved"></i>
        </div>
        <h2 class="text-xl font-black tracking-tight">${t("admin_portal_title", currentLang)}</h2>
        <p class="text-xs text-purple-200/90 mt-1 font-medium">Bangladesh Tourism Platform Management</p>

        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 text-[10px] font-bold mt-3 border border-purple-400/30">
          <span class="w-1.5 h-1.5 rounded-full bg-purple-300 animate-pulse"></span>
          <span>Security Protocol 2.4 Active</span>
        </div>
      </div>

      <div class="p-6 sm:p-8 space-y-5 bg-white">
        
        <!-- Instant Demo Admin Login -->
        <div class="p-3.5 bg-purple-50 border border-purple-200 rounded-2xl flex items-center justify-between gap-3">
          <div class="text-xs text-purple-950">
            <span class="font-bold flex items-center gap-1.5 text-purple-900">
              <i class="fa-solid fa-bolt text-amber-500"></i>
              <span>${t("auth_demo_btn", currentLang)}</span>
            </span>
            <p class="text-[11px] text-purple-700 font-medium">SuperAdmin Operations</p>
          </div>
          <button 
            id="admin-demo-login-btn"
            class="px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all shrink-0 flex items-center gap-1.5">
            <span>${t("auth_signin_tab", currentLang)}</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>

        <!-- Error Alert -->
        <div id="admin-auth-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
          <i class="fa-solid fa-triangle-exclamation shrink-0"></i>
          <span id="admin-auth-error-msg"></span>
        </div>

        <!-- Login Form -->
        <form id="admin-login-form" class="space-y-4 text-xs">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Official Staff Email / Badge ID</label>
            <div class="relative">
              <i class="fa-solid fa-user-shield absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
              <input 
                type="text" 
                id="admin-email-input"
                required 
                value="ops@bhromonbd.gov.bd"
                placeholder="officer@bhromonbd.gov.bd" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label class="block font-semibold text-slate-700 mb-1">Master Passkey</label>
            <div class="relative">
              <i class="fa-solid fa-key absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
              <input 
                type="password" 
                id="admin-password-input"
                required 
                value="admin2026"
                placeholder="••••••••••••" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label class="block font-semibold text-slate-700 mb-1">Two-Factor Authenticator Code (2FA)</label>
            <div class="relative">
              <i class="fa-solid fa-mobile-screen-button absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
              <input 
                type="text" 
                id="admin-2fa-input"
                required 
                value="729104"
                placeholder="6-digit code" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 font-mono tracking-widest text-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            class="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-purple-600/20 flex items-center justify-center gap-2">
            <i class="fa-solid fa-lock-open"></i>
            <span>Authenticate & Access Control Center</span>
          </button>
        </form>

        <div class="p-3 rounded-xl bg-purple-50/60 border border-purple-100 text-[11px] text-purple-800 text-center leading-relaxed font-medium">
          <i class="fa-solid fa-circle-exclamation text-purple-600 mr-1"></i>
          Restricted access for certified platform moderators and Tourist Police dispatchers.
        </div>

      </div>

    </div>
  `;
}
