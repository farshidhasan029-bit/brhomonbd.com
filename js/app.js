import { renderNavbar } from "./components/navbar.js";
import { renderTravelerDashboard } from "./components/travelerDashboard.js";
import { renderGuideDashboard } from "./components/guideDashboard.js";
import { renderAdminDashboard } from "./components/adminDashboard.js";
import { destinationsData } from "./data/destinations.js";
import { staysData } from "./data/stays.js";
import { guidesData } from "./data/guides.js";
import { communityData } from "./data/community.js";
import { emergencyData } from "./data/emergency.js";
import { formatBDT, showToast } from "./utils/formatters.js";

// App Initial State Store with LocalStorage hydration
const INITIAL_STATE = {
  currentRole: "traveler", // "traveler" | "guide" | "admin"
  travelerTab: "destinations",
  selectedDivision: "All",
  searchQuery: "",
  selectedRouteId: "dhaka-to-sajek",
  userBookings: [
    {
      id: "bk-001",
      type: "stay",
      title: "Meghpunji Eco Resort (Sajek)",
      amount: 4500,
      date: "24 Oct 2026",
      guests: 2,
      location: "Ruilui Para, Sajek Valley",
      trxId: "BKASH-89X72P"
    }
  ],
  activeAdvisories: [
    {
      id: "adv-1",
      level: "warning",
      title: "Landslide Risk on Bandarban - Thanchi Corridor",
      message: "Continuous moderate rainfall observed. Chander Gari operators advised to reduce speed. Convoy operating on standard timing.",
      timestamp: "Active Today"
    }
  ],
  pendingGuidesList: guidesData.filter(g => g.verificationStatus === "pending")
};

class BhromonApp {
  constructor() {
    this.state = this.loadState();
    this.init();
  }

