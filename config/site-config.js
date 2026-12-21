/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Sarah Turner | Real Estate",
    tagline: "Personal residential real estate guidance",
    brokerage: "Exchange Real Estate",
    license: "DRE#2094201",
    regionLabel: "Fresno & Central Valley, California",
    mapLocation: "Fresno, CA",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Sarah Turner",
    firstName: "Sarah",
    title: "Real Estate Professional",
    statsLine: "150+ Transactions · $59M+ Sold",
    license: "DRE#2094201",
    phoneDisplay: "(559) 660-9876",
    phoneHref: "tel:+15596609876",
    officePhoneDisplay: "(559) 660-9876",
    officePhoneHref: "tel:+15596609876",
    email: "sarahturner.realestate@gmail.com",
    emailHref: "mailto:sarahturner.realestate@gmail.com",
    instagramHandle: "@sarahmarg_turner",
    instagramUrl: "https://www.instagram.com/sarahmarg_turner/",
    threadsHandle: "@sarahmarg_turner",
    threadsUrl: "https://www.threads.com/@sarahmarg_turner",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokUrl: ""
  },
  photography: {
    heroPortrait: {
      src: "assets/sarah-turner-hero.jpg",
      alt: "Sarah Turner smiling on the sunlit front porch of a craftsman home"
    },
    heroBackdrop: {
      src: "assets/hero-home-bg.jpg",
      alt: "Sunlit craftsman family home with white siding and blue hydrangeas"
    },
    buyingInterior: {
      src: "assets/buying-living.jpg",
      alt: "Bright open-concept craftsman living room and kitchen island bathed in afternoon sunlight"
    },
    aboutPortrait: {
      src: "assets/sarah-turner-about.jpg",
      alt: "Sarah Turner smiling warmly in natural afternoon light"
    }
  },
  buyerGuide: {
    title: "The Fresno & Central Valley Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local lenders, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet beyond principal and interest",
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
          "How California inspection, loan, and appraisal contingencies work"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone during your 30-day escrow period so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, repair requests, and appraisal checkpoints",
          "Final walk-through list for the morning of closing",
          "Utility transfer and moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The Fresno & Central Valley Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around town",
        body: "Favorite neighborhood coffee spots, river trailheads, and shady parks across Fresno, Clovis, and nearby Central Valley communities.",
        bullets: [
          "Morning walks along the San Joaquin River Parkway and Woodward Park",
          "Local bakeries and coffee roasters worth the weekend stop",
          "Certified farmers markets across Fresno and Old Town Clovis"
        ]
      },
      {
        label: "Part 2 · Dinner & Local Shops",
        heading: "Easy weeknight spots and patios",
        body: "Neighborhood restaurants where families feel welcome, independent shops, and walkable streets that come alive on Friday nights.",
        bullets: [
          "Old Town Clovis shops, antique rows, and patio dining",
          "Fig Garden Village and Tower District local favorites",
          "Blossom Trail stops and family-friendly Central Valley outings"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Spring Blossom Trail drives, summer outdoor markets, autumn harvest gatherings, and hometown traditions across the Valley.",
        bullets: [
          "Friday night farmers markets and outdoor lawn concerts",
          "Seasonal orchard stands, pumpkin patches, and community festivals",
          "Easy day trips toward Millerton Lake and the Sierra foothills"
        ]
      }
    ]
  },
  communities: [
    {
      id: "fresno",
      name: "Fresno",
      county: "Fresno County",
      summary: "Tree-lined streets in Fig Garden, Woodward Park trails, vibrant dining in the Tower District, and established neighborhoods with everyday convenience.",
      commute: "Central Valley hub · Easy Hwy 41 & Hwy 99 access",
      feel: "Established, diverse neighborhoods, park-connected",
      mapX: 228,
      mapY: 176
    },
    {
      id: "clovis",
      name: "Clovis",
      county: "Fresno County",
      summary: "Known for Old Town Clovis charm, highly regarded Clovis Unified schools, the Dry Creek Trail, and welcoming residential neighborhoods.",
      commute: "15 min to North Fresno · 20 min to Downtown Fresno",
      feel: "Hometown charm, trails, family-centered",
      mapX: 292,
      mapY: 148
    },
    {
      id: "madera",
      name: "Madera",
      county: "Madera County",
      summary: "Growing master-planned communities along the Highway 41 corridor, Madera Ranchos acreage, and quick access north of the San Joaquin River.",
      commute: "20 min to North Fresno · Direct Hwy 41 & 99 access",
      feel: "Spacious, newer communities, open skies",
      mapX: 132,
      mapY: 108
    },
    {
      id: "sanger",
      name: "Sanger",
      county: "Fresno County",
      summary: "Small-town warmth east of Fresno along the Fresno County Blossom Trail, with quiet streets and an easy drive toward the Sierra foothills.",
      commute: "22 min to Downtown Fresno · Hwy 180 corridor",
      feel: "Small-town pace, orchard views, foothills gateway",
      mapX: 346,
      mapY: 218
    },
    {
      id: "selma",
      name: "Selma",
      county: "Fresno County",
      summary: "Historic South Valley community along Highway 99 with tree-shaded residential streets, neighborhood parks, and strong hometown pride.",
      commute: "20 min to Downtown Fresno · Direct Hwy 99 access",
      feel: "Friendly, classic Valley character, great value",
      mapX: 286,
      mapY: 276
    }
  ]
};
