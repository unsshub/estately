/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Paola Arenas | Real Estate",
    tagline: "Let's Make Your Move!",
    brokerage: "",
    license: "",
    regionLabel: "Central Florida",
    mapLocation: "Central Florida",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Paola Arenas",
    firstName: "Paola",
    title: "Central Florida Realtor",
    statsLine: "Central Florida Realtor · $13M+ in Sales Volume",
    license: "",
    phoneDisplay: "813-465-2770",
    phoneHref: "tel:+18134652770",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "",
    emailHref: "",
    instagramHandle: "@paola_fl.realtor",
    instagramUrl: "https://www.instagram.com/paola_fl.realtor/",
    threadsHandle: "@paola_fl.realtor",
    threadsUrl: "https://www.threads.com/@paola_fl.realtor",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokUrl: ""
  },
  photography: {
    heroPortrait: {
      src: "assets/paola-arenas.jpg",
      alt: "Paola Arenas, Central Florida Realtor"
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
      src: "assets/paola-arenas.jpg",
      alt: "Paola Arenas, Central Florida Realtor"
    }
  },
  buyerGuide: {
    title: "The Central Florida Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local loan options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet including insurance, taxes, and HOA or CDD fees",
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
    title: "The Central Florida Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around Central Florida",
        body: "Favorite local coffee roasters, waterfront and lakeside trails, and sunny neighborhood parks across Central Florida's most livable communities.",
        bullets: [
          "Morning walks along waterfront promenades and lakeside trails",
          "Local bakeries and coffee spots worth the weekend stop",
          "Neighborhood farmers' markets and local artisan stalls"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and patios",
        body: "Neighborhood restaurants where families feel welcome, independent boutiques, and walkable districts that come alive on Friday nights.",
        bullets: [
          "Downtown dining, cafes, and outdoor patios",
          "Local shops and neighborhood favorites across Tampa Bay and Orlando",
          "Family-friendly outings under the Florida sun"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Outdoor art festivals, spring market weekends, summer water escapes, and community traditions across Central Florida.",
        bullets: [
          "Spring and fall outdoor markets and arts festivals",
          "Natural springs, parks, and weekend day trips",
          "Holiday boat parades, lights, and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "tampa-bay",
      name: "Tampa Bay",
      county: "Hillsborough & Pinellas",
      summary: "Vibrant waterfront neighborhoods, dining districts, established residential streets, and easy access to Gulf Coast beaches and major employers.",
      commute: "Central Tampa hub · I-275 & I-4 access",
      feel: "Vibrant, sunny, waterfront-connected",
      mapX: 228,
      mapY: 176
    },
    {
      id: "wesley-chapel",
      name: "Wesley Chapel & New Tampa",
      county: "Pasco & North Tampa",
      summary: "Master-planned communities, newer floor plans, top shopping and dining hubs, and resort-style neighborhood amenities.",
      commute: "25 min to Downtown Tampa · Direct I-75 access",
      feel: "Modern, spacious, family-centered",
      mapX: 170,
      mapY: 155
    },
    {
      id: "lakeland",
      name: "Lakeland",
      county: "Polk County · I-4 Corridor",
      summary: "Lakeside charm, historic districts, growing local dining, and an ideal midpoint between Tampa Bay and Orlando for buyers and investors.",
      commute: "Between Tampa & Orlando · Easy I-4 corridor",
      feel: "Lakeside, welcoming, high-value",
      mapX: 252,
      mapY: 210
    },
    {
      id: "winter-park",
      name: "Orlando & Winter Park",
      county: "Orange County",
      summary: "Tree-lined brick streets, scenic chain of lakes, boutique shopping, diverse neighborhoods, and strong long-term investment appeal.",
      commute: "Central Orlando metro · I-4 & SR-408 access",
      feel: "Lively, scenic, established",
      mapX: 165,
      mapY: 260
    },
    {
      id: "riverview-brandon",
      name: "Riverview & Brandon",
      county: "Southeast Hillsborough",
      summary: "Welcoming suburban neighborhoods, newer family homes, everyday conveniences, and quick highway links into Tampa and MacDill.",
      commute: "20 min to Downtown Tampa · US-301 & I-75 access",
      feel: "Friendly, convenient, community-focused",
      mapX: 292,
      mapY: 276
    }
  ]
};
