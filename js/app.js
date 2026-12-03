import { spotNewsData } from "./data/news.js";
import { renderNavbar } from "./components/navbar.js";
import { renderTravelerDashboard } from "./components/travelerDashboard.js?v=routes18_distinct_v3";
import { renderGuideDashboard } from "./components/guideDashboard.js";
import { renderAdminDashboard } from "./components/adminDashboard.js";
import { renderTravelerLogin } from "./components/auth/travelerLogin.js";
import { renderGuideLogin } from "./components/auth/guideLogin.js";
import { renderAdminLogin } from "./components/auth/adminLogin.js";
import { destinationsData } from "./data/destinations.js?v=18dest";
import { staysData } from "./data/stays.js";
import { guidesData } from "./data/guides.js";
import { communityData } from "./data/community.js";
import { emergencyData } from "./data/emergency.js";
import { poolsData } from "./data/pools.js";
import { cuisinesData, fairFaresData, packingTemplates, culturalEtiquetteData } from "./data/toolkit.js";
import { checkpointsData } from "./data/checkpoints.js";
import { routesData } from "./data/routes.js?v=routes18_distinct_v3";
import { formatBDT, showToast } from "./utils/formatters.js";
import { t, tEntity, tDivision, tNumber } from "./utils/i18n.js";
import { api } from "./utils/api.js";

