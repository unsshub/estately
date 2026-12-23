/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Rupi Kaur | Real Estate",
    tagline: "Trusted Guidance. Smart Deals. Real Results.",
    brokerage: "RE/MAX",
    license: "",
    regionLabel: "Greater Toronto Area, ON",
    mapLocation: "Greater Toronto Area, ON",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Rupi Kaur",
    firstName: "Rupi",
    title: "GTA REALTOR®",
    statsLine: "GTA REALTOR® · RE/MAX",
    license: "",
    phoneDisplay: "905-715-6661",
    phoneHref: "tel:+19057156661",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "",
    emailHref: "",
    instagramHandle: "@rupihomz",
    instagramUrl: "https://www.instagram.com/rupihomz/",
    threadsHandle: "@rupihomz",
    threadsUrl: "https://www.threads.com/@rupihomz",
    facebookGroupUrl: "https://www.facebook.com/rupihomz/",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokHandle: "@rupihomz",
    tiktokUrl: "https://www.tiktok.com/@rupihomz"
  },
  photography: {
    heroPortrait: {
      src: "assets/rupi-kaur.jpg",
      alt: "Rupi Kaur, GTA REALTOR® with RE/MAX"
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
      src: "assets/rupi-kaur.jpg",
      alt: "Rupi Kaur, GTA REALTOR® with RE/MAX"
    }
  },
  buyerGuide: {
    title: "The GTA Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local mortgage options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet including property taxes, insurance, and condo or maintenance fees",
          "Questions to ask a local mortgage specialist before locking a rate",
          "What to keep untouched in your bank accounts"
        ]
      },
      {
        label: "Page 5 of 12",
        heading: "Walking a home with clear eyes",
        body: "Paint and light fixtures are easy to change. Floor plan flow, natural light, roof age, HVAC condition, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for busy showings",
          "Red flags vs. simple weekend fixes",
          "How Ontario home inspections, status certificates, and conditions work"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone from condition period to closing day so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, financing, and appraisal checkpoints",
          "Final walk-through list before closing day",
          "Lawyer review, utility transfer, and moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The GTA Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around the GTA",
        body: "Favorite local coffee roasters, waterfront and ravine trails, and vibrant neighborhood parks across the Greater Toronto Area's most livable communities.",
        bullets: [
          "Morning walks along Lake Ontario waterfront trails and ravine paths",
          "Local bakeries and coffee spots worth the weekend stop",
          "Neighborhood farmers' markets and community plazas"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and patios",
        body: "Neighborhood restaurants where families feel welcome, independent boutiques, and walkable districts that come alive on Friday nights.",
        bullets: [
          "Downtown and suburban dining, cafes, and seasonal patios",
          "Local shops and neighborhood favorites across Peel, Halton, York, and Toronto",
          "Family-friendly outings across the GTA"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Outdoor art festivals, spring market weekends, summer lakefront escapes, and community traditions across the Greater Toronto Area.",
        bullets: [
          "Spring and fall outdoor markets and cultural festivals",
          "Conservation areas, parks, and weekend day trips",
          "Winter markets, lights, and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "toronto",
      name: "Toronto",
      county: "Downtown, Midtown & West End",
      summary: "Vibrant urban neighborhoods, walkable dining districts, established residential streets, and direct transit links to major employers.",
      commute: "Central GTA hub · TTC & GO Transit",
      feel: "Vibrant, connected, diverse",
      mapX: 228,
      mapY: 176
    },
    {
      id: "mississauga",
      name: "Mississauga",
      county: "Peel Region · Lake Ontario",
      summary: "Lakeside pockets like Port Credit, family-friendly subdivisions, major shopping hubs, and convenient commuter access across the west GTA.",
      commute: "25 min to Downtown Toronto · QEW, Hwy 401 & 403",
      feel: "Modern, family-centered, well-connected",
      mapX: 170,
      mapY: 155
    },
    {
      id: "brampton",
      name: "Brampton",
      county: "Peel Region · North GTA",
      summary: "Spacious detached homes, growing pre-construction communities, parks and conservation trails, and strong appeal for families and investors.",
      commute: "Hwy 410 & 407 · GO Train access",
      feel: "Spacious, growing, community-driven",
      mapX: 252,
      mapY: 210
    },
    {
      id: "oakville-burlington",
      name: "Oakville & Burlington",
      county: "Halton Region",
      summary: "Tree-lined lakeside streets, top-rated schools, charming downtown cores, and strong long-term residential and investment value.",
      commute: "Lakeshore West GO · QEW & Hwy 403",
      feel: "Scenic, established, lakeside",
      mapX: 165,
      mapY: 260
    },
    {
      id: "vaughan-markham",
      name: "Vaughan & Markham",
      county: "York Region",
      summary: "Master-planned neighborhoods, vibrant commercial and dining corridors, newer builds, and easy north-south commuter routes into Toronto.",
      commute: "Hwy 400, 404 & 407 · Subway & GO links",
      feel: "Lively, polished, high-growth",
      mapX: 292,
      mapY: 276
    }
  ]
};
