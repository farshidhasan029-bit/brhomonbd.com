import { guidesData } from "../data/guides.js";
import { formatBDT, renderStarRating } from "../utils/formatters.js";
import { t, tNumber } from "../utils/i18n.js";

export function renderGuideDashboard(state) {
  const currentLang = state.lang || "both";
  // Let's use Ripon Bawm as the primary logged-in guide profile for this dashboard
  const guide = state.activeGuideProfile || guidesData[0];
  const incomingRequests = state.guideIncomingRequests || [
    {
      id: "req-201",
      travelerName: "Tanvir Anam",
      destination: "Keokradong Summit & Boga Lake",
      dates: "Oct 14 - Oct 16, 2026",
      groupSize: 4,
      totalOffered: 4500,
      notes: "Need guidance with Ruma Army checkpost formalities and homestay booking at Darjeeling Para.",
      status: "pending"
    },
    {
      id: "req-202",
      travelerName: "Sarah Jenkins",
      destination: "Nafakhum Deep Forest Trek",
      dates: "Nov 02 - Nov 04, 2026",
      groupSize: 2,
      totalOffered: 3800,
      notes: "Foreign passport holders. Need help with Deputy Commissioner permit coordination in Bandarban.",
      status: "pending"
    }
  ];

  const confirmedTours = state.guideConfirmedTours || [
    {
      id: "tour-101",
      travelerName: "Rafiqul Islam",
      destination: "Boga Lake & Keokradong",
      dates: "Tomorrow (07:00 AM)",
      phone: "+880 1711-223344",
      meetupPoint: "Ruma Bazar Jeep Ghat, Bandarban",
      pax: 6,
      amount: 5000,
      paymentStatus: "Advance Paid (bKash)"
    }
  ];

  return `
    <div class="space-y-6">
      
      <!-- Top Guide KYC & Profile Card -->
      <div class="bg-white bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 border-purple-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        <div class="flex items-center gap-5">
          <div class="relative">
            <img 
              src="${guide.avatar}" 
              alt="${guide.name}" 
              class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-purple-500 shadow-md"
            />
            <span class="absolute -bottom-1 -right-1 bg-purple-700 text-white rounded-full px-1.5 py-0.5 text-[10px] font-bold">
              <i class="fa-solid fa-check"></i>
            </span>
          </div>

          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-bold text-slate-900 text-slate-900">${guide.name}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-900">
                ${t("guide_status_verified", currentLang)}
              </span>
            </div>

            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <i class="fa-solid fa-location-dot text-purple-700 mr-1"></i>${guide.baseLocation}
            </p>

            <div class="flex items-center gap-3 pt-1 text-xs text-slate-600 text-slate-600">
              ${renderStarRating(guide.rating)}
              <span>•</span>
              <span class="font-semibold">${tNumber(guide.completedTours, currentLang)} ${currentLang === "bn" ? "টি ট্রিপ সম্পন্ন" : "Tours Completed"}</span>
              <span>•</span>
              <span class="text-purple-700 font-bold">${formatBDT(guide.dailyRate)} ${t("guides_daily_rate", currentLang)}</span>
            </div>
          </div>
        </div>

        <!-- Availability Toggle & Switch Profile -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-purple-50/30 bg-purple-50/40/60 p-4 rounded-2xl border border-purple-100/60 dark:border-slate-800">
          <div>
            <div class="text-xs font-bold text-slate-800 text-slate-800">${t("guide_available_toggle", currentLang)}</div>
            <div class="text-[11px] text-slate-500">Visible to travelers searching this zone</div>
          </div>

          <button 
            id="toggle-guide-availability-btn"
            class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              guide.availabilityStatus === "Available"
                ? "bg-purple-700 text-white shadow-sm"
                : "bg-slate-300 dark:bg-slate-700 text-slate-700 text-slate-800"
            }">
            <i class="fa-solid fa-circle text-[9px] mr-1.5 ${guide.availabilityStatus === "Available" ? "text-purple-300" : "text-slate-400"}"></i>
            <span>${guide.availabilityStatus === "Available" ? (currentLang === "bn" ? "প্রস্তুত (Available)" : "Available") : "Busy"}</span>
          </button>
        </div>

      </div>

      <!-- KYC Credentials Banner -->
      <div class="bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white rounded-2xl p-5 shadow-sm space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-id-card-clip text-purple-600 text-lg"></i>
            <span class="font-bold text-sm">Bangladesh Tourist Police & Administration KYC Verification</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">
            Status: Fully Verified & Certified
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs">
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-purple-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>National ID Card (NID)</div>
            <div class="text-slate-300 text-[11px] font-mono mt-1">${guide.nidNumber} (Verified)</div>
          </div>
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-purple-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Police Clearance Clearance</div>
            <div class="text-slate-300 text-[11px] font-mono mt-1">${guide.policeClearanceNo}</div>
          </div>
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-purple-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Indigenous Residency</div>
            <div class="text-slate-300 text-[11px] mt-1">Bawm Community Headman Certified</div>
          </div>
        </div>
      </div>

      <!-- Main Columns: Booking Requests & Earnings -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Incoming Requests & Confirmed Tours -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Incoming Tour Hire Requests -->
          <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-purple-100/60 border-purple-100 pb-3">
              <div>
                <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
                  <i class="fa-solid fa-bell-concierge text-purple-700"></i>
                  <span>${t("guide_req_heading", currentLang)}</span>
                </h3>
                <p class="text-xs text-slate-500">Travelers requesting your guiding services</p>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                ${tNumber(incomingRequests.length, currentLang)} Pending
              </span>
            </div>

            <div class="space-y-4">
              ${
                incomingRequests.length === 0
                  ? `<div class="py-8 text-center text-xs text-slate-400">No new incoming requests right now.</div>`
                  : incomingRequests.map(req => renderRequestCard(req)).join("")
              }
            </div>
          </div>

          <!-- Confirmed Upcoming Tours -->
          <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2 border-b border-purple-100/60 border-purple-100 pb-3">
              <i class="fa-solid fa-calendar-days text-purple-700"></i>
              <span>${t("guide_confirmed_heading", currentLang)}</span>
            </h3>

            <div class="space-y-3">
              ${confirmedTours.map(t => renderConfirmedTour(t)).join("")}
            </div>
          </div>

        </div>

        <!-- Right Col: Financials, Daily Rate & Packages -->
        <div class="space-y-6">
          
          <!-- Earnings & Payout Card -->
          <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
              <i class="fa-solid fa-wallet text-purple-700"></i>
              <span>Earnings & Payouts</span>
            </h3>

            <div class="bg-purple-50/30 bg-purple-50/40/60 p-4 rounded-xl space-y-3 border border-purple-100/60 dark:border-slate-800">
              <div>
                <span class="text-xs text-slate-500 uppercase font-semibold">Available for Payout</span>
                <div class="text-2xl font-black text-purple-700 dark:text-purple-600">৳ 18,500</div>
              </div>

              <div class="pt-2 border-t border-purple-100 border-purple-100 flex justify-between text-xs text-slate-600 text-slate-600">
                <span>Total Earned (This Month)</span>
                <span class="font-bold">৳ 48,000</span>
              </div>
            </div>

            <!-- Instant Payout Trigger -->
            <button 
              id="guide-payout-btn"
              class="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2">
              <i class="fa-solid fa-money-bill-transfer"></i>
              <span>Withdraw to bKash / Nagad</span>
            </button>
            <p class="text-[11px] text-center text-slate-400">Processed within 2 business hours to registered MFS</p>
          </div>

          <!-- Tour Packages & Daily Rate Card -->
          <div class="bg-white bg-white rounded-2xl p-6 border border-purple-100 border-purple-100 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-purple-100/60 border-purple-100 pb-3">
              <h3 class="font-bold text-base text-slate-900 text-slate-900 flex items-center gap-2">
                <i class="fa-solid fa-box-archive text-purple-700"></i>
                <span>My Tour Packages</span>
              </h3>
              <button 
                id="add-package-btn" 
                class="text-xs font-bold text-purple-700 hover:underline">
                + Add New
              </button>
            </div>

            <div class="space-y-3">
              ${guide.packageOfferings.map(pkg => `
                <div class="p-3 bg-purple-50/30 bg-purple-50/40/60 rounded-xl border border-purple-100/60 dark:border-slate-800 space-y-1.5">
                  <div class="flex justify-between items-start">
                    <h4 class="font-bold text-xs text-slate-900 text-slate-900">${pkg.title}</h4>
                    <span class="text-xs font-bold text-purple-700">${formatBDT(pkg.price)}</span>
                  </div>
                  <div class="text-[11px] text-slate-500"><i class="fa-regular fa-clock mr-1"></i>${pkg.duration}</div>
                  <div class="flex flex-wrap gap-1 mt-1">
                    ${pkg.includes.map(inc => `
                      <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-700 text-slate-600">${inc}</span>
                    `).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

        </div>

      </div>

    </div>
  `;
}

function renderRequestCard(req) {
  return `
    <div class="p-4 rounded-xl border border-purple-100 border-purple-100 bg-purple-50/30/50 bg-purple-50/40/30 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-100/60 border-purple-100/60 pb-2">
        <div>
          <span class="font-bold text-sm text-slate-900 text-slate-900">${req.travelerName}</span>
          <span class="text-xs text-slate-500">• Group of ${req.groupSize} Travelers</span>
        </div>
        <div class="text-sm font-extrabold text-purple-700 dark:text-purple-600">
          Offered: ${formatBDT(req.totalOffered)}
        </div>
      </div>

      <div class="text-xs text-slate-600 text-slate-600 space-y-1">
        <div><i class="fa-solid fa-map-pin text-purple-700 mr-1.5"></i><span class="font-medium">Destination:</span> ${req.destination}</div>
        <div><i class="fa-regular fa-calendar text-purple-700 mr-1.5"></i><span class="font-medium">Dates:</span> ${req.dates}</div>
        <p class="bg-white bg-white p-2.5 rounded-lg border border-purple-100/60 border-purple-100 text-[11px] text-slate-600 text-slate-600 mt-2">
          "${req.notes}"
        </p>
      </div>

      <div class="flex items-center gap-2 pt-2">
        <button 
          data-accept-request="${req.id}"
          class="flex-1 py-1.5 px-3 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors">
          Accept Booking
        </button>
        <button 
          data-counter-request="${req.id}"
          class="py-1.5 px-3 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 text-slate-800 text-xs font-semibold">
          Counter Quote
        </button>
        <button 
          data-decline-request="${req.id}"
          class="py-1.5 px-3 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-xs font-semibold">
          Decline
        </button>
      </div>
    </div>
  `;
}

function renderConfirmedTour(tour) {
  return `
    <div class="p-4 rounded-xl border border-purple-200 dark:border-emerald-900/60 bg-purple-50/40 dark:bg-emerald-950/20 space-y-2">
      <div class="flex justify-between items-start">
        <div>
          <h4 class="font-bold text-sm text-slate-900 text-slate-900">${tour.destination}</h4>
          <p class="text-xs text-slate-500">Lead Traveler: <span class="font-semibold text-slate-700 text-slate-600">${tour.travelerName}</span> (${tour.pax} Guests)</p>
        </div>
        <span class="text-xs font-bold text-purple-700">${formatBDT(tour.amount)}</span>
      </div>

      <div class="text-xs text-slate-600 text-slate-600 space-y-0.5">
        <div><i class="fa-regular fa-clock text-purple-700 mr-1.5"></i>Meetup: <span class="font-semibold">${tour.dates}</span></div>
        <div><i class="fa-solid fa-location-arrow text-purple-700 mr-1.5"></i>Point: <span class="font-semibold">${tour.meetupPoint}</span></div>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-purple-200/60 dark:border-emerald-900/60 text-xs">
        <a href="tel:${tour.phone}" class="text-purple-800 dark:text-purple-300 font-bold hover:underline flex items-center gap-1">
          <i class="fa-solid fa-phone"></i>
          <span>Call Traveler (${tour.phone})</span>
        </a>
        <span class="text-[11px] font-semibold text-purple-800 dark:text-purple-300 bg-purple-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded">
          ${tour.paymentStatus}
        </span>
      </div>
    </div>
  `;
}