  loadState() {
    try {
      const saved = localStorage.getItem("bhromon_app_state");
      if (saved) {
        return { ...INITIAL_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Could not load stored state", e);
    }
    return { ...INITIAL_STATE };
  }

  saveState() {
    try {
      localStorage.setItem("bhromon_app_state", JSON.stringify(this.state));
    } catch (e) {
      console.warn("Could not save state", e);
    }
  }

  setState(partialState) {
    this.state = { ...this.state, ...partialState };
    this.saveState();
    this.render();
  }

  init() {
    this.render();
    this.attachGlobalListeners();
  }

  render() {
    const appContainer = document.getElementById("app");
    if (!appContainer) return;

    appContainer.innerHTML = `
      <!-- Top Persistent Live Advisory Banner (Managed by Admin) -->
      ${this.renderAdvisoryBanner()}

      <!-- Main Sticky Navigation Bar -->
      ${renderNavbar(this.state.currentRole)}

      <!-- Main Dashboard Container -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-h-[calc(100vh-140px)]">
        ${this.renderCurrentRoleDashboard()}
      </main>

      <!-- App Footer -->
      ${this.renderFooter()}

      <!-- Global Modal Mount Container -->
      <div id="modal-root"></div>
    `;

    this.attachComponentEvents();
  }

  renderAdvisoryBanner() {
    if (!this.state.activeAdvisories || this.state.activeAdvisories.length === 0) {
      return "";
    }

    const latest = this.state.activeAdvisories[0];
    const isCritical = latest.level === "critical";

    return `
      <div class="${isCritical ? "bg-rose-600 text-white" : "bg-amber-500 text-slate-950"} px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-sm">
        <div class="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 overflow-hidden">
            <span class="animate-pulse flex h-2 w-2 rounded-full ${isCritical ? "bg-white" : "bg-slate-900"} shrink-0"></span>
            <i class="fa-solid ${isCritical ? "fa-triangle-exclamation" : "fa-bullhorn"}"></i>
            <span class="font-extrabold uppercase tracking-wide text-[11px] px-1.5 py-0.5 rounded ${isCritical ? "bg-rose-800" : "bg-amber-600 text-white"}">Live Advisory</span>
            <span class="truncate"><strong class="font-bold">${latest.title}:</strong> ${latest.message}</span>
          </div>

          <button 
            id="dismiss-live-advisory-btn" 
            class="text-xs font-bold underline hover:opacity-80 shrink-0 ml-2">
            Dismiss
          </button>
        </div>
      </div>
    `;
  }

  renderCurrentRoleDashboard() {
    switch (this.state.currentRole) {
      case "traveler":
        return renderTravelerDashboard(this.state);
      case "guide":
        return renderGuideDashboard(this.state);
      case "admin":
        return renderAdminDashboard(this.state);
      default:
        return renderTravelerDashboard(this.state);
    }
  }

  renderFooter() {
    return `
      <footer class="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs">
              <i class="fa-solid fa-compass"></i>
            </div>
            <span class="font-bold text-slate-200">BhromonBD</span>
            <span>— Built for Responsible Bangladesh Tourism</span>
          </div>
          <div class="flex items-center gap-4 text-[11px]">
            <span>Tourist Police Hotline: <strong>01320-163599</strong></span>
            <span>•</span>
            <span>National Emergency: <strong>999</strong></span>
          </div>
        </div>
      </footer>
    `;
  }

  attachGlobalListeners() {
    document.addEventListener("click", e => {
      // Role Switchers
      if (e.target.closest("#role-traveler-btn")) {
        this.setState({ currentRole: "traveler" });
        showToast("Switched to Traveler Dashboard");
      } else if (e.target.closest("#role-guide-btn")) {
        this.setState({ currentRole: "guide" });
        showToast("Switched to Tour Guide Dashboard");
      } else if (e.target.closest("#role-admin-btn")) {
        this.setState({ currentRole: "admin" });
        showToast("Switched to Admin Control Center");
      } else if (e.target.closest("#brand-logo-btn")) {
        this.setState({ currentRole: "traveler", travelerTab: "destinations" });
      } else if (e.target.closest("#quick-sos-btn")) {
        this.openEmergencyModal();
      } else if (e.target.closest("#dismiss-live-advisory-btn")) {
        this.setState({ activeAdvisories: [] });
      }

      // Traveler Tab Switches
      const travelerTabBtn = e.target.closest("[data-traveler-tab]");
      if (travelerTabBtn) {
        const tab = travelerTabBtn.getAttribute("data-traveler-tab");
        this.setState({ travelerTab: tab });
      }

      // Division Filters
      const divisionBtn = e.target.closest("[data-division-filter]");
      if (divisionBtn) {
        const div = divisionBtn.getAttribute("data-division-filter");
        this.setState({ selectedDivision: div });
      }

      // Spot Details Modal
      const spotBtn = e.target.closest("[data-view-spot-details]");
      if (spotBtn) {
        const spotId = spotBtn.getAttribute("data-view-spot-details");
        this.openSpotDetailsModal(spotId);
      }

      // Plan route to spot
      const planRouteBtn = e.target.closest("[data-plan-route-to]");
      if (planRouteBtn) {
        this.setState({ travelerTab: "routes" });
      }

      // Book Stay Modal
      const bookStayBtn = e.target.closest("[data-book-stay-btn]");
      if (bookStayBtn) {
        const stayId = bookStayBtn.getAttribute("data-book-stay-btn");
        this.openStayBookingModal(stayId);
      }

      // Hire Guide Modal
      const hireGuideBtn = e.target.closest("[data-hire-guide-btn]");
      if (hireGuideBtn) {
        const guideId = hireGuideBtn.getAttribute("data-hire-guide-btn");
        this.openHireGuideModal(guideId);
      }

      // Ask Community Modal
      if (e.target.closest("#open-ask-question-modal-btn")) {
        this.openAskQuestionModal();
      }

      // Community Post Upvote
      const upvoteBtn = e.target.closest("[data-upvote-post]");
      if (upvoteBtn) {
        const postId = upvoteBtn.getAttribute("data-upvote-post");
        const post = communityData.find(p => p.id === postId);
        if (post) {
          post.upvotes += 1;
          this.render();
          showToast("Thank you for your feedback!");
        }
      }

      // Guide Dashboard: Toggle availability
      if (e.target.closest("#toggle-guide-availability-btn")) {
        const currentGuide = guidesData[0];
        currentGuide.availabilityStatus =
          currentGuide.availabilityStatus === "Available" ? "Busy / On Tour" : "Available";
        this.render();
        showToast(`Status updated to: ${currentGuide.availabilityStatus}`);
      }

      // Guide Dashboard: Accept Booking Request
      const acceptReqBtn = e.target.closest("[data-accept-request]");
      if (acceptReqBtn) {
        const reqId = acceptReqBtn.getAttribute("data-accept-request");
        showToast("Tour Booking Request Accepted! Traveler has been notified.", "success");
        acceptReqBtn.parentElement.innerHTML = `<span class="text-xs font-bold text-emerald-600"><i class="fa-solid fa-check mr-1"></i>Accepted</span>`;
      }

      // Guide Dashboard: Decline Request
      const declineReqBtn = e.target.closest("[data-decline-request]");
      if (declineReqBtn) {
        showToast("Tour request declined.");
        declineReqBtn.parentElement.innerHTML = `<span class="text-xs font-bold text-slate-400">Declined</span>`;
      }

      // Guide Dashboard: Payout
      if (e.target.closest("#guide-payout-btn")) {
        showToast("Payout of ৳ 18,500 initiated to registered bKash (01819-897654)!", "success");
      }

      // Admin Dashboard: Approve Guide
      const approveGuideBtn = e.target.closest("[data-approve-guide]");
      if (approveGuideBtn) {
        const guideId = approveGuideBtn.getAttribute("data-approve-guide");
        const pending = this.state.pendingGuidesList.filter(g => g.id !== guideId);
        this.setState({ pendingGuidesList: pending });
        showToast("Guide KYC & Tourist Police credentials approved!", "success");
      }

      // Admin Dashboard: Reject Guide
      const rejectGuideBtn = e.target.closest("[data-reject-guide]");
      if (rejectGuideBtn) {
        const guideId = rejectGuideBtn.getAttribute("data-reject-guide");
        const pending = this.state.pendingGuidesList.filter(g => g.id !== guideId);
        this.setState({ pendingGuidesList: pending });
        showToast("Guide application rejected and archived.");
      }

      // Admin Dashboard: Dismiss advisory
      const dismissAdvBtn = e.target.closest("[data-dismiss-advisory]");
      if (dismissAdvBtn) {
        const advId = dismissAdvBtn.getAttribute("data-dismiss-advisory");
        const filteredAdv = this.state.activeAdvisories.filter(a => a.id !== advId);
        this.setState({ activeAdvisories: filteredAdv });
        showToast("Advisory removed from platform broadcast.");
      }
    });
  }

  attachComponentEvents() {
    // Search input handler
    const searchInput = document.getElementById("destination-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", e => {
        this.state.searchQuery = e.target.value;
        const gridContainer = document.querySelector(".grid.grid-cols-1.md\\:grid-cols-2.lg\\:grid-cols-3");
        // Re-render only destinations section for smooth typing
        const contentArea = document.getElementById("traveler-tab-content");
        if (contentArea && this.state.travelerTab === "destinations") {
          contentArea.innerHTML = renderTravelerDashboard(this.state).match(/<div class="space-y-6">([\s\S]*?)<\/div>/)[0];
        }
      });
    }

    // Route selector dropdown
    const routeDropdown = document.getElementById("route-selector-dropdown");
    if (routeDropdown) {
      routeDropdown.addEventListener("change", e => {
        this.setState({ selectedRouteId: e.target.value });
      });
    }

    // Admin Broadcast Advisory Form
    const advisoryForm = document.getElementById("broadcast-advisory-form");
    if (advisoryForm) {
      advisoryForm.addEventListener("submit", e => {
        e.preventDefault();
        const title = document.getElementById("advisory-title-input").value;
        const level = document.getElementById("advisory-level-select").value;
        const area = document.getElementById("advisory-area-input").value;
        const message = document.getElementById("advisory-message-input").value;

        const newAdvisory = {
          id: `adv-${Date.now()}`,
          level,
          title: `${title} (${area})`,
          message,
          timestamp: "Just Now"
        };

        this.setState({
          activeAdvisories: [newAdvisory, ...this.state.activeAdvisories]
        });

        showToast("Urgent Travel Advisory broadcasted live across platform!", "success");
      });
    }
  }

  // --- Modals Handlers ---

  openStayBookingModal(stayId) {
    const stay = staysData.find(s => s.id === stayId);
    if (!stay) return;

    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5">
          
          <div class="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Direct Stay Booking</span>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white mt-0.5">${stay.name}</h3>
              <p class="text-xs text-slate-500">${stay.location}</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="stay-booking-form" class="space-y-4 text-xs">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Check-in Date</label>
                <input type="date" required value="2026-10-24" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Guests</label>
                <select class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
                  <option>2 Persons</option>
                  <option>4 Persons</option>
                  <option>6 Persons (Full Cottage / Boat)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Lead Guest Full Name & NID</label>
              <input type="text" required placeholder="e.g. Farhan Karim — NID: 1994281923" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
            </div>

            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Payment Gateway</label>
              <div class="grid grid-cols-3 gap-2">
                <label class="flex items-center gap-2 p-2.5 rounded-xl border border-rose-300 bg-rose-50/50 cursor-pointer">
                  <input type="radio" name="paymentMethod" value="bKash" checked class="text-rose-600" />
                  <span class="font-bold text-rose-700">bKash</span>
                </label>
                <label class="flex items-center gap-2 p-2.5 rounded-xl border border-amber-300 bg-amber-50/50 cursor-pointer">
                  <input type="radio" name="paymentMethod" value="Nagad" class="text-amber-600" />
                  <span class="font-bold text-amber-700">Nagad</span>
                </label>
                <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-300 bg-slate-50 cursor-pointer">
                  <input type="radio" name="paymentMethod" value="Card" class="text-emerald-600" />
                  <span class="font-bold text-slate-700">Card</span>
                </label>
              </div>
            </div>

            <!-- Pricing Summary -->
            <div class="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5">
              <div class="flex justify-between text-slate-500">
                <span>Room Rate (1 Night):</span>
                <span>${formatBDT(stay.pricePerNight)}</span>
              </div>
              <div class="flex justify-between text-slate-500">
                <span>Service & Generator Backup:</span>
                <span>৳ 0 (Included)</span>
              </div>
              <div class="pt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between font-bold text-sm text-slate-900 dark:text-white">
                <span>Total Amount:</span>
                <span class="text-emerald-600">${formatBDT(stay.pricePerNight)}</span>
              </div>
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2">
              <i class="fa-solid fa-lock"></i>
              <span>Pay with MFS & Confirm Booking</span>
            </button>
          </form>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });

