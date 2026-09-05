import { guidesData } from "../data/guides.js";
import { formatBDT } from "../utils/formatters.js";

export function renderAdminDashboard(state) {
  const pendingGuides = state.pendingGuidesList || guidesData.filter(g => g.verificationStatus === "pending");
  const activeAdvisories = state.activeAdvisories || [
    {
      id: "adv-1",
      level: "warning",
      title: "Landslide Risk on Bandarban - Thanchi Corridor",
      message: "Continuous moderate rainfall observed. Chander Gari operators advised to reduce speed. Convoy operating on standard timing.",
      timestamp: "Active Today"
    }
  ];

  return `
    <div class="space-y-6">
      
      <!-- Admin Header -->
      <div class="bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-purple-900/40 shadow-xl space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold mb-2">
              <i class="fa-solid fa-shield-halved"></i>
              <span>Platform Operations & Safety Control Center</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">Bangladesh Tourism Administration</h1>
            <p class="text-xs sm:text-sm text-purple-200/80">Moderate guide verification, broadcast emergency weather alerts, and oversee platform bookings.</p>
          </div>

          <div class="flex items-center gap-2">
            <span class="px-3 py-1.5 rounded-xl bg-purple-500/20 border border-purple-400/30 text-xs font-semibold text-purple-200">
              <i class="fa-solid fa-signal mr-1.5 text-emerald-400"></i>Tourist Police Link: Operational
            </span>
          </div>
        </div>

        <!-- Metric KPI Cards -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div class="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div class="text-xs text-purple-200 font-medium">Active Travelers</div>
            <div class="text-2xl font-extrabold text-white mt-1">18,420</div>
            <div class="text-[10px] text-emerald-400 mt-1">▲ 14% this month</div>
          </div>
          <div class="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div class="text-xs text-purple-200 font-medium">Verified Local Guides</div>
            <div class="text-2xl font-extrabold text-emerald-300 mt-1">${128 + (guidesData.length - pendingGuides.length)}</div>
            <div class="text-[10px] text-purple-300 mt-1">${pendingGuides.length} Pending Approval</div>
          </div>
          <div class="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div class="text-xs text-purple-200 font-medium">Verified Stays / Boats</div>
            <div class="text-2xl font-extrabold text-white mt-1">94</div>
            <div class="text-[10px] text-emerald-400 mt-1">Across 18 hill/haor hubs</div>
          </div>
          <div class="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <div class="text-xs text-purple-200 font-medium">Platform Volume</div>
            <div class="text-2xl font-extrabold text-amber-300 mt-1">৳ 4.2M</div>
            <div class="text-[10px] text-purple-200 mt-1">bKash / Nagad Verified</div>
          </div>
        </div>
      </div>

      <!-- Main Operational Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Guide KYC Queue & Broadcast Alert Tool -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Guide Verification & KYC Approval Pipeline -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <div>
                <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-user-shield text-purple-600"></i>
                  <span>Guide KYC & Certification Approval Pipeline</span>
                </h3>
                <p class="text-xs text-slate-500">Review National ID and Tourist Police clearance before public listing</p>
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${pendingGuides.length > 0 ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}">
                ${pendingGuides.length} In Review
              </span>
            </div>

            <div class="space-y-4">
              ${
                pendingGuides.length === 0
                  ? `<div class="py-12 text-center text-xs text-slate-400">
                      <i class="fa-solid fa-circle-check text-emerald-500 text-3xl mb-2"></i>
                      <p>All guide applications have been reviewed and approved!</p>
                    </div>`
                  : pendingGuides.map(guide => renderPendingGuideCard(guide)).join("")
              }
            </div>
          </div>

          <!-- Emergency Advisory Broadcaster Tool -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-bullhorn text-rose-500"></i>
                <span>Broadcast Live Weather / Road Advisory</span>
              </h3>
              <p class="text-xs text-slate-500">Publish urgent traveler advisories that appear immediately as a top banner</p>
            </div>

            <form id="broadcast-advisory-form" class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Advisory Title</label>
                <input 
                  type="text" 
                  id="advisory-title-input" 
                  placeholder="e.g. Flash Flood Advisory — Tanguar Haor Boat Operations Suspended"
                  required
                  class="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Alert Level</label>
                  <select 
                    id="advisory-level-select"
                    class="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white">
                    <option value="warning">Warning (Amber - Weather/Road alert)</option>
                    <option value="critical">Critical Emergency (Red - Convoy suspended/Cyclone)</option>
                    <option value="info">Info Advisory (Blue - Convoy time change)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Affected Area</label>
                  <input 
                    type="text" 
                    id="advisory-area-input" 
                    placeholder="e.g. Bandarban, Sunamganj, Sajek"
                    required
                    class="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Detailed Message</label>
                <textarea 
                  id="advisory-message-input" 
                  rows="2" 
                  placeholder="Provide explicit instructions for travelers, boat owners and checkpoint timings..."
                  required
                  class="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                ></textarea>
              </div>

              <button 
                type="submit"
                class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Publish Broadcast to Webapp</span>
              </button>
            </form>

            <!-- Active Advisories List -->
            <div class="pt-3 border-t border-slate-100 dark:border-slate-700 space-y-2">
              <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Current Active Advisories (${activeAdvisories.length})</span>
              ${activeAdvisories.map(adv => `
                <div class="p-3 rounded-xl border ${
                  adv.level === "critical" ? "border-rose-300 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200" : "border-amber-300 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200"
                } flex items-start justify-between gap-3 text-xs">
                  <div>
                    <div class="font-bold">${adv.title}</div>
                    <div class="text-[11px] opacity-90 mt-0.5">${adv.message}</div>
                  </div>
                  <button 
                    data-dismiss-advisory="${adv.id}"
                    class="text-[11px] font-bold underline hover:opacity-80 shrink-0">
                    Clear
                  </button>
                </div>
              `).join("")}
            </div>

          </div>

        </div>

        <!-- Right Col: Booking Audit & Community Moderation -->
        <div class="space-y-6">
          
          <!-- Recent Transactions Audit -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-receipt text-purple-600"></i>
              <span>Recent Booking Audits</span>
            </h3>

            <div class="space-y-3 text-xs">
              <div class="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1">
                <div class="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>Meghpunji Eco Resort</span>
                  <span class="text-emerald-600">৳ 4,500</span>
                </div>
                <div class="text-[11px] text-slate-500">Traveler: Ashikur R. • bKash: 9X882K1</div>
                <div class="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                  <span>Confirmed</span>
                  <button class="text-purple-600 hover:underline">View Voucher</button>
                </div>
              </div>

              <div class="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1">
                <div class="flex justify-between font-bold text-slate-900 dark:text-white">
                  <span>Haor Bilash Houseboat</span>
                  <span class="text-emerald-600">৳ 7,500</span>
                </div>
                <div class="text-[11px] text-slate-500">Traveler: Zakiul H. • Nagad: 8812739</div>
                <div class="flex justify-between items-center text-[10px] text-slate-400 pt-1">
                  <span>Confirmed</span>
                  <button class="text-purple-600 hover:underline">View Voucher</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Community Q&A Moderation Queue -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-comments text-purple-600"></i>
              <span>Community Moderation</span>
            </h3>

            <div class="space-y-3 text-xs">
              <div class="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                <div class="font-semibold text-slate-800 dark:text-slate-200">
                  "Is the road between Thanchi and Alikadam safe right now?"
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Status: 2 Verified Answers</span>
                  <span class="text-emerald-600 font-bold"><i class="fa-solid fa-circle-check mr-1"></i>Approved</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  `;
}

