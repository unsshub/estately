/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Shontel Pompeus | Real Estate",
    tagline: "Making your next move your best move.",
    brokerage: "Starlink Realty",
    license: "",
    regionLabel: "Southwest Florida",
    mapLocation: "Southwest Florida",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Shontel Pompeus",
    firstName: "Shontel",
    title: "SWFL Real Estate Agent",
    statsLine: "SWFL Real Estate Agent · Starlink Realty",
    license: "",
    phoneDisplay: "(941) 840-0579",
    phoneHref: "tel:+19418400579",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "shontel.realestate@gmail.com",
    emailHref: "mailto:shontel.realestate@gmail.com",
    instagramHandle: "@shontelpompeus.realtor",
    instagramUrl: "https://www.instagram.com/shontelpompeus.realtor/",
    threadsHandle: "",
    threadsUrl: "",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokHandle: "",
    tiktokUrl: ""
  },
  photography: {
    heroPortrait: {
      src: "assets/shontel-pompeus.jpg",
      alt: "Shontel Pompeus, SWFL Real Estate Agent with Starlink Realty"
    },
    heroBackdrop: {
      src: "assets/hero-home-bg.jpg",
      alt: "Sunlit family home with bright exterior and landscaped front yard"
    },
    buyingInterior: {
      src: "assets/buying-living.jpg",
      alt: "Bright open-concept living room and kitchen island bathed in afternoon sunlight"
    },
    aboutPortrait: {
      src: "assets/shontel-pompeus.jpg",
      alt: "Shontel Pompeus, SWFL Real Estate Agent with Starlink Realty"
    }
  },
  buyerGuide: {
    title: "The Southwest Florida Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local loan options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet including insurance, property taxes, and HOA or CDD fees",
          "Questions to ask a local lender before locking a rate",
          "What to keep untouched in your bank accounts"
        ]
      },
      {
        label: "Page 5 of 12",
        heading: "Walking a home with clear eyes",
        body: "Paint and light fixtures are easy to change. Floor plan flow, natural light, roof age, A/C condition, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for busy showings",
          "Red flags vs. simple weekend fixes",
          "How Florida inspections, 4-point checks, and contingencies work"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone from inspection period to closing table so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, repair negotiations, and appraisal checkpoints",
          "Final walk-through list before closing day",
          "Utility transfer and moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The Southwest Florida Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings in Southwest Florida",
        body: "Favorite local coffee roasters, Gulf Coast beach walks, bayfront trails, and sunny parks across Southwest Florida's most welcoming communities.",
        bullets: [
          "Morning walks along Gulf beaches and scenic bayfront trails",
          "Local bakeries and coffee spots worth the weekend stop",
          "Weekend farmers' markets and coastal artisan stalls"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and waterfront patios",
        body: "Neighborhood restaurants where families feel welcome, independent coastal boutiques, and walkable downtown districts that come alive on Friday nights.",
        bullets: [
          "Waterfront dining, cafes, and sunset patios",
          "Local shops and neighborhood favorites from Sarasota to Fort Myers",
          "Family-friendly outings under the Southwest Florida sun"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Outdoor art festivals, spring market weekends, coastal nature escapes, and community traditions across Southwest Florida.",
        bullets: [
          "Spring and fall outdoor markets and arts festivals",
          "State parks, preserves, and weekend island day trips",
          "Holiday boat parades, lights, and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "sarasota",
      name: "Sarasota",
      county: "Sarasota County · Gulf Coast",
      summary: "White-sand beaches, vibrant arts and dining downtown, established coastal neighborhoods, and easy access to Siesta Key and bayfront parks.",
      commute: "Central 941 hub · I-75 & US-41 access",
      feel: "Coastal, vibrant, arts-rich",
      mapX: 228,
      mapY: 176
    },
    {
      id: "bradenton-lwr",
      name: "Bradenton & Lakewood Ranch",
      county: "Manatee County",
      summary: "Master-planned villages, newer floor plans, top shopping and dining corridors, and quick drives to Anna Maria Island beaches.",
      commute: "Easy I-75 corridor · 20 min to Sarasota",
      feel: "Modern, family-centered, active",
      mapX: 170,
      mapY: 155
    },
    {
      id: "venice",
      name: "Venice",
      county: "South Sarasota County",
      summary: "Charming walkable historic downtown, scenic Gulf beaches, peaceful residential streets, and strong long-term coastal appeal.",
      commute: "I-75 & US-41 · 25 min south of Sarasota",
      feel: "Relaxed, historic, beachside",
      mapX: 252,
      mapY: 210
    },
    {
      id: "north-port",
      name: "North Port & Port Charlotte",
      county: "Sarasota & Charlotte Counties",
      summary: "Growing neighborhoods with spacious lots, newer construction, warm mineral springs, and great value across Southwest Florida.",
      commute: "Direct I-75 & US-41 access",
      feel: "Growing, spacious, high-value",
      mapX: 165,
      mapY: 260
    },
    {
      id: "fort-myers-cape-coral",
      name: "Fort Myers & Cape Coral",
      county: "Lee County · SWFL",
      summary: "Waterfront canal living, sunny riverfront districts, coastal conveniences, and quick access to Southwest Florida's barrier islands.",
      commute: "I-75 & US-41 · RSW Airport access",
      feel: "Waterfront, sunny, boating-friendly",
      mapX: 292,
      mapY: 276
    }
  ]
};
