export const checkpointsData = [
  {
    spotId: "sajek-valley",
    spotName: "Sajek Valley",
    division: "Chattogram Hill Tracts (Rangamati / Khagrachhari)",
    domesticRules: {
      photocopiesNeeded: 2,
      idType: "Original National ID (NID), Smart Card, or Passport",
      guideMandatory: false,
      permitFee: "Free (Standard Union Toll ৳ 50 per vehicle)",
      gateClosingTime: "04:30 PM (No entry after afternoon convoy)",
      instructions: "All passengers must submit photocopies at Dighinala Army Camp counter. Convoy departs in single-file under military escort. Drones strictly prohibited without DGFI/Army pre-clearance."
    },
    foreignRules: {
      preApprovalNeeded: true,
      approvalAuthority: "Deputy Commissioner (DC) Office, Rangamati or Ministry of Home Affairs",
      noticeRequired: "7 Days in advance",
      guideMandatory: true,
      policeEscort: "Assigned at Khagrachhari / Dighinala checkpoint",
      instructions: "Foreign passport holders must submit valid visa copy, passport data page, and itinerary. Must be accompanied by a government-registered indigenous guide."
    },
    checkpostsList: [
      { name: "Dighinala Army Camp Checkpost", location: "Dighinala, Khagrachhari", hours: "06:00 AM - 04:30 PM", action: "NID verification & Convoy assembly" },
      { name: "Baghaihat Military Checkpost", location: "Baghaihat, Sajek Road", hours: "07:00 AM - 05:00 PM", action: "Convoy headcount & vehicle inspection" },
      { name: "Ruilui Para Entry Post", location: "Sajek Valley Ridge", hours: "Open for registered guests", action: "Cottage check-in verification" }
    ]
  },
  {
    spotId: "keokradong",
    spotName: "Keokradong & Boga Lake",
    division: "Bandarban Hill Tracts",
    domesticRules: {
      photocopiesNeeded: 5,
      idType: "Original NID or Smart Card",
      guideMandatory: true,
      permitFee: "Guide fee set by Ruma Guide Samity (৳ 1,500/day)",
      gateClosingTime: "04:00 PM at Ruma Bazar",
      instructions: "Hiring a registered Bawm or Marma indigenous guide at Ruma Bazar Guide Association is legally required. Submit 1 photocopy at Ruma Police Thana, 1 at Ruma Army Camp, 1 at Boga Lake checkpost, 1 at Keokradong military shelter."
    },
    foreignRules: {
      preApprovalNeeded: true,
      approvalAuthority: "Bandarban Deputy Commissioner (DC) Office & Special Branch (SB)",
      noticeRequired: "48 Hours in advance",
      guideMandatory: true,
      policeEscort: "Security clearance slip issued at Bandarban Sadar",
      instructions: "Foreigners must personally report to Bandarban DC office with passport copies. Certain high-altitude trails past Keokradong (e.g. Saka Haphong) remain restricted for non-citizens."
    },
    checkpostsList: [
      { name: "Ruma Bazar Police Thana", location: "Ruma Bazar Ghat", hours: "07:00 AM - 04:00 PM", action: "Traveler entry log & guide assignment" },
      { name: "Ruma 28 BIR Army Camp", location: "Ruma Bazar", hours: "07:00 AM - 04:30 PM", action: "Security briefing & NID retention" },
      { name: "Boga Lake Military Outpost", location: "Boga Lake (1,200 ft)", hours: "Closes at 06:00 PM", action: "Overnight homestay registration" },
      { name: "Keokradong Summit Post", location: "Keokradong Peak (3,235 ft)", hours: "Sunrise to Sunset", action: "Summit registration" }
    ]
  },
  {
    spotId: "thanchi-amiakhum",
    spotName: "Thanchi, Nafakhum & Amiakhum",
    division: "Bandarban Deep Trails",
    domesticRules: {
      photocopiesNeeded: 6,
      idType: "Original NID card mandatory",
      guideMandatory: true,
      permitFee: "Guide fee + BGB registered boatman fee",
      gateClosingTime: "03:30 PM at Thanchi Ghat",
      instructions: "One of the most sensitive ecological and border regions. Trekkers must register at Thanchi BGB & Police station. Trawlers to Remakri cannot depart after 03:00 PM due to river rapids."
    },
    foreignRules: {
      preApprovalNeeded: true,
      approvalAuthority: "Ministry of Home Affairs & 69 Infantry Brigade, Bandarban",
      noticeRequired: "14 Days in advance",
      guideMandatory: true,
      policeEscort: "Special escort mandatory past Thanchi",
      instructions: "Foreign tourists are occasionally restricted from remote border gorges like Amiakhum depending on regional border alerts. Inquire at Bandarban Tourist Police before booking."
    },
    checkpostsList: [
      { name: "Thanchi BGB / Police Ghat", location: "Thanchi Baga Bazar", hours: "06:00 AM - 03:30 PM", action: "River entry permit & lifejacket check" },
      { name: "Remakri BGB Checkpost", location: "Remakri Village", hours: "Closes at 05:00 PM", action: "Night stay registration at Marma cottages" }
    ]
  },
  {
    spotId: "sundarbans",
    spotName: "Sundarbans Mangrove Sanctuary",
    division: "Khulna / Mongla",
    domesticRules: {
      photocopiesNeeded: 2,
      idType: "National ID or Passport",
      guideMandatory: true,
      permitFee: "Forest revenue fee: ৳ 150/day per person",
      gateClosingTime: "05:00 PM at Forest Range Offices",
      instructions: "All motor vessels must take armed forest guards from Mongla or Harbaria. Night navigation in deep canals is prohibited to protect nocturnal wildlife."
    },
    foreignRules: {
      preApprovalNeeded: false,
      approvalAuthority: "Forest Department Entry Station (Mongla/Bagerhat)",
      noticeRequired: "Same-day issuance at Forest Ghat",
      guideMandatory: true,
      policeEscort: "Forest Department armed security included in vessel package",
      instructions: "Foreign revenue fee: ৳ 1,500/day. Passport data page required."
    },
    checkpostsList: [
      { name: "Harbaria Eco-Tourism Station", location: "Mongla Channel", hours: "07:00 AM - 05:00 PM", action: "Boardwalk entry & armed guard escort" },
      { name: "Kotka Wildlife Station", location: "Deep Mangrove Sanctuary", hours: "Daylight hours only", action: "Watchtower wildlife tracking permit" }
    ]
  }
];
