/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Juan Guzman | Real Estate",
    tagline: "Licensed NJ & PA Realtor® · eXp Realty",
    brokerage: "eXp Realty",
    license: "",
    regionLabel: "New Jersey & Pennsylvania",
    mapLocation: "New Jersey & Pennsylvania",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Juan Guzman",
    firstName: "Juan",
    title: "Licensed NJ & PA Realtor®",
    statsLine: "Licensed NJ & PA Realtor® · eXp Realty",
    license: "",
    phoneDisplay: "609-251-8351",
    phoneHref: "tel:+16092518351",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "juan.guzman.312385@exprealty.com",
    emailHref: "mailto:juan.guzman.312385@exprealty.com",
    instagramHandle: "@juanguzmanrealestatenj_pa",
    instagramUrl: "https://www.instagram.com/juanguzmanrealestatenj_pa/",
    threadsHandle: "@juanguzmanrealestatenj_pa",
    threadsUrl: "https://www.threads.com/@juanguzmanrealestatenj_pa",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokHandle: "",
    tiktokUrl: ""
  },
  photography: {
    heroPortrait: {
      src: "assets/juan-guzman.jpg",
      alt: "Juan Guzman, Licensed NJ & PA Realtor® with eXp Realty"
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
      src: "assets/juan-guzman.jpg",
      alt: "Juan Guzman, Licensed NJ & PA Realtor® with eXp Realty"
    }
  },
  buyerGuide: {
    title: "The NJ & PA Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local loan options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet including property taxes, insurance, and HOA fees",
          "Questions to ask a local lender before locking a rate",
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
          "How NJ attorney review, PA inspections, and contingencies work"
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
    title: "The NJ & PA Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings across NJ & PA",
        body: "Favorite local coffee roasters, Delaware River trails, and tree-lined parks across Central & South New Jersey and Eastern Pennsylvania.",
        bullets: [
          "Morning walks along riverfront paths and regional parks",
          "Local bakeries and coffee shops worth the weekend stop",
          "Neighborhood farmers' markets and local artisan stalls"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and downtown streets",
        body: "Neighborhood restaurants where families feel welcome, independent shops, and walkable town centers across NJ and PA.",
        bullets: [
          "Downtown dining, cafes, and seasonal patios",
          "Local shops from Princeton and Cherry Hill to Philadelphia and Bucks County",
          "Family-friendly outings across both sides of the river"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Spring street fairs, summer shore and river days, autumn foliage drives, and community traditions across New Jersey and Pennsylvania.",
        bullets: [
          "Spring and fall outdoor markets and arts festivals",
          "Parks, trails, and weekend day trips across NJ & PA",
          "Holiday lights, parades, and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "princeton-mercer",
      name: "Princeton & Mercer County, NJ",
      county: "Central New Jersey",
      summary: "Walkable historic town centers, tree-lined residential streets, parks and trails, and convenient commuter rail access along the Northeast Corridor.",
      commute: "NJ Transit & I-295 · Between NYC & Philadelphia",
      feel: "Historic, vibrant, well-connected",
      mapX: 228,
      mapY: 176
    },
    {
      id: "cherry-hill-camden",
      name: "Cherry Hill & Camden County, NJ",
      county: "South Jersey",
      summary: "Established neighborhoods, top shopping and dining corridors, community parks, and quick bridge access into Center City Philadelphia.",
      commute: "15 min to Philadelphia · I-295, Route 70 & PATCO",
      feel: "Suburban, convenient, family-centered",
      mapX: 170,
      mapY: 155
    },
    {
      id: "burlington-county",
      name: "Burlington County, NJ",
      county: "Mount Laurel, Moorestown & Marlton",
      summary: "Spacious suburban homes, charming main streets, parks and recreation, and easy commuting across South Jersey and Eastern PA.",
      commute: "NJ Turnpike & I-295 · 25 min to Philadelphia",
      feel: "Spacious, welcoming, community-driven",
      mapX: 252,
      mapY: 210
    },
    {
      id: "philadelphia",
      name: "Philadelphia, PA",
      county: "Greater Philadelphia",
      summary: "Distinctive city neighborhoods, classic architecture, rich dining and culture, and strong appeal for homebuyers and sellers alike.",
      commute: "SEPTA, I-95 & I-76 · Minutes from South Jersey bridges",
      feel: "Energetic, historic, neighborhood-rich",
      mapX: 165,
      mapY: 260
    },
    {
      id: "bucks-county",
      name: "Bucks County, PA",
      county: "Newtown, Yardley & Langhorne",
      summary: "Scenic river towns, charming residential neighborhoods, rolling parks, and easy commutes into both New Jersey and Philadelphia.",
      commute: "I-295 & Route 1 · Right across from Mercer County, NJ",
      feel: "Scenic, charming, established",
      mapX: 292,
      mapY: 276
    }
  ]
};
