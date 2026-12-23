/* ==========================================================================
   Estately Reusable Client Configuration
   --------------------------------------------------------------------------
   Swap brand identity, realtor details, photography, copy, and service areas
   here to deploy this site for any individual realtor client.
   ========================================================================== */

window.ESTATELY_CONFIG = {
  brand: {
    name: "Raquel | Real Estate",
    tagline: "Veterans · New Construction · Relocation",
    brokerage: "",
    license: "",
    regionLabel: "North Phoenix & Northwest Valley, AZ",
    mapLocation: "North Phoenix, AZ",
    copyrightYear: "2026"
  },
  realtor: {
    fullName: "Raquel",
    firstName: "Raquel",
    title: "Northwest Valley & North Phoenix Realtor",
    statsLine: "North Phoenix & Northwest Valley, AZ · Veterans, New Construction & Relocation",
    license: "",
    phoneDisplay: "",
    phoneHref: "",
    officePhoneDisplay: "",
    officePhoneHref: "",
    email: "",
    emailHref: "",
    bookingUrl: "https://linktr.ee/raquelvrealty",
    instagramHandle: "@raquelvrealtor",
    instagramUrl: "https://www.instagram.com/raquelvrealtor/",
    threadsHandle: "@raquelvrealtor",
    threadsUrl: "https://www.threads.com/@raquelvrealtor",
    facebookGroupUrl: "",
    linkedinUrl: "",
    youtubeUrl: "",
    tiktokHandle: "@raquelvrealty",
    tiktokUrl: "https://www.tiktok.com/@raquelvrealty"
  },
  photography: {
    heroPortrait: {
      src: "assets/raquel.jpg",
      alt: "Raquel, Northwest Valley & North Phoenix Realtor"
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
      src: "assets/raquel.jpg",
      alt: "Raquel, Northwest Valley & North Phoenix Realtor"
    }
  },
  buyerGuide: {
    title: "The North Phoenix & Northwest Valley Home Buyer's Guide",
    pages: [
      {
        label: "Page 1 of 12",
        heading: "Before you ever tour a house",
        body: "How to set a comfortable monthly payment, compare VA and conventional loan options, and get a true pre-approval letter that gives sellers and builders confidence from day one.",
        bullets: [
          "Monthly budget worksheet including taxes, insurance, and HOA fees",
          "Questions to ask a local lender before locking a rate",
          "What to keep untouched in your bank accounts"
        ]
      },
      {
        label: "Page 5 of 12",
        heading: "Walking a home with clear eyes",
        body: "Paint and light fixtures are easy to change. Floor plan flow, desert sun exposure, roof age, HVAC condition, builder incentives, and neighborhood resale matter far more.",
        bullets: [
          "Room-by-room walkthrough checklist for resale and new construction",
          "Red flags vs. simple weekend fixes",
          "How Arizona inspections, builder walkthroughs, and contingencies work"
        ]
      },
      {
        label: "Page 10 of 12",
        heading: "From accepted offer to keys in hand",
        body: "A plain-English calendar of every milestone from inspection period to closing table so you never wonder what comes next or who to call.",
        bullets: [
          "Inspection, repair negotiations, and appraisal checkpoints",
          "Final walk-through list before closing day",
          "Utility transfer and Arizona relocation-week reminders"
        ]
      }
    ]
  },
  localGuide: {
    title: "The North Phoenix & Northwest Valley Weekend Guide",
    pages: [
      {
        label: "Part 1 · Coffee & Desert Trails",
        heading: "Saturday mornings in North Phoenix & the Northwest Valley",
        body: "Favorite local coffee roasters, scenic Sonoran desert hikes, and family parks across North Phoenix, Peoria, Glendale, Surprise, and Anthem.",
        bullets: [
          "Morning hikes along the Sonoran Preserve and White Tank trails",
          "Local coffee shops and bakeries worth the weekend stop",
          "Community farmers' markets and neighborhood parks"
        ]
      },
      {
        label: "Part 2 · Dining & Local Shops",
        heading: "Easy weeknight spots and sunlit patios",
        body: "Neighborhood restaurants where families feel welcome, shopping districts like Desert Ridge and Arrowhead, and patios built for Arizona evenings.",
        bullets: [
          "Desert Ridge, Norterra, and Westgate dining and patios",
          "Local shops and neighborhood favorites across the Northwest Valley",
          "Family-friendly outings under the Arizona sun"
        ]
      },
      {
        label: "Part 3 · Seasonal Calendar",
        heading: "Events worth putting on the fridge",
        body: "Spring training baseball, outdoor art markets, desert wildflower season, and community traditions across North Phoenix and the Northwest Valley.",
        bullets: [
          "Spring training games in Peoria, Glendale, and Surprise",
          "Fall and winter outdoor markets and arts festivals",
          "Holiday lights and neighborhood gatherings"
        ]
      }
    ]
  },
  communities: [
    {
      id: "north-phoenix",
      name: "North Phoenix & Desert Ridge",
      county: "Maricopa County · Loop 101 & I-17",
      summary: "Master-planned desert communities, vibrant shopping and dining at Desert Ridge and Norterra, scenic Sonoran Preserve trails, and strong resale appeal.",
      commute: "Direct Loop 101 & I-17 access · 25 min to Sky Harbor",
      feel: "Vibrant, scenic, well-connected",
      mapX: 228,
      mapY: 176
    },
    {
      id: "peoria",
      name: "Peoria",
      county: "Northwest Valley · Vistancia to Arrowhead",
      summary: "Top-rated master-planned communities like Vistancia, newer construction options, Lake Pleasant recreation, and family-friendly parks.",
      commute: "Loop 101 & Loop 303 access · Easy Luke AFB commute",
      feel: "Modern, family-centered, outdoor-ready",
      mapX: 170,
      mapY: 155
    },
    {
      id: "glendale",
      name: "Glendale",
      county: "Northwest Valley · Arrowhead & Westgate",
      summary: "Established residential neighborhoods, Arrowhead Ranch amenities, entertainment at Westgate, and convenient commuter links across the Valley.",
      commute: "Loop 101 & US-60 · Close to Luke AFB",
      feel: "Lively, convenient, established",
      mapX: 252,
      mapY: 210
    },
    {
      id: "surprise",
      name: "Surprise",
      county: "Northwest Valley · Loop 303 Corridor",
      summary: "Spacious newer homes, active new-construction communities, spring training baseball, and strong appeal for relocating families and military buyers.",
      commute: "Loop 303 & US-60 · 15 min to Luke AFB",
      feel: "Spacious, growing, welcoming",
      mapX: 165,
      mapY: 260
    },
    {
      id: "anthem",
      name: "Anthem & Tramonto",
      county: "North I-17 Corridor",
      summary: "Resort-style master-planned living surrounded by desert mountain views, community centers, parks, and peaceful neighborhoods north of Phoenix.",
      commute: "Direct I-17 access · North Valley gateway",
      feel: "Peaceful, scenic, community-focused",
      mapX: 292,
      mapY: 276
    }
  ]
};
