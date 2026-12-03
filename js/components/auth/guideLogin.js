import { t } from "../../utils/i18n.js";

export function renderGuideLogin(state) {
  const isApply = state.guideAuthMode === "apply";
  const currentLang = state.lang || "both";

  return `
    <div class="max-w-4xl mx-auto my-6 sm:my-10 bg-white rounded-3xl border border-purple-100 shadow-xl shadow-purple-900/5 overflow-hidden grid grid-cols-1 md:grid-cols-12">
      
      <!-- Left Visual / Info Column (5 cols) -->
      <div class="md:col-span-5 bg-gradient-to-br from-purple-950 via-indigo-950 to-purple-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
        <div class="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div class="relative z-10 space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/25 text-purple-200 text-xs font-semibold border border-purple-400/30">
            <i class="fa-solid fa-id-badge"></i>
            <span>${t("auth_guide_title", currentLang)}</span>
          </div>

          <h2 class="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
            ${currentLang === "bn" ? "নিরাপদ ও গর্বের সাথে ভ্রমণ পরিচালনা করুন" : "Lead Travelers With Pride & Safety"}
          </h2>

          <p class="text-xs text-purple-100/80 leading-relaxed font-medium">
            ${currentLang === "bn" ? "দেশি ও বিদেশি পর্যটকদের সাথে সরাসরি যুক্ত হোন। ট্যুর বুকিং গ্রহণ করুন এবং নিশ্চিত পেমেন্ট বুঝে নিন।" : "Directly connect with domestic and foreign tourists. Manage tour requests and receive guaranteed payouts."}
          </p>
        </div>

        <div class="relative z-10 space-y-3 pt-6 border-t border-purple-500/20 my-6">
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-shield-halved text-purple-300"></i>
            <span>Tourist Police Accreditation</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-certificate text-purple-300"></i>
            <span>Indigenous & Local Guide Badging</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-money-bill-wave text-purple-300"></i>
            <span>0% Commission • Instant MFS Payouts</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-calendar-check text-purple-300"></i>
            <span>Automated Booking Requests & Calendar</span>
          </div>
        </div>

        <div class="relative z-10 text-[11px] text-purple-300/80 font-medium">
          Official Accreditation • Bangladesh Guide Samity
        </div>
      </div>

      <!-- Right Form Column (7 cols) -->
      <div class="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 bg-white">
        
        <!-- Header & Toggle Tabs -->
        <div>
          <div class="flex items-center justify-between pb-4 border-b border-purple-100">
            <div>
              <h3 class="text-xl font-extrabold text-slate-900">
                ${isApply ? (currentLang === "bn" ? "ট্যুর গাইড হিসেবে আবেদন করুন" : "Apply for Guide Accreditation") : (currentLang === "bn" ? "ট্যুর গাইড লগইন" : "Tour Guide Access")}
              </h3>
              <p class="text-xs text-slate-500 mt-0.5 font-medium">
                ${isApply ? "Submit your NID & Police clearance for verification" : "Sign in to manage incoming tour bookings and earnings"}
              </p>
            </div>

            <!-- Switch Sign In / Apply -->
            <div class="flex bg-purple-50 p-1 rounded-xl text-xs font-bold border border-purple-100">
              <button 
                id="guide-toggle-signin" 
                class="px-3 py-1.5 rounded-lg transition-all ${!isApply ? "bg-purple-700 text-white shadow-sm" : "text-purple-700 hover:text-purple-900"}">
                ${t("auth_signin_tab", currentLang)}
              </button>
              <button 
                id="guide-toggle-apply" 
                class="px-3 py-1.5 rounded-lg transition-all ${isApply ? "bg-purple-700 text-white shadow-sm" : "text-purple-700 hover:text-purple-900"}">
                ${t("auth_register_tab", currentLang)}
              </button>
            </div>
          </div>

          <!-- Instant Demo Guide Login -->
          <div class="mt-4 p-3.5 bg-purple-50/80 border border-purple-200 rounded-2xl flex items-center justify-between gap-3">
            <div class="text-xs text-purple-950">
              <span class="font-bold flex items-center gap-1.5 text-purple-900">
                <i class="fa-solid fa-bolt text-amber-500"></i>
                <span>${t("auth_demo_btn", currentLang)}</span>
              </span>
              <p class="text-[11px] text-purple-700 font-medium">Ripon Bawm (Verified Guide)</p>
            </div>
            <button 
              id="guide-demo-login-btn"
              class="px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all shrink-0 flex items-center gap-1.5">
              <span>${t("auth_signin_tab", currentLang)}</span>
              <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>
        </div>

        <!-- Form Elements -->
        <div id="guide-auth-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
          <i class="fa-solid fa-triangle-exclamation shrink-0"></i>
          <span id="guide-auth-error-msg"></span>
        </div>

        <form id="guide-login-form" class="space-y-4 text-xs">
          ${
            isApply
              ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
                  <input type="text" id="guide-apply-name" required placeholder="e.g. Subrata Chakma" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Primary Base / Region</label>
                  <input type="text" id="guide-apply-location" required placeholder="e.g. Sajek Valley / Bandarban" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">National ID (NID) Number</label>
                  <input type="text" id="guide-apply-nid" required placeholder="10 or 17 digit NID" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Police Clearance / Ref No.</label>
                  <input type="text" id="guide-apply-police" required placeholder="e.g. BP-2024-XXXX" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Mobile Number (bKash registered)</label>
                  <input type="text" id="guide-apply-phone" required placeholder="+880 18..." class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-700 mb-1">Account Password</label>
                  <input type="password" id="guide-apply-password" required placeholder="Min 6 characters" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
                </div>
              </div>

              <div>
                <label class="block font-semibold text-slate-700 mb-1">Indigenous Community / Affiliation (Optional)</label>
                <input type="text" id="guide-apply-indigenous" placeholder="e.g. Bawm, Chakma, Marma, Garo, or Local Resident" class="w-full px-3 py-2 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all" />
              </div>
            `
              : `
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Registered Guide Mobile / License ID</label>
                <div class="relative">
                  <i class="fa-solid fa-address-card absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
                  <input 
                    type="text" 
                    id="guide-contact-input"
                    required 
                    value="+880 1819-897654"
                    placeholder="+880 18... or GD-XXXX" 
                    class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <div class="flex justify-between items-center mb-1">
                  <label class="block font-semibold text-slate-700">Security PIN / Password</label>
                  <a href="javascript:void(0)" class="text-[11px] text-purple-600 font-semibold hover:underline">Forgot PIN?</a>
                </div>
                <div class="relative">
                  <i class="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
                  <input 
                    type="password" 
                    id="guide-password-input"
                    required 
                    value="guide123"
                    placeholder="••••••••" 
                    class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                  />
                </div>
              </div>
            `
          }

          <button 
            type="submit" 
            class="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-purple-600/20 flex items-center justify-center gap-2">
            <i class="fa-solid ${isApply ? "fa-paper-plane" : "fa-arrow-right-to-bracket"}"></i>
            <span>${isApply ? "Submit Accreditation Application" : "Access Guide Dashboard"}</span>
          </button>
        </form>

        <!-- Information notice -->
        <div class="pt-3 border-t border-purple-100 text-center">
          <p class="text-[11px] text-slate-400 font-medium">
            All registered guides are screened with local Upazila police & the Bangladesh Tourist Police command.
          </p>
        </div>

      </div>

    </div>
  `;
}
