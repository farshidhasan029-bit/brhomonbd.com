# BhromonBD (ভ্রমণ বাংলাদেশ) — Tourism & Travel Web App

A specialized web application engineered for domestic and international travelers in **Bangladesh**. It solves the real-world complexities of traveling across the country: **unpredictable multimodal transit, strict hill tract & military checkpoint permits, verified eco-cottage & houseboat bookings, certified indigenous & local tour guides, real-time community road/weather intelligence, and emergency SOS services.**

---

## 🔐 The Three Dedicated Login Portals

Each dashboard is protected by its own specialized authentication interface with role-specific security:

1. **🎒 Traveler Login & Signup (`travelerLogin.js`):**
   - Bangladeshi mobile number / email + password.
   - Registration tab with division selector.
   - One-click Google sign-in simulation.
   - **⚡ Quick Demo Login:** Logs in immediately as traveler *Farhan Karim*.

2. **🧭 Tour Guide Access & Accreditation (`guideLogin.js`):**
   - Guide license / phone number + security PIN.
   - Accreditation application tab: allows new guides to submit NID, Police Clearance, and tribal affiliation (submits directly to Admin KYC queue).
   - **⚡ Quick Demo Login:** Logs in immediately as verified guide *Ripon Bawm*.

3. **🛡️ Admin Operations Security Login (`adminLogin.js`):**
   - Official staff email / badge ID + Master passkey.
   - Two-Factor Authentication (2FA) 6-digit code.
   - **⚡ Quick Demo Login:** Logs in immediately as *System SuperAdmin*.

---

## 🌟 The Three Dashboards

### 1. 🎒 Traveler Dashboard (User Experience)
* **Spot & Destination Explorer:**
  * Categorized by Division (Chattogram, Sylhet, Khulna, Barishal).
  * Real-world **Military Escort timings** (e.g. Sajek convoy at 10:30 AM & 3:00 PM), Forest Department permits, and seasonal ratings (Monsoon vs. Winter).
  * Interactive modal showcasing spot highlights and checkpoint protocols.
* **Multi-Modal Route & Transit Planner:**
  * Step-by-step route breakdown spanning Highway AC Buses, Bangladesh Railway, 4x4 Chander Gari mountain jeeps, and traditional river trawlers.
  * Real-world fare estimates in BDT and estimated leg durations.
* **Verified Stays & Houseboats:**
  * Eco-cottages (Sajek), traditional wooden houseboats (Tanguar Haor), indigenous homestays (Boga Lake), and boutique beach resorts.
  * Key BD amenities: 24/7 Generator/Solar inverters, Running Geyser, Couple/Family friendly verification.
  * **Interactive bKash & Nagad checkout modal** with automated booking receipt generation.
* **Hire Verified Local & Indigenous Guides:**
  * Profiles with verified NID, Tourist Police Clearance, and tribal community badges (Bawm, Chakma, Marma).
  * Transparent daily rate card, languages spoken, and direct booking request modal.
* **Local Community Road & Trail Assistance:**
  * Live traveler and local Q&A feed regarding road conditions (e.g. Dim Pahar mudslides, flash floods, convoy status).
  * Interactive "Ask Question" modal that publishes directly to the board.
* **Emergency SOS & Tourist Police Hub:**
  * One-tap dialers for **999**, **Bangladesh Tourist Police Central Control Room (`01320-163599`)**, regional zones, and remote Upazila health complexes.
* **📰 Live Spot News & Tourism Updates:**
  * Real-time official updates filtered by specific spots (**Sajek Valley, Tanguar Haor, Saint Martin's Island, Keokradong, Sundarbans, Sreemangal**).
  * Breaking spot alerts ticker, official authority attribution (Army Convoy Command, Tourist Police, Forest Dept), and full dispatch reading modals.
  * Direct "Live News" links from destination explorer cards.
* **My Trips:**
  * Persistent record of booked stays and hired guides with transaction IDs.

---

### 2. 🧭 Tour Guide Dashboard (Provider Experience)
* **Guide KYC & Verification Status Card:**
  * Displays verified National ID (NID), Tourist Police Clearance Number, and indigenous community recognition.
* **Availability Toggle:**
  * One-click toggle between "Available" and "Busy / On Tour".
* **Tour Booking Inquiries Manager:**
  * Actionable incoming hire requests from travelers with itinerary, group size, offered fee, and instant "Accept" / "Counter" / "Decline" triggers.
* **Confirmed Upcoming Tours Schedule:**
  * View upcoming meetup locations (e.g. Ruma Bazar Jeep Ghat) and client direct dial links.
* **Earnings & Payout Dashboard:**
  * Track available balance and completed tours with instant simulated withdrawal to registered bKash/Nagad accounts.
* **Tour Packages & Daily Rates:**
  * Customizable package offerings and rate cards.

---

### 3. 🛡️ Admin Dashboard (Platform & Safety Operations)
* **Platform KPIs & Real-Time Analytics:**
  * Active Travelers, Verified Guides, Registered Stays, and Total Platform Transaction Volume (BDT).
* **Guide KYC & Certification Approval Pipeline:**
  * Review submitted guide applications with National ID and Police Clearance status. One-click "Approve Credentials" or "Reject".
* **Real-Time Emergency Advisory Broadcaster:**
  * Broadcast urgent weather warnings (cyclones, haor flash floods, hill tract landslides).
  * **Published advisories appear immediately as a live top banner across the entire web application.**
* **📢 Spot News & Dispatch Studio:**
  * Draft, category-tag, and publish spot-specific live news with verified authority credentials.
  * Real-time deletion and retraction of outdated spot dispatches.
* **Community Q&A Moderation:**
  * Supervise traveler posts and approve verified local intelligence.
* **Recent Booking Audits:**
  * Audit bKash and Nagad transactions and issue vouchers.

---

## 🚀 How to Run the App Locally

Since the app uses modern vanilla ES modules with Tailwind and FontAwesome via CDN, you can run it immediately with Python's built-in server without installing any packages:

```bash
# Navigate to the project directory
cd "/Users/farshidhasan/Documents/tourism and travel webapp"

# Start the web server
python3 -m http.server 3000
```

Then open your browser and visit:
```
http://localhost:3000
```

---

## 🛠️ Project Structure

```
tourism and travel webapp/
├── index.html                   # HTML5 shell with role switcher & modals
├── css/
│   └── styles.css               # Typography, animations, scrollbars
├── js/
│   ├── app.js                   # Application state store & event coordinator
│   ├── data/
│   │   ├── destinations.js      # Curated BD spots (Sajek, Tanguar Haor, etc.)
│   │   ├── routes.js            # Step-by-step multi-modal routes with fares
│   │   ├── stays.js             # Eco-cottages, houseboats, and homestays
│   │   ├── guides.js            # Guide profiles with NID & police clearance
│   │   ├── community.js         # Real-time community Q&A feed
│   │   └── emergency.js         # Tourist police and medical emergency directory
│   ├── components/
│   │   ├── navbar.js            # Sticky header with role-switching pills
│   │   ├── travelerDashboard.js # Complete traveler discovery & booking UI
│   │   ├── guideDashboard.js    # Guide KYC, requests & earnings UI
│   │   └── adminDashboard.js    # Operations, guide approvals & alert broadcast UI
│   └── utils/
│       └── formatters.js        # BDT currency (৳), star ratings & toast alerts
└── README.md                    # Documentation & setup guide
```
# brhomonbd.com
