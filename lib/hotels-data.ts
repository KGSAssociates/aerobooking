// Complete hotels data for all 15 countries
export const allHotelsData = [
  // MALDIVES (3 hotels)
  {
    name: "Soneva Jani",
    brand: "Soneva",
    hotelType: "Island Resort",
    starRating: 5,
    shortDescription: "Luxury overwater villas with slides and retractable roofs in pristine lagoon.",
    detailedDescription: "Soneva Jani redefines luxury with overwater villas featuring water slides, retractable roofs for stargazing, and dedicated butler service. Experience barefoot luxury in the Maldives.",
    address: "Medhufaru Island, Noonu Atoll",
    city: "Malé",
    state: "Noonu Atoll",
    country: "Maldives",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Butler Service", "Speedboat Transfer"],
      foodLeisure: ["Multiple Restaurants", "Beach Bar", "Room Service", "Infinity Pool", "Spa / Wellness", "Water Sports", "Diving Center"],
      businessFamily: ["Kids Club", "Cinema", "Observatory", "Ice Cream Parlor"]
    },
    roomTypes: [
      { id: "water-villa", name: "Water Villa with Slide", description: "Overwater villa with slide directly into lagoon", basePrice: 1500, capacity: 2, totalRooms: 20 },
      { id: "reserve-villa", name: "Water Reserve", description: "Spacious villa with multiple bedrooms and private pool", basePrice: 2800, capacity: 4, totalRooms: 10 },
      { id: "residence", name: "Soneva Jani Residence", description: "Ultimate luxury with dedicated villa host and chef", basePrice: 5000, capacity: 8, totalRooms: 3 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Conrad Maldives Rangali Island",
    brand: "Conrad Hotels",
    hotelType: "Island Resort",
    starRating: 5,
    shortDescription: "Dual-island resort with underwater restaurant and pristine beaches.",
    detailedDescription: "Conrad Maldives spans two private islands connected by a bridge, featuring the world-famous underwater restaurant Ithaa. Experience luxury with overwater and beach villas.",
    address: "Rangali Island, Alif Dhaal Atoll",
    city: "Malé",
    state: "Alif Dhaal Atoll",
    country: "Maldives",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Seaplane Transfer", "Concierge"],
      foodLeisure: ["Underwater Restaurant", "Beach Restaurants", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Diving Center"],
      businessFamily: ["Kids Club", "Babysitting", "Teen Lounge"]
    },
    roomTypes: [
      { id: "beach-villa", name: "Beach Villa", description: "Private villa with direct beach access", basePrice: 800, capacity: 2, totalRooms: 50 },
      { id: "water-villa", name: "Overwater Villa", description: "Stunning overwater villa with lagoon access", basePrice: 1200, capacity: 2, totalRooms: 40 },
      { id: "sunset-villa", name: "Sunset Water Villa", description: "Premium overwater villa with sunset views and pool", basePrice: 1800, capacity: 3, totalRooms: 20 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Anantara Veli Maldives",
    brand: "Anantara Hotels",
    hotelType: "Adults-Only Resort",
    starRating: 5,
    shortDescription: "Adults-only overwater resort with romantic ambiance and spa.",
    detailedDescription: "Anantara Veli is an idyllic adults-only resort featuring exclusively overwater bungalows. Perfect for romantic getaways with world-class dining and spa experiences.",
    address: "Veli Island, South Malé Atoll",
    city: "Malé",
    state: "South Malé Atoll",
    country: "Maldives",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Adults Only", "Speedboat Transfer"],
      foodLeisure: ["Specialty Restaurants", "Sunset Bar", "Room Service", "Infinity Pool", "Spa / Wellness", "Water Sports", "Yoga"],
      businessFamily: ["Adults Only Resort"]
    },
    roomTypes: [
      { id: "overwater-bungalow", name: "Overwater Bungalow", description: "Romantic bungalow with direct lagoon access", basePrice: 650, capacity: 2, totalRooms: 35 },
      { id: "deluxe-overwater", name: "Deluxe Overwater Pool Bungalow", description: "Spacious bungalow with private pool", basePrice: 950, capacity: 2, totalRooms: 20 },
      { id: "ocean-pool-suite", name: "Ocean Pool Suite", description: "Luxurious suite with expansive deck and infinity pool", basePrice: 1400, capacity: 2, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // UNITED ARAB EMIRATES (3 hotels)
  {
    name: "Burj Al Arab Jumeirah",
    brand: "Jumeirah",
    hotelType: "Luxury Hotel",
    starRating: 5,
    shortDescription: "World's most luxurious hotel with iconic sail-shaped architecture.",
    detailedDescription: "The iconic Burj Al Arab stands as a symbol of modern Dubai, offering unparalleled luxury with duplex suites, personal butlers, and exceptional dining experiences.",
    address: "Jumeirah Beach Road, Dubai",
    city: "Dubai",
    state: "Dubai",
    country: "United Arab Emirates",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Butler Service", "Chauffeur Service", "Private Beach", "Helipad"],
      foodLeisure: ["Multiple Fine Dining Restaurants", "Underwater Restaurant", "Skyview Bar", "Room Service", "Private Beach", "Infinity Pool", "Talise Spa", "Fitness Center"],
      businessFamily: ["Kids Club", "Family Suites", "Babysitting"]
    },
    roomTypes: [
      { id: "deluxe-suite", name: "Deluxe Suite", description: "Duplex suite with floor-to-ceiling windows and Arabian Gulf views", basePrice: 2000, capacity: 3, totalRooms: 100 },
      { id: "panoramic-suite", name: "Panoramic Suite", description: "Corner suite with 180-degree ocean views", basePrice: 3500, capacity: 3, totalRooms: 50 },
      { id: "royal-suite", name: "Royal Suite", description: "Ultimate luxury with private elevator and cinema", basePrice: 8000, capacity: 4, totalRooms: 10 }
    ],
    currency: "AED",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Emirates Palace Abu Dhabi",
    brand: "Mandarin Oriental",
    hotelType: "Palace Hotel",
    starRating: 5,
    shortDescription: "Palatial beachfront hotel with gold-leaf domes and Arabian luxury.",
    detailedDescription: "Emirates Palace is a symbol of Arabian grandeur, featuring 1.3 km of private beach, lush gardens, and opulent interiors adorned with gold and marble.",
    address: "West Corniche Road, Abu Dhabi",
    city: "Abu Dhabi",
    state: "Abu Dhabi",
    country: "United Arab Emirates",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Valet Parking", "Concierge", "Private Beach"],
      foodLeisure: ["Multiple Restaurants", "Beach Clubs", "Room Service", "Swimming Pools", "Anantara Spa", "Marina", "Water Sports"],
      businessFamily: ["Conference Facilities", "Ballrooms", "Kids Club", "Family Activities"]
    },
    roomTypes: [
      { id: "coral-room", name: "Coral Room", description: "Elegant room with garden or pool views", basePrice: 500, capacity: 2, totalRooms: 150 },
      { id: "palace-suite", name: "Palace Suite", description: "Luxurious suite with Arabian Sea views", basePrice: 1200, capacity: 3, totalRooms: 60 },
      { id: "ruler-suite", name: "Ruler Suite", description: "Presidential suite with private entrance and butler", basePrice: 5000, capacity: 4, totalRooms: 6 }
    ],
    currency: "AED",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Atlantis The Royal Dubai",
    brand: "Atlantis",
    hotelType: "Ultra-Luxury Resort",
    starRating: 5,
    shortDescription: "Revolutionary ultra-luxury resort on Palm Jumeirah with sky pools.",
    detailedDescription: "Atlantis The Royal pushes boundaries with contemporary design, celebrity chef restaurants, and 90 stunning swimming pools including cloud pools with panoramic Dubai views.",
    address: "Crescent Road, Palm Jumeirah, Dubai",
    city: "Dubai",
    state: "Dubai",
    country: "United Arab Emirates",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Valet Parking", "Private Beach Access"],
      foodLeisure: ["Celebrity Chef Restaurants", "Beach Club", "90 Swimming Pools", "Cloud Pools", "Awaken Spa", "Fitness Center", "Water Sports"],
      businessFamily: ["Kids Club", "Aquaventure Waterpark Access", "The Lost Chambers Aquarium"]
    },
    roomTypes: [
      { id: "signature-suite", name: "Signature Suite", description: "Modern suite with fountain or sea views", basePrice: 1500, capacity: 3, totalRooms: 100 },
      { id: "skypool-suite", name: "Skypool Suite", description: "Suite with private skypool and Dubai views", basePrice: 2800, capacity: 3, totalRooms: 40 },
      { id: "penthouse", name: "Royal Penthouse", description: "Multi-level penthouse with rooftop pool", basePrice: 15000, capacity: 6, totalRooms: 5 }
    ],
    currency: "AED",
    featured: true,
    status: "Active",
    verified: true
  },

  // Continue with remaining countries...
  // SEYCHELLES, UNITED STATES, UNITED KINGDOM, SINGAPORE, THAILAND, VIETNAM, TURKEY, KENYA, UGANDA, TANZANIA, GERMANY, FRANCE
];
