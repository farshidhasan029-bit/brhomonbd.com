import { t } from "../../utils/i18n.js";

export function renderTravelerLogin(state) {
  const isSignUp = state.travelerAuthMode === "signup";
  const currentLang = state.lang || "both";

  return `
    <div class="max-w-4xl mx-auto my-6 sm:my-10 bg-white rounded-3xl border border-purple-100 shadow-xl shadow-purple-900/5 overflow-hidden grid grid-cols-1 md:grid-cols-12">
      
      <!-- Left Visual / Info Column (5 cols) -->
      <div class="md:col-span-5 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
        <div class="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div class="relative z-10 space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/25 text-purple-200 text-xs font-semibold border border-purple-400/30">
            <i class="fa-solid fa-person-hiking"></i>
            <span>${t("role_traveler", currentLang)} Portal</span>
          </div>

          <h2 class="text-2xl sm:text-3xl font-black leading-tight tracking-tight">
            ${currentLang === "bn" ? "নিরাপদ ও সুন্দর বাংলাদেশ ভ্রমণ" : "Discover Bangladesh With Confidence"}
          </h2>

          <p class="text-xs text-purple-100/80 leading-relaxed font-medium">
            ${currentLang === "bn" ? "হাজারো ভ্রমণকারীর সাথে সাজেকের মেঘ, টাঙ্গুয়ার হাওর এবং বান্দরবানের পাহাড় অন্বেষণ করুন।" : "Join thousands of travelers exploring Sajek clouds, Tanguar wetlands, and Bandarban ridges safely."}
          </p>
        </div>

        <div class="relative z-10 space-y-3 pt-6 border-t border-purple-500/20 my-6">
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-circle-check text-purple-300"></i>
            <span>Verified Eco-Cottages & Houseboats</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-circle-check text-purple-300"></i>
            <span>Multi-modal Chander Gari & Boat Routes</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-circle-check text-purple-300"></i>
            <span>Instant bKash & Nagad Booking Escrow</span>
          </div>
          <div class="flex items-center gap-2.5 text-xs text-purple-100">
            <i class="fa-solid fa-circle-check text-purple-300"></i>
            <span>One-tap Tourist Police 999 SOS Dial</span>
          </div>
        </div>

        <div class="relative z-10 text-[11px] text-purple-300/80 font-medium">
          BhromonBD • Official Tourism Network
        </div>
      </div>

      <!-- Right Form Column (7 cols) -->
      <div class="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 bg-white">
        
        <!-- Header & Toggle Tabs -->
        <div>
          <div class="flex items-center justify-between pb-4 border-b border-purple-100">
            <div>
              <h3 class="text-xl font-extrabold text-slate-900">
                ${isSignUp ? t("auth_create_traveler", currentLang) : t("auth_welcome_traveler", currentLang)}
              </h3>
              <p class="text-xs text-slate-500 mt-0.5 font-medium">
                ${isSignUp ? (currentLang === "bn" ? "ভ্রমণ পরিকল্পনা ও বুকিংয়ের জন্য রেজিস্টার করুন" : "Sign up to plan trips & book stays") : (currentLang === "bn" ? "আপনার ট্রিপ ও বুকিং দেখতে লগইন করুন" : "Enter your credentials to access your trips")}
              </p>
            </div>

            <!-- Switch Sign In / Sign Up -->
            <div class="flex bg-purple-50 p-1 rounded-xl text-xs font-bold border border-purple-100">
              <button 
                id="traveler-toggle-signin" 
                class="px-3 py-1.5 rounded-lg transition-all ${!isSignUp ? "bg-purple-700 text-white shadow-sm" : "text-purple-700 hover:text-purple-900"}">
                ${t("auth_signin_tab", currentLang)}
              </button>
              <button 
                id="traveler-toggle-signup" 
                class="px-3 py-1.5 rounded-lg transition-all ${isSignUp ? "bg-purple-700 text-white shadow-sm" : "text-purple-700 hover:text-purple-900"}">
                ${t("auth_register_tab", currentLang)}
              </button>
            </div>
          </div>

          <!-- Instant Demo Login Button -->
          <div class="mt-4 p-3.5 bg-purple-50/80 border border-purple-200 rounded-2xl flex items-center justify-between gap-3">
            <div class="text-xs text-purple-950">
              <span class="font-bold flex items-center gap-1.5 text-purple-900">
                <i class="fa-solid fa-bolt text-amber-500"></i>
                <span>${t("auth_demo_btn", currentLang)}</span>
              </span>
              <p class="text-[11px] text-purple-700 font-medium">Farhan Karim (Demo Traveler)</p>
            </div>
            <button 
              id="traveler-demo-login-btn"
              class="px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all shrink-0 flex items-center gap-1.5">
              <span>${t("auth_signin_tab", currentLang)}</span>
              <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>
        </div>

        <!-- Form Elements -->
        <div id="traveler-auth-error" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
          <i class="fa-solid fa-triangle-exclamation shrink-0"></i>
          <span id="traveler-auth-error-msg"></span>
        </div>

        <form id="traveler-login-form" class="space-y-4 text-xs">
          ${
            isSignUp
              ? `
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Full Name</label>
                <div class="relative">
                  <i class="fa-regular fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
                  <input 
                    type="text" 
                    id="traveler-name-input"
                    required 
                    placeholder="e.g. Farhan Karim" 
                    class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
                  />
                </div>
              </div>
            `
              : ""
          }

          <div>
            <label class="block font-semibold text-slate-700 mb-1">Bangladeshi Mobile Number or Email</label>
            <div class="relative">
              <i class="fa-solid fa-phone absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
              <input 
                type="text" 
                id="traveler-contact-input"
                required 
                value="${isSignUp ? "" : "+880 1711-234567"}"
                placeholder="+880 17... or email@domain.com" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <div class="flex justify-between items-center mb-1">
              <label class="block font-semibold text-slate-700">Password</label>
              ${
                !isSignUp
                  ? `<a href="javascript:void(0)" class="text-[11px] text-purple-600 font-semibold hover:underline">Forgot password?</a>`
                  : ""
              }
            </div>
            <div class="relative">
              <i class="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400"></i>
              <input 
                type="password" 
                id="traveler-password-input"
                required 
                value="${isSignUp ? "" : "traveler123"}"
                placeholder="••••••••" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          ${
            isSignUp
              ? `
              <div>
                <label class="block font-semibold text-slate-700 mb-1">Home Division</label>
                <select id="traveler-division-select" class="w-full px-3 py-2.5 bg-slate-50 border border-purple-100 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600">
                  <option>Dhaka Division</option>
                  <option>Chattogram Division</option>
                  <option>Sylhet Division</option>
                  <option>Rajshahi Division</option>
                  <option>Khulna Division</option>
                  <option>Barishal Division</option>
                  <option>Rangpur Division</option>
                  <option>Mymensingh Division</option>
                </select>
              </div>
            `
              : ""
          }

          <button 
            type="submit" 
            class="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-purple-600/20 flex items-center justify-center gap-2">
            <i class="fa-solid fa-arrow-right-to-bracket"></i>
            <span>${isSignUp ? "Complete Registration & Enter" : "Sign In to Traveler Dashboard"}</span>
          </button>
        </form>

        <!-- Social Alternative -->
        <div class="pt-4 border-t border-purple-100 space-y-3 text-center">
          <div class="relative flex items-center justify-center">
            <span class="bg-white px-3 text-[11px] text-slate-400 z-10 font-medium">Or continue with</span>
            <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-purple-100"></div></div>
          </div>

          <button 
            id="traveler-google-login-btn"
            class="w-full py-2.5 px-4 rounded-xl border border-purple-200 hover:bg-purple-50 text-xs font-bold text-slate-700 transition-colors flex items-center justify-center gap-2 shadow-sm">
            <i class="fa-brands fa-google text-rose-500"></i>
            <span>Continue with Google</span>
          </button>
        </div>

      </div>

    </div>
  `;
}