function renderPendingGuideCard(guide) {
  return `
    <div class="p-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-3">
      <div class="flex items-start gap-3">
        <img src="${guide.avatar}" alt="${guide.name}" class="w-12 h-12 rounded-xl object-cover border border-amber-300" />
        <div class="flex-1 min-w-0">
          <div class="flex items-baseline justify-between">
            <h4 class="font-bold text-sm text-slate-900 dark:text-white">${guide.name}</h4>
            <span class="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">Pending Review</span>
          </div>
          <p class="text-xs text-slate-500"><i class="fa-solid fa-location-dot text-emerald-600 mr-1"></i>${guide.baseLocation}</p>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-3 rounded-lg border border-amber-100 dark:border-amber-900/40 text-xs space-y-1">
        <div class="flex justify-between">
          <span class="text-slate-500">National ID (NID):</span>
          <span class="font-mono text-slate-800 dark:text-slate-200">${guide.nidNumber}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">Police Clearance Status:</span>
          <span class="text-amber-600 font-semibold">${guide.policeClearanceNo}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-slate-500">Requested Daily Rate:</span>
          <span class="font-bold text-emerald-600">${formatBDT(guide.dailyRate)}</span>
        </div>
      </div>

      <div class="flex items-center gap-2 pt-1">
        <button 
          data-approve-guide="${guide.id}"
          class="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1">
          <i class="fa-solid fa-check"></i>
          <span>Approve Credentials</span>
        </button>
        <button 
          data-reject-guide="${guide.id}"
          class="py-1.5 px-3 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-semibold text-xs">
          Reject
        </button>
      </div>
    </div>
  `;
}
