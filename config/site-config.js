/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Mariana Stuart | Real Estate",
    tagline: "Licensed Florida Realtor® · Architect & Urban Planner",
    brokerage: "",
    license: "",
    regionLabel: "Orlando, FL",
    mapLocation: "Orlando, FL",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Mariana Stuart",
    firstName: "Mariana",
    title: "Licensed Florida Realtor®",
    statsLine: "Licensed Florida Realtor® · Architect & Urban Planner (Since 2016)",
    license: "",
    phoneDisplay: "",
    phoneHref: "",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "",
    emailHref: "",
    instagramHandle: "@realtor.marianastuart",
    instagramUrl: "https://www.instagram.com/realtor.marianastuart/",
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
      src: "assets/mariana-stuart.jpg",
      alt: "Mariana Stuart, Licensed Florida Realtor® and Architect in Orlando, FL"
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
      src: "assets/mariana-stuart.jpg",
      alt: "Mariana Stuart, Licensed Florida Realtor® and Architect in Orlando, FL"
    }
  },
  buyerGuide: {
    title: "The Orlando Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare local and international buyer financing options, and get a true pre-approval letter that gives sellers confidence from day one.",
        bullets: [
          "Monthly budget worksheet including insurance, property taxes, and HOA or CDD fees",
          "Questions to ask a local lender before locking a rate",
          "What to keep untouched in your bank accounts"
        ]
      },
      {
        label: "Page 5 of 12",
        heading: "Walking a home with an architect's eye",
        body: "Paint and light fixtures are easy to change. Floor plan flow, natural light, architectural quality, roof age, A/C condition, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for busy showings",
          "Red flags vs. simple design upgrades",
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
          "Utility transfer and Orlando moving-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The Orlando Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Morning Walks",
        heading: "Saturday mornings around Orlando",
        body: "Favorite local coffee roasters, lakeside trails, and sunny neighborhood parks across Orlando's most vibrant communities.",
        bullets: [
          "Morning walks around Lake Eola, Winter Park, and Lake Nona trails",
          "Local bakeries and coffee spots worth the weekend stop",
          "Neighborhood farmers' markets and local artisan stalls"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and patios",
        body: "Neighborhood restaurants where families feel welcome, independent boutiques on Park Avenue, and walkable districts that come alive on Friday nights.",
        bullets: [
          "Winter Park, Dr. Phillips, and Lake Nona dining and patios",
          "Local shops and neighborhood favorites across Greater Orlando",
          "Family-friendly outings under the Florida sun"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Outdoor art festivals, spring market weekends, natural springs escapes, and community traditions across Orlando.",
        bullets: [
          "Spring and fall outdoor markets and Winter Park arts festivals",
          "Natural springs, parks, and weekend day trips",
          "Holiday lights, parades, and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "lake-nona",
      name: "Lake Nona",
      county: "Southeast Orlando · Medical City",
      summary: "Master-planned modern communities, contemporary architecture, wellness trails, Boxi Park dining, and strong long-term growth.",
      commute: "10 min to MCO Airport · SR-417 & SR-528 access",
      feel: "Modern, innovative, family-centered",
      mapX: 228,
      mapY: 176
    },
    {
      id: "winter-park",
      name: "Winter Park",
      county: "North Orlando · Chain of Lakes",
      summary: "Tree-lined brick streets, Park Avenue boutiques and cafes, scenic lakes, architectural charm, and established residential neighborhoods.",
      commute: "15 min to Downtown Orlando · SunRail & I-4 access",
      feel: "Architectural, walkable, timeless",
      mapX: 170,
      mapY: 155
    },
    {
      id: "windermere-dr-phillips",
      name: "Windermere & Dr. Phillips",
      county: "Southwest Orlando · Butler Chain of Lakes",
      summary: "Lakeside neighborhoods, Restaurant Row dining, spacious floor plans, and convenient access to Orlando's major hubs.",
      commute: "20 min to Downtown Orlando · I-4 & SR-429 access",
      feel: "Scenic, upscale, welcoming",
      mapX: 252,
      mapY: 210
    },
    {
      id: "celebration-kissimmee",
      name: "Celebration & Kissimmee",
      county: "Osceola County · South Orlando",
      summary: "New-urbanist town charm in Celebration, vacation and investment home opportunities, walking trails, and sunny resort-style living.",
      commute: "Direct I-4, US-192 & SR-417 access",
      feel: "Planned, sunny, opportunity-rich",
      mapX: 165,
      mapY: 260
    },
    {
      id: "downtown-orlando",
      name: "Downtown Orlando & Thornton Park",
      county: "Central Orlando · Lake Eola",
      summary: "Vibrant urban districts, historic bungalows, lakeside parks, independent cafes, and cultural energy at the heart of the city.",
      commute: "Central Orlando hub · I-4 & SR-408 access",
      feel: "Vibrant, urban, walkable",
      mapX: 292,
      mapY: 276
    }
  ]
};
