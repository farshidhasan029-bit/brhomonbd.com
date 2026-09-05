import { guidesData } from "../data/guides.js";
import { formatBDT, renderStarRating } from "../utils/formatters.js";

export function renderGuideDashboard(state) {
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
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        <div class="flex items-center gap-5">
          <div class="relative">
            <img 
              src="${guide.avatar}" 
              alt="${guide.name}" 
              class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-emerald-500 shadow-md"
            />
            <span class="absolute -bottom-1 -right-1 bg-emerald-600 text-white rounded-full px-1.5 py-0.5 text-[10px] font-bold">
              <i class="fa-solid fa-check"></i>
            </span>
          </div>

          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">${guide.name}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Verified Local Guide
              </span>
            </div>

            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <i class="fa-solid fa-location-dot text-emerald-600 mr-1"></i>${guide.baseLocation}
            </p>

            <div class="flex items-center gap-3 pt-1 text-xs text-slate-600 dark:text-slate-300">
              ${renderStarRating(guide.rating)}
              <span>•</span>
              <span class="font-semibold">${guide.completedTours} Tours Completed</span>
              <span>•</span>
              <span class="text-emerald-600 font-bold">${formatBDT(guide.dailyRate)} / day</span>
            </div>
          </div>
        </div>

        <!-- Availability Toggle & Switch Profile -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div>
            <div class="text-xs font-bold text-slate-800 dark:text-slate-200">Current Status</div>
            <div class="text-[11px] text-slate-500">Visible to travelers searching this zone</div>
          </div>

          <button 
            id="toggle-guide-availability-btn"
            class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              guide.availabilityStatus === "Available"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
            }">
            <i class="fa-solid fa-circle text-[9px] mr-1.5 ${guide.availabilityStatus === "Available" ? "text-emerald-300" : "text-slate-400"}"></i>
            <span>${guide.availabilityStatus}</span>
          </button>
        </div>

      </div>

      <!-- KYC Credentials Banner -->
      <div class="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-id-card-clip text-emerald-400 text-lg"></i>
            <span class="font-bold text-sm">Bangladesh Tourist Police & Administration KYC Verification</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Status: Fully Verified & Certified
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs">
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-emerald-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>National ID Card (NID)</div>
            <div class="text-slate-300 text-[11px] font-mono mt-1">${guide.nidNumber} (Verified)</div>
          </div>
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-emerald-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Police Clearance Clearance</div>
            <div class="text-slate-300 text-[11px] font-mono mt-1">${guide.policeClearanceNo}</div>
          </div>
          <div class="bg-white/5 p-3 rounded-xl border border-white/10">
            <div class="text-emerald-300 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Indigenous Residency</div>
            <div class="text-slate-300 text-[11px] mt-1">Bawm Community Headman Certified</div>
          </div>
        </div>
      </div>

      <!-- Main Columns: Booking Requests & Earnings -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Incoming Requests & Confirmed Tours -->
        <div class="lg:col-span-2 space-y-6">
          
          <!-- Incoming Tour Hire Requests -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <div>
                <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-bell-concierge text-emerald-600"></i>
                  <span>Incoming Traveler Hire Requests</span>
                </h3>
                <p class="text-xs text-slate-500">Travelers requesting your guiding services</p>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-xs font-bold">
                ${incomingRequests.length} Pending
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
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
              <i class="fa-solid fa-calendar-days text-teal-600"></i>
              <span>Confirmed Upcoming Tours</span>
            </h3>

            <div class="space-y-3">
              ${confirmedTours.map(t => renderConfirmedTour(t)).join("")}
            </div>
          </div>

        </div>

        <!-- Right Col: Financials, Daily Rate & Packages -->
        <div class="space-y-6">
          
          <!-- Earnings & Payout Card -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-wallet text-emerald-600"></i>
              <span>Earnings & Payouts</span>
            </h3>

            <div class="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl space-y-3 border border-slate-100 dark:border-slate-800">
              <div>
                <span class="text-xs text-slate-500 uppercase font-semibold">Available for Payout</span>
                <div class="text-2xl font-black text-emerald-600 dark:text-emerald-400">৳ 18,500</div>
              </div>

              <div class="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>Total Earned (This Month)</span>
                <span class="font-bold">৳ 48,000</span>
              </div>
            </div>

            <!-- Instant Payout Trigger -->
            <button 
              id="guide-payout-btn"
              class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2">
              <i class="fa-solid fa-money-bill-transfer"></i>
              <span>Withdraw to bKash / Nagad</span>
            </button>
            <p class="text-[11px] text-center text-slate-400">Processed within 2 business hours to registered MFS</p>
          </div>

          <!-- Tour Packages & Daily Rate Card -->
          <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
              <h3 class="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-box-archive text-emerald-600"></i>
                <span>My Tour Packages</span>
              </h3>
              <button 
                id="add-package-btn" 
                class="text-xs font-bold text-emerald-600 hover:underline">
                + Add New
              </button>
            </div>

            <div class="space-y-3">
              ${guide.packageOfferings.map(pkg => `
                <div class="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div class="flex justify-between items-start">
                    <h4 class="font-bold text-xs text-slate-900 dark:text-white">${pkg.title}</h4>
                    <span class="text-xs font-bold text-emerald-600">${formatBDT(pkg.price)}</span>
                  </div>
                  <div class="text-[11px] text-slate-500"><i class="fa-regular fa-clock mr-1"></i>${pkg.duration}</div>
                  <div class="flex flex-wrap gap-1 mt-1">
                    ${pkg.includes.map(inc => `
                      <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-700 dark:text-slate-300">${inc}</span>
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
    <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 space-y-3">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-700/60 pb-2">
        <div>
          <span class="font-bold text-sm text-slate-900 dark:text-white">${req.travelerName}</span>
          <span class="text-xs text-slate-500">• Group of ${req.groupSize} Travelers</span>
        </div>
        <div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
          Offered: ${formatBDT(req.totalOffered)}
        </div>
      </div>

      <div class="text-xs text-slate-600 dark:text-slate-300 space-y-1">
        <div><i class="fa-solid fa-map-pin text-emerald-600 mr-1.5"></i><span class="font-medium">Destination:</span> ${req.destination}</div>
        <div><i class="fa-regular fa-calendar text-emerald-600 mr-1.5"></i><span class="font-medium">Dates:</span> ${req.dates}</div>
        <p class="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300 mt-2">
          "${req.notes}"
        </p>
      </div>

      <div class="flex items-center gap-2 pt-2">
        <button 
          data-accept-request="${req.id}"
          class="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
          Accept Booking
        </button>
        <button 
          data-counter-request="${req.id}"
          class="py-1.5 px-3 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 text-xs font-semibold">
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
    <div class="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
      <div class="flex justify-between items-start">
        <div>
          <h4 class="font-bold text-sm text-slate-900 dark:text-white">${tour.destination}</h4>
          <p class="text-xs text-slate-500">Lead Traveler: <span class="font-semibold text-slate-700 dark:text-slate-300">${tour.travelerName}</span> (${tour.pax} Guests)</p>
        </div>
        <span class="text-xs font-bold text-emerald-600">${formatBDT(tour.amount)}</span>
      </div>

      <div class="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
        <div><i class="fa-regular fa-clock text-emerald-600 mr-1.5"></i>Meetup: <span class="font-semibold">${tour.dates}</span></div>
        <div><i class="fa-solid fa-location-arrow text-emerald-600 mr-1.5"></i>Point: <span class="font-semibold">${tour.meetupPoint}</span></div>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-emerald-200/60 dark:border-emerald-900/60 text-xs">
        <a href="tel:${tour.phone}" class="text-emerald-700 dark:text-emerald-300 font-bold hover:underline flex items-center gap-1">
          <i class="fa-solid fa-phone"></i>
          <span>Call Traveler (${tour.phone})</span>
        </a>
        <span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded">
          ${tour.paymentStatus}
        </span>
      </div>
    </div>
  `;
}
