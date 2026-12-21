/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Sarjinder Kaur | Real Estate",
    tagline: "Turning your dream home into a reality",
    brokerage: "",
    license: "",
    regionLabel: "Edmonton, Alberta",
    mapLocation: "Edmonton, AB",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Sarjinder Kaur",
    firstName: "Sarjinder",
    title: "YEG REALTOR®",
    statsLine: "YEG REALTOR® · Edmonton",
    license: "",
    phoneDisplay: "",
    phoneHref: "",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "",
    emailHref: "",
    instagramHandle: "@bespokebysarjinder",
    instagramUrl: "https://www.instagram.com/bespokebysarjinder/",
    threadsHandle: "@bespokebysarjinder",
    threadsUrl: "https://www.threads.com/@bespokebysarjinder?xmt=AQG01PTBMarPRhe7prfR7B1vpY453HlYEXXhzOtODJ2dKFQ",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokUrl: ""
  },
  photography: {
    heroPortrait: {
      src: "assets/sarjinder-kaur.jpg",
      alt: "Sarjinder Kaur, Edmonton REALTOR®"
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
      src: "assets/sarjinder-kaur.jpg",
      alt: "Sarjinder Kaur, Edmonton REALTOR®"
    }
  },
  buyerGuide: {
    title: "The Edmonton Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local mortgage options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet beyond principal and interest",
          "Questions to ask a local mortgage specialist before locking a rate",
          "What to keep untouched in your bank accounts"
        ]
      },
      {
        label: "Page 5 of 12",
        heading: "Walking a home with clear eyes",
        body: "Paint and light fixtures are easy to change. Floor plan flow, natural light, roof age, furnace and HVAC condition, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for busy showings",
          "Red flags vs. simple weekend fixes",
          "How inspection, financing, and condition timelines work in Alberta"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone from condition removal to possession day so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, repair requests, and financing condition checkpoints",
          "Final walk-through list before possession day",
          "Utility transfer and moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The Edmonton Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around YEG",
        body: "Favorite neighborhood coffee spots, North Saskatchewan River Valley trails, and parks across Edmonton's most livable neighborhoods.",
        bullets: [
          "Morning walks along the River Valley and Hawrelak Park trails",
          "Local bakeries and coffee roasters worth the weekend stop",
          "Old Strathcona Farmers' Market and local weekend stalls"
        ]
      },
      {
        label: "Part 2 · Dinner & Local Shops",
        heading: "Easy weeknight spots and patios",
        body: "Neighborhood restaurants where families feel welcome, independent shops, and walkable streets that come alive on Friday nights.",
        bullets: [
          "124 Street galleries, boutiques, and patio dining",
          "Whyte Avenue and Ritchie neighborhood favorites",
          "Family-friendly outings across Edmonton's four seasons"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Summer festival weekends, autumn river valley walks, winter skating trails, and neighborhood traditions across Edmonton.",
        bullets: [
          "Summer outdoor markets, festivals, and river valley concerts",
          "Fall foliage walks and community gatherings",
          "Winter skating loops, lights, and cozy indoor spots"
        ]
      }
    ]
  },
  communities: [
    {
      id: "central-edmonton",
      name: "Central Edmonton",
      county: "Downtown, Wîhkwêntôwin & Garneau",
      summary: "Walkable streets close to the North Saskatchewan River Valley, cafes, local dining, LRT access, and established urban neighborhoods.",
      commute: "Central YEG hub · LRT & River Valley access",
      feel: "Walkable, vibrant, river-valley connected",
      mapX: 228,
      mapY: 176
    },
    {
      id: "glenora-westmount",
      name: "Glenora & Westmount",
      county: "West Central Edmonton",
      summary: "Tree-lined avenues, character homes and modern infills, 124 Street shops and dining, and quick access to ravine trails.",
      commute: "10 min to Downtown · 124 Street corridor",
      feel: "Historic charm, mature trees, boutique dining",
      mapX: 170,
      mapY: 155
    },
    {
      id: "old-strathcona",
      name: "Old Strathcona & Ritchie",
      county: "South Central Edmonton",
      summary: "Beloved neighborhood energy near Whyte Avenue, the Old Strathcona Farmers' Market, Mill Creek Ravine trails, and independent cafes.",
      commute: "10 min to Downtown · Close to U of A",
      feel: "Lively, creative, ravine-side",
      mapX: 252,
      mapY: 210
    },
    {
      id: "windermere",
      name: "Windermere & Riverbend",
      county: "Southwest Edmonton",
      summary: "Spacious modern homes, ravine pathways, everyday shopping at Currents of Windermere, and quick Anthony Henday Drive connectivity.",
      commute: "20 min to Downtown · Direct Anthony Henday access",
      feel: "Modern, family-centered, trail-connected",
      mapX: 165,
      mapY: 260
    },
    {
      id: "summerside",
      name: "Summerside & South Edmonton",
      county: "Southeast Edmonton",
      summary: "Welcoming residential streets, community lake and parks in Summerside, newer family floor plans, and convenient south-side amenities.",
      commute: "22 min to Downtown · Easy Hwy 2 & Henday access",
      feel: "Friendly, spacious, community-focused",
      mapX: 292,
      mapY: 276
    }
  ]
};
