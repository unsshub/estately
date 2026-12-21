/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Estately",
    tagline: "Personal residential real estate guidance",
    brokerage: "Exchange Real Estate",
    regionLabel: "Fresno & Central Valley, California",
    mapLocation: "Fresno, CA",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Sarah Turner",
    firstName: "Sarah",
    title: "Real Estate Professional | Fresno & Central Valley",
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
      src: "assets/hero-realtor.jpg",
      alt: "Claire Vance smiling on the sunlit front porch of a craftsman home"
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
      src: "assets/about-claire.jpg",
      alt: "Claire Vance smiling warmly in natural afternoon light"
    }
  },
  buyerGuide: {
    title: "The Triangle Home Buyer's Guide",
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
        body: "Paint and light fixtures are easy to change. Floor plan flow, natural light, roof age, drainage, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for busy showings",
          "Red flags vs. simple weekend fixes",
          "How North Carolina due diligence fees actually work"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone during your 30-day contract period so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, repair requests, and appraisal checkpoints",
          "Final walk-through list for the morning of closing",
          "Utility transfer and moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The Triangle Weekend & Neighborhood Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around town",
        body: "My favorite neighborhood bakeries, greenway trailheads, and shady playgrounds across Cary, Apex, and Holly Springs.",
        bullets: [
          "Best pastry counters within five minutes of Bond Park",
          "Stroller-friendly greenway loops with easy parking",
          "Farmers markets worth setting an alarm for"
        ]
      },
      {
        label: "Part 2 · Dinner & Local Shops",
        heading: "Easy weeknight spots and porches",
        body: "Patio restaurants where families feel welcome, independent bookshops, and the downtown streets that come alive on Friday nights.",
        bullets: [
          "Downtown Apex Salem Street favorites",
          "Wake Forest historic district coffee and ice cream",
          "Chapel Hill tree-lined patios for date night"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Outdoor concerts, spring garden tours, autumn harvest markets, and small-town parades that make these neighborhoods feel like home.",
        bullets: [
          "Monthly neighborhood concerts on the lawn",
          "Kid-friendly festivals and library story hours",
          "Local farms for berry picking and pumpkins"
        ]
      }
    ]
  },
  communities: [
    {
      id: "cary",
      name: "Cary",
      county: "Wake County",
      summary: "Tree-lined greenways, walkable Downtown Cary Park, strong public schools, and established neighborhoods close to Research Triangle Park.",
      commute: "15 min to RTP · 20 min to Downtown Raleigh",
      feel: "Established, greenway-connected, family-friendly",
      mapX: 252,
      mapY: 182
    },
    {
      id: "apex",
      name: "Apex",
      county: "Wake County",
      summary: "Known as the Peak of Good Living, with a brick-lined historic downtown on Salem Street, welcoming neighborhoods, and quick access to US-1 and I-540.",
      commute: "20 min to RTP · 22 min to Downtown Raleigh",
      feel: "Small-town charm with everyday convenience",
      mapX: 204,
      mapY: 222
    },
    {
      id: "holly-springs",
      name: "Holly Springs",
      county: "Wake County",
      summary: "Newer craftsman communities, spacious backyards, Bass Lake Park trails, and a growing local dining and farmers market scene.",
      commute: "28 min to RTP · 25 min to Downtown Raleigh",
      feel: "Spacious, active, community-centered",
      mapX: 218,
      mapY: 274
    },
    {
      id: "wake-forest",
      name: "Wake Forest",
      county: "Wake County",
      summary: "Historic front-porch streets, Falls Lake recreation nearby, and a lively Saturday farmers market north of the beltline.",
      commute: "30 min to RTP · 24 min to Downtown Raleigh",
      feel: "Historic character, lakes, neighborhood warmth",
      mapX: 368,
      mapY: 96
    },
    {
      id: "chapel-hill",
      name: "Chapel Hill",
      county: "Orange County",
      summary: "Stone walls, mature hardwoods, vibrant arts and dining near Franklin Street, and quiet wooded neighborhoods with timeless architecture.",
      commute: "18 min to RTP · 32 min to Downtown Raleigh",
      feel: "Wooded, cultured, classic Carolina charm",
      mapX: 118,
      mapY: 146
    }
  ]
};