    document.getElementById("stay-booking-form").addEventListener("submit", e => {
      e.preventDefault();
      const newBooking = {
        id: `bk-${Date.now()}`,
        type: "stay",
        title: stay.name,
        amount: stay.pricePerNight,
        date: "24 Oct 2026",
        guests: 2,
        location: stay.location,
        trxId: `MFS-${Math.floor(100000 + Math.random() * 900000)}`
      };

      this.setState({
        userBookings: [newBooking, ...this.state.userBookings],
        travelerTab: "my-trips"
      });

      modalRoot.innerHTML = "";
      showToast(`Booking Confirmed for ${stay.name}! Check receipt in My Trips.`, "success");
    });
  }

  openHireGuideModal(guideId) {
    const guide = guidesData.find(g => g.id === guideId);
    if (!guide) return;

    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5">
          
          <div class="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div class="flex items-center gap-3">
              <img src="${guide.avatar}" class="w-12 h-12 rounded-xl object-cover border border-emerald-500" />
              <div>
                <h3 class="text-base font-bold text-slate-900 dark:text-white">${guide.name}</h3>
                <p class="text-xs text-slate-500">${guide.baseLocation} • ${formatBDT(guide.dailyRate)} / day</p>
              </div>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="hire-guide-form" class="space-y-4 text-xs">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Tour Start Date</label>
                <input type="date" required value="2026-11-05" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Duration (Days)</label>
                <select id="guide-tour-days" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
                  <option value="1">1 Day</option>
                  <option value="2" selected>2 Days</option>
                  <option value="3">3 Days</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Target Destination & Checkpoints</label>
              <input type="text" required value="${guide.specialties[0]}" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
            </div>

            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Special Requirements (Optional)</label>
              <textarea rows="2" placeholder="e.g. Need help with foreign passport registration or Chander Gari reservation" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"></textarea>
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-emerald-600 dark:hover:bg-emerald-400 font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2">
              <i class="fa-solid fa-paper-plane"></i>
              <span>Send Booking Request to Guide</span>
            </button>
          </form>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });

    document.getElementById("hire-guide-form").addEventListener("submit", e => {
      e.preventDefault();
      modalRoot.innerHTML = "";
      showToast(`Request sent to ${guide.name}! They will contact you shortly via phone or WhatsApp.`, "success");
    });
  }

  openAskQuestionModal() {
    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5">
          
          <div class="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">Ask Local Community & Guides</h3>
              <p class="text-xs text-slate-500">Get timely updates on weather, road conditions, and permits</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="ask-community-form" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Question Title</label>
              <input type="text" id="comm-title-input" required placeholder="e.g. Is the Thanchi to Nafakhum boat operating today?" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <select id="comm-category-select" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
                  <option>Road & Transit</option>
                  <option>Weather & Water Level</option>
                  <option>Permits & Security</option>
                  <option>Stay & Food</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Location / Zone</label>
                <input type="text" id="comm-location-input" required placeholder="e.g. Bandarban, Sunamganj" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl" />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Details</label>
              <textarea id="comm-details-input" rows="3" required placeholder="Explain your travel plan, vehicle type, and exact queries..." class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl"></textarea>
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2">
              <i class="fa-solid fa-paper-plane"></i>
              <span>Post to Community Board</span>
            </button>
          </form>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });

    document.getElementById("ask-community-form").addEventListener("submit", e => {
      e.preventDefault();
      const title = document.getElementById("comm-title-input").value;
      const category = document.getElementById("comm-category-select").value;
      const location = document.getElementById("comm-location-input").value;
      const details = document.getElementById("comm-details-input").value;

      const newPost = {
        id: `q-${Date.now()}`,
        title,
        author: "Current Traveler",
        authorRole: "Traveler",
        authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        location,
        category,
        timestamp: "Just now",
        content: details,
        upvotes: 1,
        status: "Active",
        answers: []
      };

      communityData.unshift(newPost);
      modalRoot.innerHTML = "";
      this.render();
      showToast("Your question has been published to local guides and community members!", "success");
    });
  }

  openSpotDetailsModal(spotId) {
    const spot = destinationsData.find(d => d.id === spotId);
    if (!spot) return;

    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
        <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
          
          <div class="relative h-60 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-4 overflow-hidden rounded-t-3xl">
            <img src="${spot.thumbnail}" alt="${spot.name}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            <button id="close-modal-btn" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center text-sm hover:bg-black/80 transition-colors">
              <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="absolute bottom-4 left-6 right-6 text-white">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-600">${spot.seasonTag}</span>
              <h2 class="text-2xl font-black mt-1">${spot.name} (${spot.bengaliName})</h2>
              <p class="text-xs text-slate-300">${spot.district} • ${spot.division} Division</p>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${spot.description}</p>

          <!-- Checkpoint protocol -->
          <div class="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <div class="font-bold flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              <i class="fa-solid fa-shield-halved"></i>
              <span>Army Checkpoint & Travel Rules</span>
            </div>
            <p>${spot.entryRules}</p>
          </div>

          <!-- Spot Highlights -->
          <div class="space-y-2">
            <h4 class="font-bold text-xs uppercase tracking-wider text-slate-400">Key Highlights</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${spot.highlights.map(h => `
                <div class="text-xs bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <i class="fa-solid fa-check text-emerald-600"></i>
                  <span>${h}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-2">
            <button id="close-modal-footer-btn" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Close
            </button>
            <button id="modal-route-btn" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">
              View Route Options
            </button>
          </div>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("close-modal-footer-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("modal-route-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
      this.setState({ travelerTab: "routes" });
    });
  }

  openEmergencyModal() {
    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white dark:bg-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-rose-500/30 space-y-5">
          
          <div class="flex items-start justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-lg">
                <i class="fa-solid fa-phone-volume"></i>
              </div>
              <div>
                <h3 class="text-lg font-extrabold text-slate-900 dark:text-white">Emergency One-Tap Dial</h3>
                <p class="text-xs text-slate-500">Immediate Police, Medical & Tourist assistance</p>
              </div>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div class="space-y-3">
            <a href="tel:999" class="flex items-center justify-between p-4 rounded-2xl bg-rose-600 text-white hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/30">
              <div>
                <div class="font-black text-lg font-mono">999</div>
                <div class="text-xs text-rose-100 font-medium">National Emergency Service (Police, Fire, Ambulance)</div>
              </div>
              <i class="fa-solid fa-phone text-xl"></i>
            </a>

            <a href="tel:01320163599" class="flex items-center justify-between p-4 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/30">
              <div>
                <div class="font-black text-lg font-mono">01320-163599</div>
                <div class="text-xs text-emerald-100 font-medium">Bangladesh Tourist Police Control Room</div>
              </div>
              <i class="fa-solid fa-shield-halved text-xl"></i>
            </a>
          </div>

          <div class="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-xs text-slate-500 space-y-1">
            <div class="font-bold text-slate-700 dark:text-slate-300">Remote Checkpoint / Hill Alert:</div>
            <p>If mobile coverage is low, report directly to the nearest Bangladesh Army camp or Union Parishad BGB outpost.</p>
          </div>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
  }
}

// Start app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.BhromonApp = new BhromonApp();
});