// App Initial State Store with LocalStorage hydration
const INITIAL_STATE = {
  lang: "both", // "both" | "bn" | "en"
  currentRole: "traveler", // "traveler" | "guide" | "admin"
  dbConnected: true,
  dbStats: null,
  auth: {
    traveler: null, // Logged in traveler object
    guide: null,    // Logged in guide object
    admin: null     // Logged in admin object
  },
  travelerAuthMode: "signin", // "signin" | "signup"
  guideAuthMode: "signin",    // "signin" | "apply"
  travelerTab: "destinations",
  selectedDivision: "All",
  searchQuery: "",
  selectedRouteId: "dhaka-to-sajek",
  spotNewsList: spotNewsData,
  selectedNewsSpot: "all",
  selectedNewsCategory: "all",
  newsSearchQuery: "",
  userPools: poolsData,
  selectedPoolSpot: "all",
  poolSearchQuery: "",
  toolkitTab: "checkpoints",
  selectedCheckpointSpot: "sajek-valley",
  checkpointTravelerType: "domestic",
  selectedFareHub: "all",
  selectedPackingSpot: "sajek-valley",
  checkedPackingItems: {},
  userHasPledged: false,
  userMealOrders: [],
  favoriteSpots: ["sajek-valley"],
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
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_STATE,
          ...parsed,
          lang: parsed.lang || "both",
          userPools: (parsed.userPools && parsed.userPools.length > 0) ? parsed.userPools : poolsData
        };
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

  async init() {
    this.render();
    this.attachGlobalListeners();
    await this.hydrateDatabaseSession();
  }

  async hydrateDatabaseSession() {
    try {
      const statusRes = await api.getDbStatus();
      const isConnected = Boolean(statusRes && statusRes.ok);
      
      const roles = ["traveler", "guide", "admin"];
      let newAuth = { ...this.state.auth };
      let authChanged = false;

      for (const role of roles) {
        const token = api.getToken(role);
        if (token) {
          const res = await api.getMe(role);
          if (res && res.ok && res.user) {
            newAuth[role] = res.user;
            authChanged = true;
          }
        }
      }

      const updates = { dbConnected: isConnected, dbStats: (statusRes && statusRes.data) || null };
      if (authChanged) {
        updates.auth = newAuth;
      }
      this.setState(updates);
    } catch (e) {
      console.warn("DB session hydration skipped / offline:", e);
      this.setState({ dbConnected: false });
    }
  }

  render() {
    const appContainer = document.getElementById("app");
    if (!appContainer) return;

    appContainer.innerHTML = `
      <!-- Top Persistent Live Advisory Banner (Managed by Admin) -->
      ${this.renderAdvisoryBanner()}

      <!-- Main Sticky Navigation Bar -->
      ${renderNavbar(this.state)}

      <!-- Main Dashboard / Auth Container -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 md:pb-8 min-h-[calc(100vh-140px)]">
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
    const lang = this.state.lang || "both";

    return `
      <div class="${isCritical ? "bg-rose-600 text-white" : "bg-gradient-to-r from-[#3b0764] via-[#4c1d95] to-[#1e1b4b] text-white border-b border-purple-800/40"} px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all shadow-sm">
        <div class="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 overflow-hidden">
            <span class="animate-pulse flex h-2 w-2 rounded-full ${isCritical ? "bg-white" : "bg-amber-400"} shrink-0"></span>
            <i class="fa-solid ${isCritical ? "fa-triangle-exclamation text-amber-200" : "fa-bullhorn text-purple-300"}"></i>
            <span class="font-extrabold uppercase tracking-wide text-[11px] px-2 py-0.5 rounded-full ${isCritical ? "bg-rose-800" : "bg-purple-950/80 text-purple-200 border border-purple-700/60"}">${t("advisory_live_badge", lang)}</span>
            <span class="truncate"><strong class="font-bold text-white">${latest.title}:</strong> <span class="text-purple-100">${latest.message}</span></span>
          </div>

          <button 
            id="dismiss-live-advisory-btn" 
            class="text-xs font-bold text-purple-200 hover:text-white underline shrink-0 ml-2">
            ${t("advisory_dismiss", lang)}
          </button>
        </div>
      </div>
    `;
  }

  renderCurrentRoleDashboard() {
    const role = this.state.currentRole || "traveler";
    const currentUser = this.state.auth ? this.state.auth[role] : null;

    // If not authenticated in this role, display the dedicated login screen!
    if (!currentUser) {
      switch (role) {
        case "traveler":
          return renderTravelerLogin(this.state);
        case "guide":
          return renderGuideLogin(this.state);
        case "admin":
          return renderAdminLogin(this.state);
        default:
          return renderTravelerLogin(this.state);
      }
    }

    // Authenticated: Render dashboard
    switch (role) {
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
    const lang = this.state.lang || "both";
    return `
      <footer class="bg-gradient-to-b from-purple-950 to-slate-950 text-purple-200 text-xs py-12 border-t border-purple-900 mt-16 pb-20 md:pb-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-purple-900/60 pb-8">
            <div class="space-y-3 md:col-span-2">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-xl bg-purple-700 flex items-center justify-center text-white text-sm shadow-md">
                  <i class="fa-solid fa-compass"></i>
                </div>
                <span class="font-black text-lg text-white">Bhromon<span class="text-purple-400">BD</span></span>
                <span class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-purple-900 text-purple-200 border border-purple-700/50 font-mono">${t("brand_badge", lang)}</span>
              </div>
              <p class="text-xs text-purple-200/80 leading-relaxed max-w-md">
                ${t("footer_about", lang)}
              </p>
              <div class="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-teal-300 font-semibold">
                <i class="fa-solid fa-shield-halved"></i>
                <span>${t("footer_gov_reg", lang)}</span>
              </div>
            </div>

            <div class="space-y-2">
              <h4 class="font-extrabold text-white text-xs uppercase tracking-wider">${t("footer_hotlines_title", lang)}</h4>
              <ul class="space-y-1.5 text-xs text-purple-200/90">
                <li class="flex items-center gap-2"><i class="fa-solid fa-phone text-rose-400"></i> ${t("footer_police_label", lang)}: <strong>01320-163599</strong></li>
                <li class="flex items-center gap-2"><i class="fa-solid fa-phone text-rose-400"></i> ${t("footer_national_sos", lang)}: <strong>999</strong></li>
                <li class="flex items-center gap-2"><i class="fa-solid fa-campground text-purple-400"></i> ${t("footer_army_camp", lang)}: <strong>01769-301222</strong></li>
                <li class="flex items-center gap-2"><i class="fa-solid fa-anchor text-teal-400"></i> ${t("footer_haor_ghat", lang)}: <strong>01320-112345</strong></li>
              </ul>
            </div>

            <div class="space-y-2">
              <h4 class="font-extrabold text-white text-xs uppercase tracking-wider">${t("footer_payments_title", lang)}</h4>
              <p class="text-[11px] text-purple-300/80">${t("footer_payments_desc", lang)}</p>
              <div class="flex flex-wrap gap-1.5 pt-1">
                <span class="px-2 py-0.5 rounded-lg bg-white/10 text-[10px] font-bold text-white border border-white/10">bKash</span>
                <span class="px-2 py-0.5 rounded-lg bg-white/10 text-[10px] font-bold text-white border border-white/10">Nagad</span>
                <span class="px-2 py-0.5 rounded-lg bg-white/10 text-[10px] font-bold text-white border border-white/10">Rocket</span>
                <span class="px-2 py-0.5 rounded-lg bg-white/10 text-[10px] font-bold text-white border border-white/10">Upay</span>
                <span class="px-2 py-0.5 rounded-lg bg-white/10 text-[10px] font-bold text-white border border-white/10">Visa / MC</span>
              </div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-purple-300/70">
            <div>${t("footer_copyright", lang)}</div>
            <div class="flex items-center gap-4">
              <span>${t("footer_leave_no_trace", lang)}</span>
              <span>•</span>
              <span>${t("footer_respect_traditions", lang)}</span>
              <span>•</span>
              <span>${t("footer_fair_fares", lang)}</span>
            </div>
          </div>

        </div>
      </footer>
    `;
  }

  attachGlobalListeners() {
    document.addEventListener("click", e => {
      // Language Switcher Handler
      const langBtn = e.target.closest("[data-lang-select]");
      if (langBtn) {
        const newLang = langBtn.getAttribute("data-lang-select");
        this.setState({ lang: newLang });
        const feedback = 
          newLang === "bn" 
            ? "ভাষা নির্বাচন করা হয়েছে: বাংলা" 
            : newLang === "en" 
            ? "Language selected: English" 
            : "Bilingual Mode Active / উভয় ভাষা প্রদর্শিত হচ্ছে";
        showToast(feedback, "success");
        return;
      }

      // Role Switchers
      if (e.target.closest("#role-traveler-btn")) {
        this.setState({ currentRole: "traveler" });
        showToast("Switched to Traveler Portal");
      } else if (e.target.closest("#role-guide-btn")) {
        this.setState({ currentRole: "guide" });
        showToast("Switched to Tour Guide Portal");
      } else if (e.target.closest("#role-admin-btn")) {
        this.setState({ currentRole: "admin" });
        showToast("Switched to Admin Portal");
      } else if (e.target.closest("#brand-logo-btn")) {
        this.setState({ currentRole: "traveler", travelerTab: "destinations" });
      } else if (e.target.closest("#quick-sos-btn")) {
        this.openEmergencyModal();
      } else if (e.target.closest("#dismiss-live-advisory-btn")) {
        this.setState({ activeAdvisories: [] });
      }

      // Logout from current role
      if (e.target.closest("#nav-logout-btn")) {
        const role = this.state.currentRole;
        api.logout(role);
        const newAuth = { ...this.state.auth, [role]: null };
        this.setState({ auth: newAuth });
        showToast(`Signed out of ${role.toUpperCase()} account`);
      }

      // Traveler Auth Toggles & Quick Demo
      if (e.target.closest("#traveler-toggle-signin")) {
        this.setState({ travelerAuthMode: "signin" });
      } else if (e.target.closest("#traveler-toggle-signup")) {
        this.setState({ travelerAuthMode: "signup" });
      } else if (e.target.closest("#traveler-demo-login-btn") || e.target.closest("#traveler-google-login-btn")) {
        api.login({ contact: "+880 1711-234567", password: "traveler123", role: "traveler" })
          .then(res => {
            if (res && res.ok && res.user) {
              this.setState({ auth: { ...this.state.auth, traveler: res.user } });
              showToast("Signed in as Farhan Karim (Traveler) via SQLite DB!", "success");
            } else {
              const travelerUser = {
                name: "Farhan Karim",
                role: "Traveler",
                phone: "+880 1711-234567",
                email: "farhan.karim@gmail.com",
                avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
                division: "Dhaka"
              };
              this.setState({ auth: { ...this.state.auth, traveler: travelerUser } });
              showToast("Signed in as Farhan Karim (Demo Mode)!", "success");
            }
          })
          .catch(() => {
            const travelerUser = {
              name: "Farhan Karim",
              role: "Traveler",
              phone: "+880 1711-234567",
              email: "farhan.karim@gmail.com",
              avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
              division: "Dhaka"
            };
            this.setState({ auth: { ...this.state.auth, traveler: travelerUser } });
            showToast("Signed in as Farhan Karim (Demo Mode)!", "success");
          });
      }

      // Guide Auth Toggles & Quick Demo
      if (e.target.closest("#guide-toggle-signin")) {
        this.setState({ guideAuthMode: "signin" });
      } else if (e.target.closest("#guide-toggle-apply")) {
        this.setState({ guideAuthMode: "apply" });
      } else if (e.target.closest("#guide-demo-login-btn")) {
        api.login({ contact: "+880 1819-897654", password: "guide123", role: "guide" })
          .then(res => {
            if (res && res.ok && res.user) {
              this.setState({ auth: { ...this.state.auth, guide: res.user } });
              showToast("Signed in as Ripon Bawm (Verified Guide) via SQLite DB!", "success");
            } else {
              const guideUser = {
                name: "Ripon Bawm",
                role: "Verified Guide",
                guideId: "guide-ripon-bawm",
                phone: "+880 1819-897654",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
                baseLocation: "Ruma Bazar & Boga Lake, Bandarban"
              };
              this.setState({ auth: { ...this.state.auth, guide: guideUser } });
              showToast("Signed in as Ripon Bawm (Demo Mode)!", "success");
            }
          })
          .catch(() => {
            const guideUser = {
              name: "Ripon Bawm",
              role: "Verified Guide",
              guideId: "guide-ripon-bawm",
              phone: "+880 1819-897654",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
              baseLocation: "Ruma Bazar & Boga Lake, Bandarban"
            };
            this.setState({ auth: { ...this.state.auth, guide: guideUser } });
            showToast("Signed in as Ripon Bawm (Demo Mode)!", "success");
          });
      }

      // Admin Auth Quick Demo
      if (e.target.closest("#admin-demo-login-btn")) {
        api.login({ contact: "ops@bhromonbd.gov.bd", password: "admin2026", role: "admin" })
          .then(res => {
            if (res && res.ok && res.user) {
              this.setState({ auth: { ...this.state.auth, admin: res.user } });
              showToast("Security Clearance Verified via SQLite DB: Welcome SuperAdmin!", "success");
            } else {
              const adminUser = {
                name: "Ops Commander",
                role: "SuperAdmin",
                email: "ops@bhromonbd.gov.bd",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
              };
              this.setState({ auth: { ...this.state.auth, admin: adminUser } });
              showToast("Security Clearance Verified (Demo Mode)!", "success");
            }
          })
          .catch(() => {
            const adminUser = {
              name: "Ops Commander",
              role: "SuperAdmin",
              email: "ops@bhromonbd.gov.bd",
              avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
            };
            this.setState({ auth: { ...this.state.auth, admin: adminUser } });
            showToast("Security Clearance Verified (Demo Mode)!", "success");
          });
      }

      // News Section: Jump from destination card
      const jumpNewsBtn = e.target.closest("[data-view-spot-news]");
      if (jumpNewsBtn) {
        const spotId = jumpNewsBtn.getAttribute("data-view-spot-news");
        this.setState({
          travelerTab: "news",
          selectedNewsSpot: spotId
        });
        showToast("Filtering live updates for selected spot");
      }

      // News Section: Category filter pill
      const newsCatBtn = e.target.closest("[data-news-category]");
      if (newsCatBtn) {
        const cat = newsCatBtn.getAttribute("data-news-category");
        this.setState({ selectedNewsCategory: cat });
      }

      // News Section: Open News Detail Modal
      const readNewsBtn = e.target.closest("[data-read-news]");
      if (readNewsBtn) {
        const newsId = readNewsBtn.getAttribute("data-read-news");
        this.openNewsDetailModal(newsId);
      }

      // Admin Dashboard: Delete / Retract News Dispatch
      const deleteNewsBtn = e.target.closest("[data-delete-news]");
      if (deleteNewsBtn) {
        const newsId = deleteNewsBtn.getAttribute("data-delete-news");
        const currentNews = this.state.spotNewsList || spotNewsData;
        const updated = currentNews.filter(n => n.id !== newsId);
        this.setState({ spotNewsList: updated });
        showToast("Spot news dispatch retracted from live feed.");
      }

      // Traveler Tab Switches
      const travelerTabBtn = e.target.closest("[data-traveler-tab]");
      if (travelerTabBtn) {
        const tab = travelerTabBtn.getAttribute("data-traveler-tab");
        this.setState({ travelerTab: tab });
        if (tab === "routes") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }

      // Division Filters
      const divisionBtn = e.target.closest("[data-division-filter]");
      if (divisionBtn) {
        const div = divisionBtn.getAttribute("data-division-filter");
        this.setState({ selectedDivision: div });
      }

      // Clear Destination Filters / Show All
      const clearDestBtn = e.target.closest("[data-clear-dest-filters]");
      if (clearDestBtn) {
        this.setState({ selectedDivision: "All", searchQuery: "" });
        showToast("Showing all 18 destinations across Bangladesh!", "success");
      }

      // Quick Spot Filter Chips
      const quickSpotBtn = e.target.closest("[data-quick-spot]");
      if (quickSpotBtn) {
        const spotId = quickSpotBtn.getAttribute("data-quick-spot");
        const spot = destinationsData.find(d => d.id === spotId);
        this.setState({ searchQuery: spot ? spot.name : "", selectedDivision: "All" });
        showToast(`Filtering for ${spot?.name || spotId}`);
      }

      // Wishlist / Favorite Toggle
      const favBtn = e.target.closest("[data-toggle-favorite]");
      if (favBtn) {
        const spotId = favBtn.getAttribute("data-toggle-favorite");
        const currentFavs = this.state.favoriteSpots || [];
        const isFav = currentFavs.includes(spotId);
        const updated = isFav ? currentFavs.filter(id => id !== spotId) : [...currentFavs, spotId];
        this.setState({ favoriteSpots: updated });
        showToast(isFav ? "Removed from Wishlist" : "Saved to your Travel Wishlist! ❤️", "success");
      }

      // Share Spot via WhatsApp / Clipboard
      const shareBtn = e.target.closest("[data-share-spot]");
      if (shareBtn) {
        const spotId = shareBtn.getAttribute("data-share-spot");
        const spot = destinationsData.find(d => d.id === spotId);
        const shareText = `Explore ${spot?.name} (${spot?.bengaliName}) on BhromonBD: Best season ${spot?.bestSeason}. Est. Budget: ${spot?.estimatedBudget}.`;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(shareText);
        }
        showToast("Tour details copied! Ready to paste into WhatsApp / Messenger.", "success");
      }

      // Spot Details Modal
      const spotBtn = e.target.closest("[data-view-spot-details]");
      if (spotBtn) {
        const spotId = spotBtn.getAttribute("data-view-spot-details");
        this.openSpotDetailsModal(spotId);
      }

      // Plan route to spot (Opens dedicated Distinctive Route Modal)
      const planRouteBtn = e.target.closest("[data-plan-route-to]");
      if (planRouteBtn) {
        const destId = planRouteBtn.getAttribute("data-plan-route-to");
        this.openDistinctiveRouteModal(destId);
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
        acceptReqBtn.parentElement.innerHTML = `<span class="text-xs font-bold text-purple-700"><i class="fa-solid fa-check mr-1"></i>Accepted</span>`;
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

      // Ride & Boat Pool: Filter by spot
      const poolFilterBtn = e.target.closest("[data-pool-filter]");
      if (poolFilterBtn) {
        const spot = poolFilterBtn.getAttribute("data-pool-filter");
        this.setState({ selectedPoolSpot: spot });
      }

      // Ride & Boat Pool: Open Post Pool modal
      if (e.target.closest("#open-post-pool-modal-btn")) {
        this.openPostPoolModal();
      }

      // Ride & Boat Pool: Request seat modal
      const requestSeatBtn = e.target.closest("[data-request-pool-seat]");
      if (requestSeatBtn) {
        const poolId = requestSeatBtn.getAttribute("data-request-pool-seat");
        this.openPoolSeatRequestModal(poolId);
      }

      // Toolkit: Tab switch
      const toolkitTabBtn = e.target.closest("[data-toolkit-tab]");
      if (toolkitTabBtn) {
        const tab = toolkitTabBtn.getAttribute("data-toolkit-tab");
        this.setState({ toolkitTab: tab });
      }

      // Toolkit Checkpoints: Spot selector
      const cpSpotBtn = e.target.closest("[data-checkpoint-spot]");
      if (cpSpotBtn) {
        const spot = cpSpotBtn.getAttribute("data-checkpoint-spot");
        this.setState({ selectedCheckpointSpot: spot });
      }

      // Toolkit Checkpoints: Traveler type
      const cpTypeBtn = e.target.closest("[data-checkpoint-traveler-type]");
      if (cpTypeBtn) {
        const type = cpTypeBtn.getAttribute("data-checkpoint-traveler-type");
        this.setState({ checkpointTravelerType: type });
      }

      // Toolkit Offline Pass: Print & Cache
      if (e.target.closest("#print-offline-pass-btn")) {
        window.print();
      } else if (e.target.closest("#cache-offline-pass-btn")) {
        showToast("Trail Pocket Pass cached in local offline storage!", "success");
      }

      // Toolkit 2G SOS: Copy SMS Text
      if (e.target.closest("#copy-sos-sms-btn")) {
        const preview = document.getElementById("sos-sms-preview");
        if (preview) {
          navigator.clipboard.writeText(preview.innerText.trim()).then(() => {
            showToast("Distress SMS copied to clipboard! Ready to paste into SMS app.", "success");
          }).catch(() => {
            showToast("Distress SMS copied to clipboard!");
          });
        }
      }

      // Toolkit Cuisine: Pre-order modal
      const preorderBtn = e.target.closest("[data-preorder-dish]");
      if (preorderBtn) {
        const dishId = preorderBtn.getAttribute("data-preorder-dish");
        this.openMealPreorderModal(dishId);
      }

      // Toolkit Fair Fares: Hub filter
      const fareHubBtn = e.target.closest("[data-fare-hub]");
      if (fareHubBtn) {
        const hub = fareHubBtn.getAttribute("data-fare-hub");
        this.setState({ selectedFareHub: hub });
      }

      // Toolkit Fair Fares: Show Driver Rate Card
      const showDriverBtn = e.target.closest("[data-show-driver-fare]");
      if (showDriverBtn) {
        const fareId = showDriverBtn.getAttribute("data-show-driver-fare");
        this.openShowDriverFareModal(fareId);
      }

      // Toolkit Packing: Spot selector
      const packSpotBtn = e.target.closest("[data-packing-spot]");
      if (packSpotBtn) {
        const spot = packSpotBtn.getAttribute("data-packing-spot");
        this.setState({ selectedPackingSpot: spot });
      }

      // Toolkit Packing: Toggle checkbox
      const packCheckbox = e.target.closest("[data-toggle-pack-item]");
      if (packCheckbox) {
        const itemKey = packCheckbox.getAttribute("data-toggle-pack-item");
        const checkedMap = { ...(this.state.checkedPackingItems || {}) };
        checkedMap[itemKey] = !checkedMap[itemKey];
        this.setState({ checkedPackingItems: checkedMap });
      }

      // Toolkit Packing: Reset checklist
      if (e.target.closest("#reset-packing-btn")) {
        this.setState({ checkedPackingItems: {} });
        showToast("Packing checklist reset.");
      }

      // Toolkit Etiquette: Toggle Pledge
      if (e.target.closest("#toggle-pledge-btn")) {
        const pledged = !this.state.userHasPledged;
        this.setState({ userHasPledged: pledged });
        showToast(pledged ? "Responsible Traveler Pledge Signed! Badge added." : "Pledge status updated.", "success");
      }
    });
  }

  attachComponentEvents() {
    // Traveler Login Form Submit
    const travelerForm = document.getElementById("traveler-login-form");
    if (travelerForm) {
      travelerForm.addEventListener("submit", async e => {
        e.preventDefault();
        const errBox = document.getElementById("traveler-auth-error");
        const errMsg = document.getElementById("traveler-auth-error-msg");
        if (errBox) errBox.classList.add("hidden");

        const isSignUp = this.state.travelerAuthMode === "signup";
        const contact = document.getElementById("traveler-contact-input").value.trim();
        const password = document.getElementById("traveler-password-input").value;

        const submitBtn = travelerForm.querySelector("button[type='submit']");
        const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Processing...`;
        }

        try {
          if (isSignUp) {
            const name = document.getElementById("traveler-name-input").value.trim();
            const division = document.getElementById("traveler-division-select")?.value || "Dhaka Division";
            const res = await api.register({
              name,
              contact,
              password,
              role: "traveler",
              division,
              avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
            });
            if (res && res.ok && res.user) {
              this.setState({
                auth: { ...this.state.auth, traveler: res.user },
                travelerAuthMode: "signin"
              });
              showToast(`Welcome to BhromonBD, ${res.user.name}! Account registered in database.`, "success");
            } else {
              if (errBox && errMsg) {
                errMsg.textContent = (res && res.error) || "Registration failed. Please check your details.";
                errBox.classList.remove("hidden");
              } else {
                showToast((res && res.error) || "Registration failed", "error");
              }
            }
          } else {
            const res = await api.login({
              contact,
              password,
              role: "traveler"
            });
            if (res && res.ok && res.user) {
              this.setState({
                auth: { ...this.state.auth, traveler: res.user }
              });
              showToast(`Welcome back, ${res.user.name}! Authenticated with SQLite DB.`, "success");
            } else {
              if (errBox && errMsg) {
                errMsg.textContent = (res && res.error) || "Invalid mobile number or password.";
                errBox.classList.remove("hidden");
              } else {
                showToast((res && res.error) || "Invalid credentials", "error");
              }
            }
          }
        } catch (err) {
          console.error("Auth error:", err);
          if (errBox && errMsg) {
            errMsg.textContent = "Unable to connect to backend server. Ensure python3 server.py is running.";
            errBox.classList.remove("hidden");
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
        }
      });
    }

    // Guide Login / Apply Form Submit
    const guideForm = document.getElementById("guide-login-form");
    if (guideForm) {
      guideForm.addEventListener("submit", async e => {
        e.preventDefault();
        const errBox = document.getElementById("guide-auth-error");
        const errMsg = document.getElementById("guide-auth-error-msg");
        if (errBox) errBox.classList.add("hidden");

        const isApply = this.state.guideAuthMode === "apply";
        const submitBtn = guideForm.querySelector("button[type='submit']");
        const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Processing...`;
        }

        try {
          if (isApply) {
            const name = document.getElementById("guide-apply-name").value.trim();
            const location = document.getElementById("guide-apply-location").value.trim();
            const nid = document.getElementById("guide-apply-nid").value.trim();
            const police = document.getElementById("guide-apply-police").value.trim();
            const phone = document.getElementById("guide-apply-phone").value.trim();
            const password = document.getElementById("guide-apply-password")?.value || "guide123";
            const indigenous = document.getElementById("guide-apply-indigenous")?.value.trim() || "";

            const res = await api.register({
              name,
              contact: phone,
              password,
              role: "guide",
              baseLocation: location,
              nidNumber: nid,
              policeClearanceNo: police,
              indigenousCommunity: indigenous,
              avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
              dailyRate: 1500,
              badges: ["NID Uploaded", "Awaiting Police Clearance Verification"]
            });

            if (res && res.ok && res.user) {
              const newGuideApp = {
                id: res.user.id || `guide-${Date.now()}`,
                name: res.user.name,
                avatar: res.user.avatar,
                baseLocation: location,
                verificationStatus: "pending",
                nidNumber: nid,
                policeClearanceNo: police,
                phone,
                dailyRate: 1500,
                badges: ["NID Uploaded", "Awaiting Police Clearance Verification"]
              };

              this.setState({
                pendingGuidesList: [newGuideApp, ...this.state.pendingGuidesList],
                auth: { ...this.state.auth, guide: res.user },
                guideAuthMode: "signin"
              });
              showToast("Accreditation submitted and stored in SQLite database!", "success");
            } else {
              if (errBox && errMsg) {
                errMsg.textContent = (res && res.error) || "Accreditation submission failed.";
                errBox.classList.remove("hidden");
              } else {
                showToast((res && res.error) || "Application failed", "error");
              }
            }
          } else {
            const contact = document.getElementById("guide-contact-input").value.trim();
            const password = document.getElementById("guide-password-input").value;
            const res = await api.login({
              contact,
              password,
              role: "guide"
            });
            if (res && res.ok && res.user) {
              this.setState({
                auth: { ...this.state.auth, guide: res.user }
              });
              showToast(`Logged in to Guide Portal: Welcome ${res.user.name}!`, "success");
            } else {
              if (errBox && errMsg) {
                errMsg.textContent = (res && res.error) || "Invalid guide mobile number or PIN.";
                errBox.classList.remove("hidden");
              } else {
                showToast((res && res.error) || "Invalid credentials", "error");
              }
            }
          }
        } catch (err) {
          console.error("Guide auth error:", err);
          if (errBox && errMsg) {
            errMsg.textContent = "Unable to connect to backend server. Ensure python3 server.py is running.";
            errBox.classList.remove("hidden");
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
        }
      });
    }

    // Admin Login Form Submit
    const adminForm = document.getElementById("admin-login-form");
    if (adminForm) {
      adminForm.addEventListener("submit", async e => {
        e.preventDefault();
        const errBox = document.getElementById("admin-auth-error");
        const errMsg = document.getElementById("admin-auth-error-msg");
        if (errBox) errBox.classList.add("hidden");

        const email = document.getElementById("admin-email-input").value.trim();
        const password = document.getElementById("admin-password-input").value;
        const twoFa = document.getElementById("admin-2fa-input").value.trim();

        if (twoFa !== "729104" && twoFa.length < 6) {
          if (errBox && errMsg) {
            errMsg.textContent = "Invalid 2FA security passkey code.";
            errBox.classList.remove("hidden");
          }
          return;
        }

        const submitBtn = adminForm.querySelector("button[type='submit']");
        const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Verifying clearance...`;
        }

        try {
          const res = await api.login({
            contact: email,
            password,
            role: "admin"
          });
          if (res && res.ok && res.user) {
            this.setState({
              auth: { ...this.state.auth, admin: res.user }
            });
            showToast("Identity Verified via SQLite DB: Welcome to Admin Control Center", "success");
          } else {
            if (errBox && errMsg) {
              errMsg.textContent = (res && res.error) || "Access Denied: Invalid administrator credentials";
              errBox.classList.remove("hidden");
            } else {
              showToast((res && res.error) || "Access Denied", "error");
            }
          }
        } catch (err) {
          console.error("Admin auth error:", err);
          if (errBox && errMsg) {
            errMsg.textContent = "Unable to connect to backend server. Ensure python3 server.py is running.";
            errBox.classList.remove("hidden");
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
        }
      });
    }

    // News Portal: Spot selector dropdown
    const newsSpotSelect = document.getElementById("news-spot-filter-select");
    if (newsSpotSelect) {
      newsSpotSelect.addEventListener("change", e => {
        this.setState({ selectedNewsSpot: e.target.value });
      });
    }

    // News Portal: Search input handler
    const newsSearch = document.getElementById("news-search-input");
    if (newsSearch) {
      newsSearch.addEventListener("input", e => {
        this.state.newsSearchQuery = e.target.value;
        const contentArea = document.getElementById("traveler-tab-content");
        if (contentArea && this.state.travelerTab === "news") {
          contentArea.innerHTML = renderTravelerDashboard(this.state).match(/<div class="space-y-6">([\s\S]*?)<\/div>/)[0];
        }
      });
    }

    // Admin Dashboard: Publish Spot News Form
    const publishNewsForm = document.getElementById("publish-spot-news-form");
    if (publishNewsForm) {
      publishNewsForm.addEventListener("submit", e => {
        e.preventDefault();
        const spotId = document.getElementById("news-spot-select").value;
        const spotNameMap = {
          "sajek-valley": "Sajek Valley",
          "tanguar-haor": "Tanguar Haor & Tahirpur",
          "saint-martins": "Saint Martin's Coral Island",
          "keokradong": "Keokradong & Boga Lake",
          "sundarbans": "Sundarbans Mangrove Forest",
          "sreemangal": "Sreemangal & Lawachara"
        };
        const spotThumbMap = {
          "sajek-valley": "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80",
          "tanguar-haor": "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
          "saint-martins": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
          "keokradong": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
          "sundarbans": "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
          "sreemangal": "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80"
        };

        const title = document.getElementById("news-title-input").value;
        const bengaliTitle = document.getElementById("news-bengali-title-input").value || title;
        const category = document.getElementById("news-category-select").value;
        const urgency = document.getElementById("news-urgency-select").value;
        const source = document.getElementById("news-source-input").value;
        const summary = document.getElementById("news-summary-input").value;
        const newsContent = document.getElementById("news-content-input").value;

        const newArticle = {
          id: `news-${Date.now()}`,
          spotId,
          spotName: spotNameMap[spotId] || "Bangladesh Spot",
          division: "Tourism Zone",
          title,
          bengaliTitle,
          category,
          urgency,
          publishedAt: "Just now",
          date: new Date().toISOString().split("T")[0],
          source,
          verifiedSource: true,
          thumbnail: spotThumbMap[spotId] || "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
          summary,
          content: newsContent
        };

        const currentNews = this.state.spotNewsList || spotNewsData;
        this.setState({
          spotNewsList: [newArticle, ...currentNews]
        });

        showToast(`Live update published for ${newArticle.spotName}!`, "success");
      });
    }

    // Search input handler
    const searchInput = document.getElementById("destination-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", e => {
        this.state.searchQuery = e.target.value;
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

    // Pool search input handler
    const poolSearch = document.getElementById("pool-search-input");
    if (poolSearch) {
      poolSearch.addEventListener("input", e => {
        this.state.poolSearchQuery = e.target.value;
        const contentArea = document.getElementById("traveler-tab-content");
        if (contentArea && this.state.travelerTab === "pool") {
          contentArea.innerHTML = renderTravelerDashboard(this.state).match(/<div class="space-y-6">([\s\S]*?)<\/div>/)[0];
        }
      });
    }

    // 2G SOS dropdown update listeners
    const updateSosPreview = () => {
      const loc = document.getElementById("sos-location-select")?.value;
      const nature = document.getElementById("sos-nature-select")?.value;
      const preview = document.getElementById("sos-sms-preview");
      const link = document.getElementById("native-sms-link");
      const name = this.state.auth?.traveler?.name || "Farhan Karim";
      const phone = this.state.auth?.traveler?.phone || "+880 1711-234567";
      if (loc && nature && preview && link) {
        const msg = `[BHROMON-SOS] ${name} (${phone}) NEEDS IMMEDIATE RESCUE at ${loc}. Issue: ${nature}. Low Battery. Please alert Tourist Police 01320163599 & nearest Army Camp.`;
        preview.innerText = msg;
        link.href = `sms:01320163599?body=${encodeURIComponent(msg)}`;
      }
    };
    const sosLoc = document.getElementById("sos-location-select");
    const sosNature = document.getElementById("sos-nature-select");
    if (sosLoc) sosLoc.addEventListener("change", updateSosPreview);
    if (sosNature) sosNature.addEventListener("change", updateSosPreview);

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


  openNewsDetailModal(newsId) {
    const newsList = this.state.spotNewsList || spotNewsData;
    const article = newsList.find(n => n.id === newsId);
    if (!article) return;

    const modalRoot = document.getElementById("modal-root");
    const isBreaking = article.urgency === "Breaking / Alert";
    const isAdvisory = article.urgency === "Advisory";

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
          
          <div class="relative h-60 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-4 overflow-hidden rounded-t-3xl">
            <img src="${article.thumbnail}" alt="${article.title}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
            <button id="close-modal-btn" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center text-sm hover:bg-black/80 transition-colors">
              <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="absolute bottom-4 left-6 right-6 text-white space-y-1">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                  isBreaking ? "bg-rose-600 text-white" : isAdvisory ? "bg-amber-500 text-white" : "bg-purple-700 text-white"
                }">
                  ${article.urgency}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-purple-200">
                  <i class="fa-solid fa-location-dot mr-1"></i>${article.spotName}
                </span>
              </div>
              <h2 class="text-xl sm:text-2xl font-black leading-tight mt-1">${article.title}</h2>
              <p class="text-xs text-purple-200 font-semibold">${article.bengaliTitle}</p>
            </div>
          </div>

          <!-- Metadata Banner -->
          <div class="bg-purple-50/70 p-3.5 rounded-2xl border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center text-xs">
                <i class="fa-solid fa-building-shield"></i>
              </div>
              <div>
                <div class="font-bold text-slate-900">${article.source}</div>
                <div class="text-[10px] text-purple-700 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>Official Verified Authority</div>
              </div>
            </div>
            <div class="text-[11px] text-slate-500 sm:text-right">
              <div>Published: <strong>${article.publishedAt}</strong></div>
              <div>Category: <span class="font-semibold text-purple-800">${article.category}</span></div>
            </div>
          </div>

          <!-- Content Body -->
          <div class="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p class="font-semibold text-slate-900 bg-slate-50 p-3 rounded-xl border border-slate-100">
              ${article.summary}
            </p>
            <div class="whitespace-pre-line space-y-2">
              ${article.content}
            </div>
          </div>

          <!-- Action Footer -->
          <div class="pt-4 border-t border-purple-100 flex items-center justify-between gap-3">
            <button id="close-modal-footer-btn" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">
              Dismiss
            </button>
            <div class="flex items-center gap-2">
              <button 
                id="news-jump-routes-btn"
                class="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 text-xs font-bold transition-all">
                <i class="fa-solid fa-route mr-1"></i>Check Transit Routes
              </button>
              <button 
                id="news-jump-spot-btn"
                class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20">
                <i class="fa-solid fa-map-pin mr-1"></i>Explore Spot
              </button>
            </div>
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
    document.getElementById("news-jump-routes-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
      const spotId = article.spotId;
      const matched = routesData.find(
        r => r.destinationId === spotId || r.id === spotId || r.id === `dhaka-to-${spotId}`
      );
      const routeId = matched ? matched.id : routesData[0].id;
      this.setState({ travelerTab: "routes", selectedRouteId: routeId });
    });
    document.getElementById("news-jump-spot-btn").addEventListener("click", () => {
      modalRoot.innerHTML = "";
      this.setState({ travelerTab: "destinations" });
    });
  }

  openStayBookingModal(stayId) {
    const stay = staysData.find(s => s.id === stayId);
    if (!stay) return;

    const modalRoot = document.getElementById("modal-root");
    const traveler = this.state.auth?.traveler || {
      name: "Farhan Karim",
      phone: "+880 1711-234567"
    };

    let selectedRoomPrice = stay.roomTypes && stay.roomTypes.length > 0 ? stay.roomTypes[0].price : stay.pricePerNight;
    let nights = 2;
    let appliedDiscount = 0;
    let appliedPromo = "";
    let isAdvanceToken = false;

    const renderPriceBreakdown = () => {
      const subtotal = selectedRoomPrice * nights;
      const finalTotal = Math.max(0, subtotal - appliedDiscount);
      const payableNow = isAdvanceToken ? Math.round(finalTotal * 0.20) : finalTotal;
      const dueOnArrival = isAdvanceToken ? finalTotal - payableNow : 0;

      const subtotalEl = document.getElementById("booking-subtotal-val");
      const discountEl = document.getElementById("booking-discount-row");
      const discountValEl = document.getElementById("booking-discount-val");
      const totalEl = document.getElementById("booking-total-val");
      const payableEl = document.getElementById("booking-payable-val");
      const dueRowEl = document.getElementById("booking-due-row");
      const dueValEl = document.getElementById("booking-due-val");

      if (subtotalEl) subtotalEl.innerText = formatBDT(subtotal);
      if (totalEl) totalEl.innerText = formatBDT(finalTotal);
      if (payableEl) payableEl.innerText = formatBDT(payableNow);
      
      if (discountEl && discountValEl) {
        if (appliedDiscount > 0) {
          discountEl.classList.remove("hidden");
          discountValEl.innerText = `-${formatBDT(appliedDiscount)}`;
        } else {
          discountEl.classList.add("hidden");
        }
      }

      if (dueRowEl && dueValEl) {
        if (isAdvanceToken) {
          dueRowEl.classList.remove("hidden");
          dueValEl.innerText = formatBDT(dueOnArrival);
        } else {
          dueRowEl.classList.add("hidden");
        }
      }
    };

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 my-6 max-h-[92vh] overflow-y-auto text-slate-900">
          
          <!-- Header -->
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div>
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-mono">
                  ${stay.type}
                </span>
                <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  <i class="fa-solid fa-circle-check mr-1"></i>Verified Host: ${stay.hostName || "Authorized Manager"}
                </span>
              </div>
              <h3 class="text-xl font-black text-slate-900 mt-1">${stay.name}</h3>
              <p class="text-xs text-slate-500">${stay.location}</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="stay-booking-form" class="space-y-4 text-xs">
            
            <!-- Dates & Nights -->
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Check-in Date</label>
                <input 
                  type="date" 
                  id="stay-checkin-date" 
                  required 
                  value="2026-10-24" 
                  class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-purple-600" 
                />
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Check-out Date</label>
                <input 
                  type="date" 
                  id="stay-checkout-date" 
                  required 
                  value="2026-10-26" 
                  class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-purple-600" 
                />
              </div>
            </div>

            <!-- Room Category Selection -->
            ${
              stay.roomTypes && stay.roomTypes.length > 0
                ? `
              <div>
                <label class="block font-bold text-slate-700 mb-1">Select Room / Cabin Type</label>
                <select id="stay-room-type-select" class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-semibold text-slate-800 focus:ring-2 focus:ring-purple-600">
                  ${stay.roomTypes.map((rt, idx) => `
                    <option value="${rt.price}" data-room-name="${rt.name}">
                      ${rt.name} (${rt.capacity}) — ৳ ${rt.price}/night
                    </option>
                  `).join("")}
                </select>
              </div>
            `
                : ""
            }

            <div>
              <label class="block font-bold text-slate-700 mb-1">Lead Traveler Full Name & NID / Smart Card</label>
              <input 
                type="text" 
                id="stay-guest-name" 
                required 
                value="${traveler.name} (NID: 1994********4921)" 
                class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-medium text-slate-800 focus:ring-2 focus:ring-purple-600" 
              />
            </div>

            <!-- Working Bangladesh Promo Voucher -->
            <div class="p-3 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-1.5">
              <label class="block font-bold text-purple-950 text-[11px] flex items-center justify-between">
                <span>Have a Promo Voucher? (Try: BHROMON2026 or PROTHOM500)</span>
                <span id="promo-status-badge" class="hidden text-emerald-700 font-extrabold text-[10px]">Applied!</span>
              </label>
              <div class="flex items-center gap-2">
                <input 
                  type="text" 
                  id="promo-code-input" 
                  placeholder="e.g. BHROMON2026" 
                  class="flex-1 p-2 bg-white border border-purple-200 rounded-xl uppercase font-mono font-bold text-purple-950 text-xs focus:ring-2 focus:ring-purple-600"
                />
                <button 
                  type="button" 
                  id="apply-promo-btn" 
                  class="px-3.5 py-2 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-xl text-xs transition-all shadow-sm">
                  Apply
                </button>
              </div>
            </div>

            <!-- Payment Type Option -->
            <div class="space-y-1.5">
              <label class="block font-bold text-slate-700">Payment Option</label>
              <div class="grid grid-cols-2 gap-2">
                <label class="flex items-center gap-2 p-3 rounded-2xl border-2 border-purple-600 bg-purple-50/40 cursor-pointer text-xs">
                  <input type="radio" name="paymentTypeOption" value="token" checked class="text-purple-700" />
                  <div>
                    <div class="font-black text-purple-950">20% Advance Token</div>
                    <div class="text-[10px] text-slate-500">Pay balance on check-in</div>
                  </div>
                </label>
                <label class="flex items-center gap-2 p-3 rounded-2xl border border-purple-100 bg-white cursor-pointer text-xs">
                  <input type="radio" name="paymentTypeOption" value="full" class="text-purple-700" />
                  <div>
                    <div class="font-bold text-slate-800">100% Full Payment</div>
                    <div class="text-[10px] text-slate-500">Zero hassle check-in</div>
                  </div>
                </label>
              </div>
            </div>

            <!-- MFS Gateway Selection & Account -->
            <div class="space-y-2">
              <label class="block font-bold text-slate-700">Select Mobile Financial Service</label>
              <div class="grid grid-cols-3 gap-2">
                <label class="flex items-center justify-center p-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 font-bold cursor-pointer hover:bg-rose-100 transition-colors">
                  <input type="radio" name="paymentMethod" value="bKash" checked class="mr-1.5 text-rose-600" /> bKash
                </label>
                <label class="flex items-center justify-center p-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-700 font-bold cursor-pointer hover:bg-amber-100 transition-colors">
                  <input type="radio" name="paymentMethod" value="Nagad" class="mr-1.5 text-amber-600" /> Nagad
                </label>
                <label class="flex items-center justify-center p-2.5 rounded-xl border border-purple-200 bg-purple-50 text-purple-700 font-bold cursor-pointer hover:bg-purple-100 transition-colors">
                  <input type="radio" name="paymentMethod" value="Rocket" class="mr-1.5 text-purple-600" /> Rocket
                </label>
              </div>

              <div>
                <label class="block font-medium text-slate-500 mb-0.5 text-[11px]">MFS Account Number</label>
                <input 
                  type="text" 
                  id="mfs-account-number" 
                  required 
                  value="01711234567" 
                  placeholder="01XXXXXXXXX" 
                  class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-mono font-bold text-slate-800 focus:ring-2 focus:ring-purple-600" 
                />
              </div>
            </div>

            <!-- Dynamic Pricing Summary Card -->
            <div class="bg-slate-900 text-white p-4 rounded-2xl space-y-2 text-xs">
              <div class="flex justify-between text-slate-400">
                <span>Room Rate (<span id="stay-nights-label">2</span> Nights):</span>
                <span id="booking-subtotal-val">${formatBDT(selectedRoomPrice * nights)}</span>
              </div>
              <div id="booking-discount-row" class="hidden flex justify-between text-emerald-400 font-bold">
                <span>Voucher Discount (<span id="promo-name-label"></span>):</span>
                <span id="booking-discount-val">-৳ 0</span>
              </div>
              <div class="flex justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span>Service Fee & Generator Backup:</span>
                <span class="text-emerald-400">৳ 0 (Complimentary)</span>
              </div>
              <div class="flex justify-between font-bold text-slate-300 pt-1">
                <span>Total Package Cost:</span>
                <span id="booking-total-val" class="text-white">${formatBDT(selectedRoomPrice * nights)}</span>
              </div>
              <div id="booking-due-row" class="flex justify-between text-amber-300 text-[11px]">
                <span>Balance Due at Cottage:</span>
                <span id="booking-due-val">${formatBDT((selectedRoomPrice * nights) * 0.80)}</span>
              </div>
              <div class="flex justify-between font-extrabold text-sm text-emerald-400 pt-1 border-t border-slate-800">
                <span>Amount Payable Now:</span>
                <span id="booking-payable-val">${formatBDT((selectedRoomPrice * nights) * 0.20)}</span>
              </div>
            </div>

            <button 
              type="submit" 
              class="w-full py-3.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-black text-sm shadow-xl shadow-purple-700/25 transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-lock text-sm"></i>
              <span>Pay & Secure Room via MFS</span>
            </button>
          </form>

        </div>
      </div>
    `;

    isAdvanceToken = true; // default token mode

    // Date change handler to calculate nights
    const checkinEl = document.getElementById("stay-checkin-date");
    const checkoutEl = document.getElementById("stay-checkout-date");
    const nightsLabelEl = document.getElementById("stay-nights-label");

    const updateNights = () => {
      const d1 = new Date(checkinEl.value);
      const d2 = new Date(checkoutEl.value);
      const diffTime = d2.getTime() - d1.getTime();
      const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
      nights = diffDays;
      if (nightsLabelEl) nightsLabelEl.innerText = nights;
      renderPriceBreakdown();
    };

    checkinEl?.addEventListener("change", updateNights);
    checkoutEl?.addEventListener("change", updateNights);

    // Room select change handler
    const roomSelectEl = document.getElementById("stay-room-type-select");
    if (roomSelectEl) {
      roomSelectEl.addEventListener("change", e => {
        selectedRoomPrice = parseInt(e.target.value) || stay.pricePerNight;
        renderPriceBreakdown();
      });
    }

    // Payment option toggle handler
    const paymentRadios = document.querySelectorAll("input[name='paymentTypeOption']");
    paymentRadios.forEach(radio => {
      radio.addEventListener("change", e => {
        isAdvanceToken = e.target.value === "token";
        renderPriceBreakdown();
      });
    });

    // Promo code handler
    const promoInput = document.getElementById("promo-code-input");
    const applyPromoBtn = document.getElementById("apply-promo-btn");
    const promoBadgeEl = document.getElementById("promo-status-badge");
    const promoNameLabelEl = document.getElementById("promo-name-label");

    if (applyPromoBtn && promoInput) {
      applyPromoBtn.addEventListener("click", () => {
        const code = promoInput.value.trim().toUpperCase();
        const subtotal = selectedRoomPrice * nights;

        if (code === "BHROMON2026") {
          appliedDiscount = Math.round(subtotal * 0.10);
          appliedPromo = code;
          if (promoBadgeEl) promoBadgeEl.classList.remove("hidden");
          if (promoNameLabelEl) promoNameLabelEl.innerText = "10% OFF";
          showToast("Promo 'BHROMON2026' applied: 10% Discount!", "success");
        } else if (code === "PROTHOM500") {
          appliedDiscount = 500;
          appliedPromo = code;
          if (promoBadgeEl) promoBadgeEl.classList.remove("hidden");
          if (promoNameLabelEl) promoNameLabelEl.innerText = "৳ 500 Flat";
          showToast("Promo 'PROTHOM500' applied: ৳ 500 Discount!", "success");
        } else {
          showToast("Invalid promo code. Try BHROMON2026 or PROTHOM500", "error");
        }
        renderPriceBreakdown();
      });
    }

    renderPriceBreakdown();

    // Submit handler
    const form = document.getElementById("stay-booking-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const subtotal = selectedRoomPrice * nights;
        const finalTotal = Math.max(0, subtotal - appliedDiscount);
        const payableNow = isAdvanceToken ? Math.round(finalTotal * 0.20) : finalTotal;
        const selectedRoomOption = roomSelectEl ? roomSelectEl.options[roomSelectEl.selectedIndex].getAttribute("data-room-name") : "Standard Room";

        const newBooking = {
          id: `bk-stay-${Date.now()}`,
          type: "stay",
          title: `${stay.name} (${selectedRoomOption})`,
          amount: payableNow,
          totalAmount: finalTotal,
          date: `${checkinEl.value} to ${checkoutEl.value} (${nights} Nights)`,
          guests: 2,
          location: stay.location,
          trxId: `BKASH-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          paymentMode: isAdvanceToken ? "20% Advance Token Paid (Balance at counter)" : "Full Payment Completed"
        };

        this.setState({
          userBookings: [newBooking, ...(this.state.userBookings || [])],
          travelerTab: "my-trips"
        });

        modalRoot.innerHTML = "";
        showToast(`Booking Confirmed for ${stay.name}! Added to My Trips.`, "success");
      });
    }

    document.getElementById("close-modal-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
  }

  openHireGuideModal(guideId) {
    const guide = guidesData.find(g => g.id === guideId);
    if (!guide) return;

    const modalRoot = document.getElementById("modal-root");
    const packages = guide.packageOfferings || [
      { title: "Standard Day Guided Tour", price: guide.dailyRate, duration: "1 Day" }
    ];

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 my-6 max-h-[92vh] overflow-y-auto text-slate-900">
          
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div class="flex items-center gap-3">
              <img src="${guide.avatar}" class="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-600 shrink-0" />
              <div>
                <div class="flex items-center gap-1.5">
                  <h3 class="text-base font-extrabold text-slate-900">${guide.name}</h3>
                  <span class="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                    <i class="fa-solid fa-circle-check text-purple-600 mr-1"></i>NID Verified
                  </span>
                </div>
                <p class="text-xs text-slate-500">${guide.baseLocation} • ${formatBDT(guide.dailyRate)}/day</p>
              </div>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="hire-guide-form" class="space-y-4 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Select Guide Expedition Package</label>
              <select id="guide-package-select" class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-purple-600">
                ${packages.map(pkg => `
                  <option value="${pkg.price}" data-pkg-title="${pkg.title}">
                    ${pkg.title} (${pkg.duration}) — ৳ ${pkg.price}
                  </option>
                `).join("")}
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Tour Start Date</label>
                <input type="date" required value="2026-11-05" class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-purple-600" />
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Group Size</label>
                <select class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-purple-600">
                  <option>1-3 Travelers</option>
                  <option>4-6 Travelers (Standard Team)</option>
                  <option>7-12 Travelers (Large Group)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Target Checkpoints & Assistance Needed</label>
              <input 
                type="text" 
                required 
                value="${guide.specialties ? guide.specialties.join(', ') : 'Army Checkpoint Clearance'}" 
                class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl font-medium text-slate-800 focus:ring-2 focus:ring-purple-600" 
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Special Requirements (e.g. NID permit assist, elderly pacing)</label>
              <textarea 
                rows="2" 
                placeholder="We have 2 foreign passport holders needing DC office clearance and 4x4 booking assist." 
                class="w-full p-2.5 bg-purple-50/50 border border-purple-100 rounded-xl text-slate-800 focus:ring-2 focus:ring-purple-600"></textarea>
            </div>

            <div class="p-3.5 bg-purple-950 text-white rounded-2xl flex items-center justify-between">
              <div>
                <div class="text-[10px] text-purple-300 font-bold uppercase">Estimated Guide Honorarium</div>
                <div class="text-[11px] text-slate-400">Fixed union standard daily tariff</div>
              </div>
              <div id="guide-fee-val" class="text-lg font-black text-emerald-400">
                ${formatBDT(packages[0].price)}
              </div>
            </div>

            <button 
              type="submit" 
              class="w-full py-3.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-black text-sm shadow-xl shadow-purple-700/25 transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-paper-plane"></i>
              <span>Send Booking Request to Guide</span>
            </button>
          </form>

        </div>
      </div>
    `;

    const pkgSelect = document.getElementById("guide-package-select");
    const feeValEl = document.getElementById("guide-fee-val");
    if (pkgSelect && feeValEl) {
      pkgSelect.addEventListener("change", e => {
        feeValEl.innerText = formatBDT(parseInt(e.target.value) || guide.dailyRate);
      });
    }

    document.getElementById("close-modal-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });

    document.getElementById("hire-guide-form")?.addEventListener("submit", e => {
      e.preventDefault();
      const pkgTitle = pkgSelect ? pkgSelect.options[pkgSelect.selectedIndex].getAttribute("data-pkg-title") : "Tour Guide Service";
      const pkgPrice = pkgSelect ? parseInt(pkgSelect.value) : guide.dailyRate;

      const newBooking = {
        id: `bk-guide-${Date.now()}`,
        type: "guide",
        title: `${guide.name} — ${pkgTitle}`,
        amount: pkgPrice,
        date: "05 Nov 2026",
        guests: 4,
        location: guide.baseLocation,
        trxId: `GUIDE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      };

      this.setState({
        userBookings: [newBooking, ...(this.state.userBookings || [])],
        travelerTab: "my-trips"
      });

      modalRoot.innerHTML = "";
      showToast(`Request sent to ${guide.name}! They will contact you shortly via phone or WhatsApp.`, "success");
    });
  }

  openAskQuestionModal() {
    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 border-purple-100 space-y-5">
          
          <div class="flex items-start justify-between border-b border-purple-100/60 border-purple-100 pb-3">
            <div>
              <h3 class="text-base font-bold text-slate-900 text-slate-900">Ask Local Community & Guides</h3>
              <p class="text-xs text-slate-500">Get timely updates on weather, road conditions, and permits</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="ask-community-form" class="space-y-4 text-xs">
            <div>
              <label class="block font-semibold text-slate-700 text-slate-600 mb-1">Question Title</label>
              <input type="text" id="comm-title-input" required placeholder="e.g. Is the Thanchi to Nafakhum boat operating today?" class="w-full px-3 py-2 bg-purple-50/30 bg-purple-50/40 border border-purple-100 border-purple-100 rounded-xl" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 text-slate-600 mb-1">Category</label>
                <select id="comm-category-select" class="w-full px-3 py-2 bg-purple-50/30 bg-purple-50/40 border border-purple-100 border-purple-100 rounded-xl">
                  <option>Road & Transit</option>
                  <option>Weather & Water Level</option>
                  <option>Permits & Security</option>
                  <option>Stay & Food</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold text-slate-700 text-slate-600 mb-1">Location / Zone</label>
                <input type="text" id="comm-location-input" required placeholder="e.g. Bandarban, Sunamganj" class="w-full px-3 py-2 bg-purple-50/30 bg-purple-50/40 border border-purple-100 border-purple-100 rounded-xl" />
              </div>
            </div>

            <div>
              <label class="block font-semibold text-slate-700 text-slate-600 mb-1">Details</label>
              <textarea id="comm-details-input" rows="3" required placeholder="Explain your travel plan, vehicle type, and exact queries..." class="w-full px-3 py-2 bg-purple-50/30 bg-purple-50/40 border border-purple-100 border-purple-100 rounded-xl"></textarea>
            </div>

            <button type="submit" class="w-full py-3 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2">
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
        author: this.state.auth.traveler ? this.state.auth.traveler.name : "Current Traveler",
        authorRole: "Traveler",
        authorAvatar: this.state.auth.traveler ? this.state.auth.traveler.avatar : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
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
    const lang = this.state.lang || "both";
    const spotRoute = routesData.find(
      r => r.destinationId === spotId || r.id === spotId || r.id === `dhaka-to-${spotId}`
    );

    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
          
          <div class="relative h-60 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-4 overflow-hidden rounded-t-3xl">
            <img src="${spot.thumbnail}" alt="${spot.name}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            <button id="close-modal-btn" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center text-sm hover:bg-black/80 transition-colors">
              <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="absolute bottom-4 left-6 right-6 text-white">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-700 text-white">${spot.seasonTag}</span>
              <h2 class="text-2xl font-black mt-1">${tEntity(spot.name, spot.bengaliName, lang)}</h2>
              <p class="text-xs text-purple-200">${spot.district} • ${tDivision(spot.division, lang)}</p>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">${spot.description}</p>

          <!-- Checkpoint protocol -->
          <div class="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
            <div class="font-bold flex items-center gap-1.5 text-amber-800">
              <i class="fa-solid fa-shield-halved"></i>
              <span>${t("entry_protocol_title", lang)}</span>
            </div>
            <p>${spot.entryRules}</p>
          </div>

          <!-- Spot Highlights -->
          <div class="space-y-2">
            <h4 class="font-bold text-xs uppercase tracking-wider text-slate-400">${lang === "bn" ? "প্রধান আকর্ষণসমূহ" : lang === "en" ? "Key Highlights" : "Key Highlights / প্রধান আকর্ষণসমূহ"}</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${spot.highlights.map(h => `
                <div class="text-xs bg-purple-50/40 p-2.5 rounded-xl border border-purple-100 flex items-center gap-2">
                  <i class="fa-solid fa-check text-purple-700"></i>
                  <span>${h}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Verified Transit & Travel Route Breakdown -->
          ${spotRoute ? `
            <div class="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white p-5 rounded-2xl border border-purple-800 shadow-md space-y-3">
              <div class="flex items-center justify-between border-b border-purple-800/60 pb-3 flex-wrap gap-2">
                <div class="flex items-center gap-2.5">
                  <div class="w-8 h-8 rounded-xl bg-purple-600/80 flex items-center justify-center text-white shrink-0 shadow-sm">
                    <i class="fa-solid fa-route text-sm"></i>
                  </div>
                  <div>
                    <h4 class="font-bold text-sm text-white">${lang === "bn" ? "যাতায়াত ও ভ্রমণ রুট পরিকল্পনা" : lang === "en" ? "Official Transit & Travel Route" : "Travel Route / যাতায়াত রুট"}</h4>
                    <p class="text-[11px] text-purple-200 font-medium">${spotRoute.origin} ➔ ${tEntity(spotRoute.destination, spotRoute.bengaliDestination, lang)}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[11px] bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 font-medium text-purple-200">
                    <i class="fa-regular fa-clock mr-1 text-purple-300"></i>${spotRoute.totalDuration}
                  </span>
                  <span class="text-[11px] bg-purple-500/20 px-2.5 py-1 rounded-lg border border-purple-400/30 font-bold text-purple-300">
                    <i class="fa-solid fa-bangladeshi-taka-sign mr-1"></i>${spotRoute.estimatedCost}
                  </span>
                </div>
              </div>

              <p class="text-xs text-purple-100/90 leading-relaxed font-normal">${spotRoute.overview}</p>

              <!-- Step-by-Step Transit Legs Preview -->
              <div class="space-y-2 pt-1">
                <div class="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <i class="fa-solid fa-timeline text-xs text-purple-400"></i>
                  <span>${lang === "bn" ? "ভ্রমণ ধাপসমূহ (ধাপে ধাপে):" : "Transit Legs Breakdown:"}</span>
                </div>
                <div class="space-y-2">
                  ${spotRoute.legs.map((leg) => `
                    <div class="bg-white/10 backdrop-blur-xs p-3 rounded-xl border border-white/10 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div class="flex items-start sm:items-center gap-2.5">
                        <span class="w-6 h-6 rounded-full bg-purple-600 text-white text-[11px] font-bold flex items-center justify-center shrink-0">${leg.step}</span>
                        <div>
                          <div class="font-bold text-white text-xs">${leg.mode} <span class="text-[10px] font-normal text-purple-200">(${leg.provider})</span></div>
                          <div class="text-[11px] text-purple-200"><i class="fa-solid fa-location-dot mr-1 text-purple-400"></i>${leg.from} ➔ <i class="fa-solid fa-flag-checkered mr-1 text-rose-400"></i>${leg.to}</div>
                        </div>
                      </div>
                      <div class="text-[11px] sm:text-right shrink-0 font-medium text-purple-300 bg-purple-950/60 sm:bg-transparent p-1.5 sm:p-0 rounded-lg">
                        <span>${leg.duration}</span> • <span class="font-bold text-amber-300">${leg.approxCost}</span>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>

              ${spotRoute.tips && spotRoute.tips.length > 0 ? `
                <div class="pt-2 border-t border-purple-800/40 text-[11px] text-purple-200 space-y-1">
                  <span class="font-bold text-white"><i class="fa-regular fa-lightbulb text-amber-300 mr-1"></i>${lang === "bn" ? "ভ্রমণ টিপস:" : "Key Tip:"}</span> ${spotRoute.tips[0]}
                </div>
              ` : ""}
            </div>
          ` : ""}

          <div class="pt-3 border-t border-purple-100 flex items-center justify-between gap-2">
            <span class="text-[11px] text-slate-400 hidden sm:inline"><i class="fa-solid fa-map-pin text-purple-600 mr-1"></i>Dhaka ➔ ${spot.name}</span>
            <div class="flex items-center gap-2">
              <button id="close-modal-footer-btn" class="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors">
                ${t("close", lang)}
              </button>
              <button id="modal-route-btn" class="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-800 hover:to-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm">
                <i class="fa-solid fa-route text-xs"></i>
                <span>${lang === "bn" ? "পূর্ণাঙ্গ মাল্টি-মোডাল রুটে যান" : lang === "en" ? "Open Full Route Planner" : "Route Planner / পূর্ণাঙ্গ রুট"}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("close-modal-footer-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("modal-route-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
      const matched = routesData.find(
        r => r.destinationId === spotId || r.id === spotId || r.id === `dhaka-to-${spotId}`
      );
      const routeId = matched ? matched.id : routesData[0].id;
      this.setState({ travelerTab: "routes", selectedRouteId: routeId });
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`Route planned: Dhaka ➔ ${matched ? matched.destination : "Destination"}`, "info");
    });
  }

  openDistinctiveRouteModal(destIdOrRouteId) {
    const matched = routesData.find(
      r => r.destinationId === destIdOrRouteId || 
           r.id === destIdOrRouteId || 
           r.id === `dhaka-to-${destIdOrRouteId}` ||
           `dhaka-to-${r.destinationId}` === destIdOrRouteId
    ) || routesData[0];
    
    const dest = destinationsData.find(
      d => d.id === matched.destinationId || d.id === destIdOrRouteId
    ) || null;
    const lang = this.state.lang || "both";

    const getLegIcon = (mode) => {
      const m = (mode || "").toLowerCase();
      if (m.includes("bus")) return "fa-bus";
      if (m.includes("train")) return "fa-train";
      if (m.includes("boat") || m.includes("dinghy") || m.includes("trawler") || m.includes("canoe") || m.includes("steamer") || m.includes("cruiser") || m.includes("vessel")) return "fa-ship";
      if (m.includes("jeep") || m.includes("chander gari") || m.includes("4x4") || m.includes("mahindra")) return "fa-truck-pickup";
      if (m.includes("cng") || m.includes("auto-rickshaw") || m.includes("easy-bike") || m.includes("rickshaw") || m.includes("van") || m.includes("tomtom") || m.includes("bike")) return "fa-motorcycle";
      if (m.includes("trek") || m.includes("walk") || m.includes("hiking") || m.includes("stairs")) return "fa-person-hiking";
      if (m.includes("convoy") || m.includes("escort")) return "fa-shield-halved";
      return "fa-route";
    };

    const modalRoot = document.getElementById("modal-root");
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
        <div class="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
          
          <!-- Modal Header Banner -->
          <div class="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 p-6 sm:p-7 rounded-t-3xl bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden shadow-md">
            ${dest && dest.thumbnail ? `
              <img src="${dest.thumbnail}" alt="${matched.destination}" class="absolute inset-0 w-full h-full object-cover opacity-25 filter blur-xs" />
            ` : ""}
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/80 to-transparent"></div>
            
            <button id="close-route-modal-btn" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm transition-colors border border-white/20">
              <i class="fa-solid fa-xmark"></i>
            </button>

            <div class="relative z-10 space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm flex items-center gap-1.5">
                  <i class="fa-solid fa-route text-amber-300 text-[11px]"></i>
                  <span>${lang === "bn" ? "প্রকৃত ভ্রমণ রুট পরিকল্পনা" : "Authentic Distinctive Route Plan"}</span>
                </span>
                ${dest ? `<span class="px-2.5 py-0.5 rounded-full text-xs bg-white/10 text-purple-200 border border-white/10">${dest.district}</span>` : ""}
              </div>

              <h2 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                ${matched.origin} ➔ ${tEntity(matched.destination, matched.bengaliDestination, lang)}
              </h2>

              <div class="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                <span class="bg-white/10 border border-white/15 px-3 py-1 rounded-xl text-purple-200 font-semibold flex items-center gap-1.5">
                  <i class="fa-regular fa-clock text-purple-400"></i>
                  <span>${matched.totalDuration}</span>
                </span>
                <span class="bg-purple-600/30 border border-purple-400/30 px-3 py-1 rounded-xl text-amber-300 font-bold flex items-center gap-1.5">
                  <i class="fa-solid fa-bangladeshi-taka-sign"></i>
                  <span>${matched.estimatedCost}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Overview -->
          <div class="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
            <span class="font-bold text-purple-900 block mb-1 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <i class="fa-solid fa-compass text-purple-700"></i>
              <span>${lang === "bn" ? "ভ্রমণ সারসংক্ষেপ ও রুট মানচিত্র" : "Journey Overview & Transit Roadmap"}</span>
            </span>
            ${matched.overview}
          </div>

          <!-- Distinctive Step-by-Step Legs Breakdown -->
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                <i class="fa-solid fa-timeline text-purple-700"></i>
                <span>${lang === "bn" ? "ধাপে ধাপে যাতায়াত সংযোগ ও মাধ্যম:" : "Distinctive Step-by-Step Transit Legs:"}</span>
              </h3>
              <span class="text-[11px] font-bold text-purple-800 bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200">
                ${matched.legs.length} ${lang === "bn" ? "টি ধাপ" : "Steps"}
              </span>
            </div>

            <div class="space-y-3">
              ${matched.legs.map((leg) => `
                <div class="bg-white p-4 rounded-2xl border border-purple-100/90 shadow-xs hover:border-purple-300 transition-colors space-y-2">
                  <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                      <span class="w-8 h-8 rounded-xl bg-purple-700 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs">
                        ${leg.step}
                      </span>
                      <div>
                        <h4 class="font-bold text-sm text-slate-900 leading-snug flex items-center gap-1.5">
                          <i class="fa-solid ${getLegIcon(leg.mode)} text-purple-700 text-xs"></i>
                          <span>${leg.mode}</span>
                        </h4>
                        <span class="text-[11px] text-purple-800 font-semibold">${leg.provider}</span>
                      </div>
                    </div>
                    <div class="text-right shrink-0">
                      <div class="text-xs font-extrabold text-slate-800">${leg.duration}</div>
                      <div class="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 inline-block mt-0.5">${leg.approxCost}</div>
                    </div>
                  </div>

                  <!-- Stations -->
                  <div class="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2 flex-wrap">
                    <span class="font-medium text-slate-800"><i class="fa-solid fa-location-dot text-purple-700 mr-1"></i>${leg.from}</span>
                    <i class="fa-solid fa-arrow-right text-[10px] text-slate-400"></i>
                    <span class="font-medium text-slate-800"><i class="fa-solid fa-flag-checkered text-rose-500 mr-1"></i>${leg.to}</span>
                  </div>

                  <!-- Notes -->
                  <p class="text-xs text-slate-600 bg-purple-50/30 p-2.5 rounded-xl border border-purple-100/60 leading-relaxed font-normal">
                    <i class="fa-solid fa-circle-info text-purple-700 mr-1.5"></i>${leg.notes}
                  </p>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Essential Tips -->
          ${matched.tips && matched.tips.length > 0 ? `
            <div class="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-950 space-y-2">
              <div class="font-bold flex items-center gap-1.5 text-amber-900">
                <i class="fa-regular fa-lightbulb text-amber-600 text-sm"></i>
                <span>${lang === "bn" ? "ভ্রমণ টিপস ও নিরাপত্তা নির্দেশিকা" : "Essential Transit Tips & Safety"}</span>
              </div>
              <ul class="list-disc list-inside space-y-1 text-amber-900/90 leading-relaxed">
                ${matched.tips.map(tip => `<li>${tip}</li>`).join("")}
              </ul>
            </div>
          ` : ""}

          <!-- Action Footer -->
          <div class="pt-3 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button id="close-route-modal-footer-btn" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors">
              ${t("close", lang)}
            </button>
            <button id="modal-jump-full-route-btn" data-route-id="${matched.id}" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-800 hover:to-indigo-700 text-white text-xs font-extrabold shadow-md shadow-purple-600/30 transition-all flex items-center justify-center gap-2">
              <i class="fa-solid fa-route text-amber-300"></i>
              <span>${lang === "bn" ? "পূর্ণাঙ্গ মাল্টি-মোডাল এক্সপ্লোরারে দেখুন" : lang === "en" ? "Open in Full Multi-Modal Route Explorer" : "Multi-Modal Explorer / সম্পূর্ণ রুটে যান"}</span>
              <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>

        </div>
      </div>
    `;

    document.getElementById("close-route-modal-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("close-route-modal-footer-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
    document.getElementById("modal-jump-full-route-btn")?.addEventListener("click", (e) => {
      modalRoot.innerHTML = "";
      const routeId = e.currentTarget.getAttribute("data-route-id");
      this.setState({ travelerTab: "routes", selectedRouteId: routeId });
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`Switched to Route: Dhaka ➔ ${matched.destination}`, "info");
    });
  }

  openEmergencyModal() {
    const lang = this.state.lang || "both";
    const modalRoot = document.getElementById("modal-root");
    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-rose-500/30 space-y-5">
          
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-lg">
                <i class="fa-solid fa-phone-volume"></i>
              </div>
              <div>
                <h3 class="text-lg font-extrabold text-slate-900">${t("modal_sos_title", lang)}</h3>
                <p class="text-xs text-slate-500">${t("modal_sos_subtitle", lang)}</p>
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
                <div class="text-xs text-rose-100 font-medium">${t("modal_sos_999", lang)}</div>
              </div>
              <i class="fa-solid fa-phone text-xl"></i>
            </a>

            <a href="tel:01320163599" class="flex items-center justify-between p-4 rounded-2xl bg-purple-700 text-white hover:bg-purple-800 transition-all shadow-lg shadow-emerald-600/30">
              <div>
                <div class="font-black text-lg font-mono">01320-163599</div>
                <div class="text-xs text-purple-200 font-medium">${t("modal_sos_police", lang)}</div>
              </div>
              <i class="fa-solid fa-shield-halved text-xl"></i>
            </a>
          </div>

          <div class="p-3 bg-purple-50/40 rounded-xl text-xs text-slate-600 space-y-1">
            <p>${t("modal_sos_remote_tip", lang)}</p>
          </div>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn")?.addEventListener("click", () => {
      modalRoot.innerHTML = "";
    });
  }

  openPoolSeatRequestModal(poolId) {
    const modalRoot = document.getElementById("modal-root");
    const pools = this.state.userPools || poolsData;
    const pool = pools.find(p => p.id === poolId);
    if (!pool) return;

    const traveler = this.state.auth?.traveler || {
      name: "Farhan Karim",
      phone: "+880 1711-234567"
    };

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 max-h-[90vh] overflow-y-auto">
          
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                ${pool.type}
              </span>
              <h3 class="text-lg font-black text-slate-900 mt-1">Request Seat / Join Ride</h3>
              <p class="text-xs text-slate-500">${pool.title}</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div class="bg-purple-50/50 p-4 rounded-2xl border border-purple-100 space-y-2 text-xs">
            <div class="flex justify-between">
              <span class="text-slate-500">Pickup Location:</span>
              <span class="font-bold text-slate-900">${pool.pickupLocation}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Departure Time:</span>
              <span class="font-bold text-slate-900">${pool.date} • ${pool.departureTime}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">Organizer:</span>
              <span class="font-bold text-purple-900">${pool.organizerName} (${pool.contactPhone})</span>
            </div>
            <div class="flex justify-between border-t border-purple-100/60 pt-2">
              <span class="text-slate-500">Fare per Seat:</span>
              <span class="font-black text-purple-700 text-sm">${formatBDT(pool.costPerSeat)}</span>
            </div>
          </div>

          <form id="pool-seat-request-form" class="space-y-4 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Number of Seats (Max available: ${pool.availableSeats})</label>
              <input 
                type="number" 
                id="pool-seats-input" 
                min="1" 
                max="${pool.availableSeats}" 
                value="1" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Your Name</label>
              <input 
                type="text" 
                id="pool-traveler-name" 
                value="${traveler.name}" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Mobile / WhatsApp Number</label>
              <input 
                type="text" 
                id="pool-traveler-phone" 
                value="${traveler.phone}" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Message for Organizer (Optional)</label>
              <textarea 
                id="pool-note-input" 
                rows="2" 
                placeholder="e.g., We have 1 small backpack each, arriving at Shapla Chottor at 9 AM" 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 focus:ring-2 focus:ring-purple-600"></textarea>
            </div>

            <!-- Price Summary -->
            <div class="p-3 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
              <div>
                <div class="text-[10px] text-purple-300 font-bold uppercase">Total Split Share</div>
                <div class="text-[11px] text-slate-400">Payable to vehicle captain / organizer</div>
              </div>
              <div id="pool-total-calc" class="text-lg font-black text-emerald-400">
                ${formatBDT(pool.costPerSeat)}
              </div>
            </div>

            <div class="flex items-center gap-3 pt-2">
              <button 
                type="button" 
                id="cancel-pool-modal-btn" 
                class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all">
                Cancel
              </button>
              <button 
                type="submit" 
                class="flex-1 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-black shadow-lg shadow-purple-700/20 transition-all">
                Confirm & Reserve Seat
              </button>
            </div>
          </form>

        </div>
      </div>
    `;

    // Dynamic cost calc
    const seatsInput = document.getElementById("pool-seats-input");
    const totalCalc = document.getElementById("pool-total-calc");
    if (seatsInput && totalCalc) {
      seatsInput.addEventListener("input", e => {
        const val = Math.max(1, Math.min(pool.availableSeats, parseInt(e.target.value) || 1));
        totalCalc.innerText = formatBDT(val * pool.costPerSeat);
      });
    }

    const form = document.getElementById("pool-seat-request-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const seats = Math.max(1, Math.min(pool.availableSeats, parseInt(seatsInput.value) || 1));
        const total = seats * pool.costPerSeat;

        // Update pool seat count
        pool.availableSeats -= seats;
        pool.bookedSeats += seats;

        const newBooking = {
          id: `bk-pool-${Date.now()}`,
          type: "pool",
          title: `${pool.title} (${seats} seats)`,
          amount: total,
          date: pool.date,
          guests: seats,
          location: pool.pickupLocation,
          trxId: "POOL-" + Math.random().toString(36).substring(2, 8).toUpperCase()
        };

        const updatedBookings = [newBooking, ...(this.state.userBookings || [])];
        const updatedPools = (this.state.userPools || poolsData).map(p => p.id === pool.id ? pool : p);

        this.setState({
          userPools: updatedPools,
          userBookings: updatedBookings
        });

        modalRoot.innerHTML = "";
        showToast(`Successfully booked ${seats} seat(s) in ${pool.title}! Added to My Trips.`, "success");
      });
    }

    document.getElementById("close-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
    document.getElementById("cancel-pool-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
  }

  openPostPoolModal() {
    const modalRoot = document.getElementById("modal-root");
    const traveler = this.state.auth?.traveler || {
      name: "Farhan Karim",
      phone: "+880 1711-234567"
    };

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 max-h-[90vh] overflow-y-auto">
          
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                Community Pool Creator
              </span>
              <h3 class="text-lg font-black text-slate-900 mt-1">Post a Ride or Boat Share</h3>
              <p class="text-xs text-slate-500">Split your chartered jeep or houseboat costs with other travelers</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <form id="create-pool-form" class="space-y-4 text-xs">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Route / Title</label>
              <input 
                type="text" 
                id="new-pool-title" 
                placeholder="e.g., Khagrachhari to Sajek Valley (Morning Convoy)" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Destination Spot</label>
                <select id="new-pool-spot" class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600">
                  <option value="sajek-valley">Sajek Valley</option>
                  <option value="tanguar-haor">Tanguar Haor</option>
                  <option value="keokradong">Keokradong & Boga Lake</option>
                  <option value="sreemangal">Sreemangal</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-700 mb-1">Vehicle Type</label>
                <select id="new-pool-type" class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600">
                  <option value="Chander Gari (4x4 Jeep)">Chander Gari (4x4 Jeep)</option>
                  <option value="Traditional Houseboat">Traditional Houseboat</option>
                  <option value="Mountain Jeep (Ruma - Boga)">Mountain Jeep (Ruma - Boga)</option>
                  <option value="Speedboat / Trawler">Speedboat / Trawler</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Date</label>
                <input 
                  type="text" 
                  id="new-pool-date" 
                  placeholder="e.g., This Saturday" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label class="block font-bold text-slate-700 mb-1">Departure Time</label>
                <input 
                  type="text" 
                  id="new-pool-time" 
                  placeholder="e.g., 10:30 AM Convoy" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
                />
              </div>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Pickup Location</label>
              <input 
                type="text" 
                id="new-pool-pickup" 
                placeholder="e.g., Shapla Chottor, Khagrachhari" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Total Capacity</label>
                <input 
                  type="number" 
                  id="new-pool-capacity" 
                  value="12" 
                  min="2" 
                  max="30" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
                />
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Available Seats</label>
                <input 
                  type="number" 
                  id="new-pool-available" 
                  value="6" 
                  min="1" 
                  max="30" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
                />
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-1">Cost / Seat (৳)</label>
                <input 
                  type="number" 
                  id="new-pool-cost" 
                  value="850" 
                  min="50" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
                />
              </div>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Contact Phone</label>
              <input 
                type="text" 
                id="new-pool-phone" 
                value="${traveler.phone}" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Description & Preferences</label>
              <textarea 
                id="new-pool-desc" 
                rows="2" 
                placeholder="We reserved a 4x4 open-top Chander Gari for the weekend. Looking for friendly travelers/couples to join!" 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 focus:ring-2 focus:ring-purple-600"></textarea>
            </div>

            <div class="flex items-center gap-3 pt-2">
              <button 
                type="button" 
                id="cancel-post-pool-btn" 
                class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all">
                Cancel
              </button>
              <button 
                type="submit" 
                class="flex-1 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-black shadow-lg shadow-purple-700/20 transition-all">
                Publish Ride Pool
              </button>
            </div>
          </form>

        </div>
      </div>
    `;

    const form = document.getElementById("create-pool-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const spotSelect = document.getElementById("new-pool-spot");
        const spotName = spotSelect.options[spotSelect.selectedIndex].text;
        const total = parseInt(document.getElementById("new-pool-capacity").value) || 12;
        const avail = parseInt(document.getElementById("new-pool-available").value) || 6;
        const booked = Math.max(0, total - avail);

        const newPool = {
          id: `pool-${Date.now()}`,
          spotId: spotSelect.value,
          spotName,
          type: document.getElementById("new-pool-type").value,
          title: document.getElementById("new-pool-title").value,
          organizerName: traveler.name,
          organizerRole: "Verified Traveler",
          organizerAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
          date: document.getElementById("new-pool-date").value,
          departureTime: document.getElementById("new-pool-time").value,
          pickupLocation: document.getElementById("new-pool-pickup").value,
          totalCapacity: total,
          bookedSeats: booked,
          availableSeats: avail,
          costPerSeat: parseInt(document.getElementById("new-pool-cost").value) || 800,
          vehicleDetails: "Community Shared Vehicle • Verified Driver",
          description: document.getElementById("new-pool-desc").value || "Looking for friendly fellow travelers to split vehicle fare fairly.",
          preferences: ["Couples Welcome", "Music Friendly", "Luggage Space Available"],
          contactPhone: document.getElementById("new-pool-phone").value,
          status: "Active"
        };

        const updatedPools = [newPool, ...(this.state.userPools || poolsData)];
        this.setState({ userPools: updatedPools, travelerTab: "pool" });

        modalRoot.innerHTML = "";
        showToast("Ride Pool published to community board!", "success");
      });
    }

    document.getElementById("close-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
    document.getElementById("cancel-post-pool-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
  }

  openMealPreorderModal(dishId) {
    const modalRoot = document.getElementById("modal-root");
    const dish = cuisinesData.find(d => d.id === dishId) || cuisinesData[0];
    const traveler = this.state.auth?.traveler || {
      name: "Farhan Karim",
      phone: "+880 1711-234567"
    };

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-purple-100 space-y-5 max-h-[90vh] overflow-y-auto">
          
          <div class="flex items-start justify-between border-b border-purple-100 pb-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                ${dish.prepTimeHours} Hours Slow-Cooked Embers
              </span>
              <h3 class="text-lg font-black text-slate-900 mt-1">${dish.dishName}</h3>
              <p class="text-xs text-amber-800 font-semibold">${dish.bengaliName}</p>
            </div>
            <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600 text-lg p-1">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div class="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/70 space-y-2 text-xs text-amber-950">
            <div class="font-bold flex items-center gap-1.5">
              <i class="fa-solid fa-kitchen-set text-amber-600"></i>
              <span>Kitchen: ${dish.kitchenSource}</span>
            </div>
            <p class="text-[11px] text-amber-900/80 leading-relaxed">
              ${dish.orderingTip}
            </p>
          </div>

          <form id="meal-preorder-form" class="space-y-4 text-xs">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 mb-1">Number of Platters</label>
                <input 
                  type="number" 
                  id="meal-platter-count" 
                  value="1" 
                  min="1" 
                  max="10" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-bold focus:ring-2 focus:ring-purple-600"
                />
              </div>

              <div>
                <label class="block font-bold text-slate-700 mb-1">Expected Dining Time</label>
                <input 
                  type="text" 
                  id="meal-timing" 
                  placeholder="e.g., Today 1:30 PM (Convoy 1)" 
                  required 
                  class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
                />
              </div>
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Delivery / Dining Location</label>
              <input 
                type="text" 
                id="meal-location" 
                placeholder="e.g., Ruilui Para Cottage Veranda or Tahirpur Houseboat" 
                required 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 mb-1">Special Preferences (e.g. less spice, extra bamboo shoots)</label>
              <input 
                type="text" 
                id="meal-special-notes" 
                placeholder="Traditional mild spice preferred" 
                class="w-full p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-slate-900 font-medium focus:ring-2 focus:ring-purple-600"
              />
            </div>

            <div class="p-3 rounded-2xl bg-purple-950 text-white flex items-center justify-between">
              <div>
                <div class="text-[10px] text-amber-300 font-bold uppercase">Total Pre-Order Total</div>
                <div class="text-[11px] text-purple-200">Payable via bKash / Nagad Token</div>
              </div>
              <div id="meal-total-calc" class="text-lg font-black text-amber-400">
                ${formatBDT(dish.price)}
              </div>
            </div>

            <div class="flex items-center gap-3 pt-2">
              <button 
                type="button" 
                id="cancel-meal-modal-btn" 
                class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all">
                Cancel
              </button>
              <button 
                type="submit" 
                class="flex-1 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-black shadow-lg shadow-purple-700/20 transition-all">
                Confirm Pre-Order
              </button>
            </div>
          </form>

        </div>
      </div>
    `;

    const countInput = document.getElementById("meal-platter-count");
    const totalCalc = document.getElementById("meal-total-calc");
    if (countInput && totalCalc) {
      countInput.addEventListener("input", e => {
        const val = Math.max(1, parseInt(e.target.value) || 1);
        totalCalc.innerText = formatBDT(val * dish.price);
      });
    }

    const form = document.getElementById("meal-preorder-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const platters = Math.max(1, parseInt(countInput.value) || 1);
        const total = platters * dish.price;

        const newBooking = {
          id: `bk-meal-${Date.now()}`,
          type: "meal",
          title: `${dish.dishName} (${platters} platters)`,
          amount: total,
          date: document.getElementById("meal-timing").value,
          guests: platters * 2,
          location: document.getElementById("meal-location").value,
          trxId: "BKASH-" + Math.random().toString(36).substring(2, 8).toUpperCase()
        };

        const updatedBookings = [newBooking, ...(this.state.userBookings || [])];
        this.setState({ userBookings: updatedBookings });

        modalRoot.innerHTML = "";
        showToast(`Pre-ordered ${platters} platter(s) of ${dish.dishName}! Kitchen notified.`, "success");
      });
    }

    document.getElementById("close-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
    document.getElementById("cancel-meal-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
  }

  openShowDriverFareModal(fareId) {
    const modalRoot = document.getElementById("modal-root");
    const fare = fairFaresData.find(f => f.id === fareId) || fairFaresData[0];

    modalRoot.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
        <div class="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-4 border-purple-700 space-y-6 text-slate-900">
          
          <!-- Top Seal Badge -->
          <div class="flex items-center justify-between border-b-2 border-purple-200 pb-3">
            <div class="flex items-center gap-2">
              <div class="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center text-lg font-bold">
                <i class="fa-solid fa-scale-balanced"></i>
              </div>
              <div>
                <div class="text-[11px] font-black text-purple-800 uppercase tracking-wider">বাংলাদেশ পর্যটন ও পরিবহন চার্ট</div>
                <h3 class="text-base font-black text-slate-900">অফিসিয়াল অনুমোদিত ভাড়া তালিকা</h3>
              </div>
            </div>
            <button id="close-modal-btn" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <!-- Driver Display Centerpiece (Large Bengali Font) -->
          <div class="bg-purple-50 p-5 rounded-2xl border-2 border-purple-300 text-center space-y-3">
            <div class="text-xs font-bold text-purple-700 uppercase tracking-wide">রুট ও গন্তব্য</div>
            <h2 class="text-xl sm:text-2xl font-black text-purple-950 leading-tight">
              ${fare.route}
            </h2>
            <div class="inline-block px-3 py-1 rounded-full bg-purple-200/80 text-purple-900 font-bold text-xs">
              <i class="fa-solid fa-van-shuttle mr-1"></i>${fare.vehicleType}
            </div>
          </div>

          <!-- Price Cards -->
          <div class="grid grid-cols-2 gap-3 text-center">
            <div class="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-1">
              <div class="text-[11px] font-bold text-emerald-800 uppercase">শেয়ার্ড সিট ভাড়া</div>
              <div class="text-lg sm:text-xl font-black text-emerald-900">${fare.sharedFare}</div>
            </div>

            <div class="p-4 rounded-2xl bg-purple-50 border-2 border-purple-300 space-y-1">
              <div class="text-[11px] font-bold text-purple-800 uppercase">সম্পূর্ণ রিজার্ভ ভাড়া</div>
              <div class="text-lg sm:text-xl font-black text-purple-900">${fare.reservedFare}</div>
            </div>
          </div>

          <!-- Official Union Guarantee Box -->
          <div class="p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs">
            <div class="flex items-center gap-1.5 font-bold text-amber-400">
              <i class="fa-solid fa-shield-halved"></i>
              <span>ইউনিয়ন নির্দেশনা ও সতর্কতা:</span>
            </div>
            <p class="text-purple-100 leading-relaxed text-[11px]">
              • নির্ধারিত ভাড়ার অতিরিক্ত টাকা বা চাঁদা দাবি করা আইনত দণ্ডনীয়।<br/>
              • সাধারণ ব্যাকপ্যাকের জন্য কোনো অতিরিক্ত ক্যারিয়ার চার্জ প্রযোজ্য নয়।<br/>
              • সমিতি: ${fare.verifiedBy}
            </p>
          </div>

          <!-- Emergency Police Hotline in Large Text -->
          <div class="flex items-center justify-between p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-bold">
            <span>ট্যুরিস্ট পুলিশ অভিযোগ হটলাইন:</span>
            <span class="text-sm font-black font-mono text-rose-700">০১৩২০-১৬৩৫৯৯</span>
          </div>

          <button 
            id="close-driver-fare-btn" 
            class="w-full py-3 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-sm transition-all shadow-lg">
            বন্ধ করুন (Close Rate Card)
          </button>

        </div>
      </div>
    `;

    document.getElementById("close-modal-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
    document.getElementById("close-driver-fare-btn")?.addEventListener("click", () => { modalRoot.innerHTML = ""; });
  }
}

// Start app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.BhromonApp = new BhromonApp();
});
