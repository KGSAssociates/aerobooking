// Sri Lanka Hotels Data - 14 cities with 3-5 hotels each
export const sriLankaHotelsData = [
  // BENTOTA (5 hotels)
  {
    name: "Taj Bentota Resort & Spa",
    brand: "Taj Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Luxury beachfront resort with stunning ocean views and world-class spa.",
    detailedDescription: "Set along the pristine Bentota beach, Taj Bentota offers luxurious accommodations with private balconies, multiple dining options, and an award-winning spa. Perfect for both relaxation and water sports.",
    address: "Galle Road, Bentota",
    city: "Bentota",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Concierge", "Valet Parking", "Airport Transfer"],
      foodLeisure: ["Multiple Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Fitness Center", "Tennis Court"],
      businessFamily: ["Kids Club", "Babysitting", "Conference Facilities", "Business Center"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with garden or pool view", basePrice: 180, capacity: 2, totalRooms: 60 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with stunning Indian Ocean views", basePrice: 250, capacity: 2, totalRooms: 40 },
      { id: "ocean-suite", name: "Ocean Suite", description: "Luxurious suite with private balcony", basePrice: 400, capacity: 3, totalRooms: 15 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Cinnamon Bentota Beach",
    brand: "Cinnamon Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Contemporary beachfront resort with modern amenities and traditional hospitality.",
    detailedDescription: "Cinnamon Bentota Beach combines contemporary design with Sri Lankan warmth, offering spacious rooms, multiple dining venues, and direct beach access on Bentota's golden sands.",
    address: "Bentota Beach, Bentota",
    city: "Bentota",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Concierge"],
      foodLeisure: ["3 Restaurants", "Beach Bar", "Pool Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Diving Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Conference Facilities"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 150, capacity: 2, totalRooms: 75 },
      { id: "deluxe-sea-view", name: "Deluxe Sea View", description: "Room with partial ocean views", basePrice: 200, capacity: 2, totalRooms: 50 },
      { id: "family-suite", name: "Family Suite", description: "Spacious suite for families", basePrice: 350, capacity: 4, totalRooms: 20 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Saman Villas",
    brand: "Small Luxury Hotels",
    hotelType: "Boutique Resort",
    starRating: 5,
    shortDescription: "Exclusive clifftop resort with private suites and infinity pool.",
    detailedDescription: "Perched on a rocky promontory, Saman Villas offers intimate luxury with just 27 suites, each featuring private plunge pools and breathtaking ocean views.",
    address: "Aturuwella, Bentota",
    city: "Bentota",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Butler Service", "Free Parking", "Airport Transfer"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Yoga", "Private Beach Access"],
      businessFamily: ["Adults Preferred", "Romantic Getaway"]
    },
    roomTypes: [
      { id: "garden-suite", name: "Garden Suite", description: "Suite with private plunge pool and garden view", basePrice: 300, capacity: 2, totalRooms: 12 },
      { id: "ocean-suite", name: "Ocean Suite", description: "Suite with ocean view and private pool", basePrice: 450, capacity: 2, totalRooms: 12 },
      { id: "royal-suite", name: "Royal Suite", description: "Ultimate luxury with panoramic views", basePrice: 800, capacity: 3, totalRooms: 3 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Centara Ceysands Resort & Spa",
    brand: "Centara Hotels",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Family-friendly beachfront resort with Thai-inspired hospitality.",
    detailedDescription: "Centara Ceysands brings Thai hospitality to Sri Lanka's south coast, offering family-friendly facilities, multiple pools, and direct access to Bentota beach.",
    address: "Kaluwamodara, Aluthgama, Bentota",
    city: "Bentota",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "3 Swimming Pools", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Kids Club", "Family Rooms", "Children's Pool", "Babysitting"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Comfortable room with modern amenities", basePrice: 120, capacity: 2, totalRooms: 100 },
      { id: "family-room", name: "Family Room", description: "Spacious room for families", basePrice: 180, capacity: 4, totalRooms: 40 },
      { id: "beachfront-suite", name: "Beachfront Suite", description: "Suite with direct beach access", basePrice: 280, capacity: 3, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Paradise Road The Villa Bentota",
    brand: "Paradise Road",
    hotelType: "Boutique Villa",
    starRating: 4,
    shortDescription: "Intimate riverside villa with colonial charm and modern luxury.",
    detailedDescription: "A beautifully restored 1880s colonial mansion on the Bentota River, offering just 14 suites with personalized service and contemporary Sri Lankan design.",
    address: "138 Galle Road, Bentota",
    city: "Bentota",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Butler Service"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga"],
      businessFamily: ["Library", "Garden"]
    },
    roomTypes: [
      { id: "classic-suite", name: "Classic Suite", description: "Elegant suite with river or garden view", basePrice: 200, capacity: 2, totalRooms: 10 },
      { id: "luxury-suite", name: "Luxury Suite", description: "Spacious suite with modern amenities", basePrice: 300, capacity: 2, totalRooms: 3 },
      { id: "villa-suite", name: "Villa Suite", description: "Private villa with plunge pool", basePrice: 450, capacity: 3, totalRooms: 1 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // GALLE (5 hotels)
  {
    name: "Amangalla",
    brand: "Aman Resorts",
    hotelType: "Heritage Hotel",
    starRating: 5,
    shortDescription: "Historic colonial hotel within Galle Fort with timeless elegance.",
    detailedDescription: "Housed in a 17th-century Dutch mansion within the UNESCO World Heritage Galle Fort, Amangalla offers unparalleled luxury blending colonial heritage with contemporary comfort.",
    address: "10 Church Street, Galle Fort",
    city: "Galle",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Butler Service", "Valet Parking", "Concierge"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Afternoon Tea", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga", "Library"],
      businessFamily: ["Heritage Tours", "Cultural Activities"]
    },
    roomTypes: [
      { id: "bedroom", name: "Bedroom", description: "Elegant room with colonial charm", basePrice: 500, capacity: 2, totalRooms: 16 },
      { id: "chamber", name: "Chamber", description: "Spacious room with antique furniture", basePrice: 650, capacity: 2, totalRooms: 12 },
      { id: "suite", name: "Suite", description: "Luxurious suite with separate living area", basePrice: 1000, capacity: 3, totalRooms: 3 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Jetwing Lighthouse",
    brand: "Jetwing Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Iconic clifftop resort designed by Geoffrey Bawa with stunning ocean views.",
    detailedDescription: "Designed by legendary Sri Lankan architect Geoffrey Bawa, Jetwing Lighthouse perches dramatically on a rocky headland, offering spectacular Indian Ocean views and exceptional dining.",
    address: "Dadalla, Galle",
    city: "Galle",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Concierge"],
      foodLeisure: ["3 Restaurants", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Fitness Center"],
      businessFamily: ["Kids Club", "Babysitting", "Conference Facilities"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Comfortable room with ocean or garden view", basePrice: 180, capacity: 2, totalRooms: 50 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with balcony", basePrice: 240, capacity: 2, totalRooms: 30 },
      { id: "suite", name: "Suite", description: "Luxurious suite with panoramic ocean views", basePrice: 400, capacity: 3, totalRooms: 10 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Le Grand Galle",
    brand: "Small Luxury Hotels",
    hotelType: "Boutique Hotel",
    starRating: 5,
    shortDescription: "Luxury boutique hotel in Galle Fort with contemporary design.",
    detailedDescription: "Le Grand Galle combines Dutch colonial architecture with contemporary luxury, offering intimate accommodations within the historic Galle Fort walls.",
    address: "40 Church Street, Galle Fort",
    city: "Galle",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Concierge"],
      foodLeisure: ["Fine Dining Restaurant", "Rooftop Bar", "Room Service", "Plunge Pool", "Spa / Wellness"],
      businessFamily: ["Library", "Heritage Tours"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Stylish room with modern amenities", basePrice: 300, capacity: 2, totalRooms: 12 },
      { id: "courtyard-suite", name: "Courtyard Suite", description: "Suite with private courtyard", basePrice: 450, capacity: 2, totalRooms: 6 },
      { id: "penthouse", name: "Penthouse Suite", description: "Top floor suite with Fort views", basePrice: 700, capacity: 3, totalRooms: 2 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Radisson Blu Resort Galle",
    brand: "Radisson Hotels",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Modern beachfront resort with family-friendly facilities.",
    detailedDescription: "Radisson Blu Resort Galle offers contemporary comfort on a pristine beach, featuring spacious rooms, multiple dining options, and excellent facilities for families.",
    address: "Yaddehimulla Road, Thalpe, Galle",
    city: "Galle",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["3 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Fitness Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Conference Facilities", "Business Center"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 140, capacity: 2, totalRooms: 80 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with Indian Ocean views", basePrice: 190, capacity: 2, totalRooms: 50 },
      { id: "family-suite", name: "Family Suite", description: "Spacious suite for families", basePrice: 320, capacity: 4, totalRooms: 20 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Tamarind Hill",
    brand: "Small Luxury Hotels",
    hotelType: "Boutique Resort",
    starRating: 5,
    shortDescription: "Colonial mansion with lush gardens and personalized service.",
    detailedDescription: "Set in a beautifully restored colonial estate, Tamarind Hill offers intimate luxury with just 11 suites, surrounded by tropical gardens near Galle Fort.",
    address: "Dadalla, Galle",
    city: "Galle",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Butler Service"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga"],
      businessFamily: ["Garden", "Library"]
    },
    roomTypes: [
      { id: "garden-suite", name: "Garden Suite", description: "Suite with garden view and terrace", basePrice: 250, capacity: 2, totalRooms: 7 },
      { id: "pool-suite", name: "Pool Suite", description: "Suite with private plunge pool", basePrice: 380, capacity: 2, totalRooms: 3 },
      { id: "master-suite", name: "Master Suite", description: "Luxurious suite with separate living area", basePrice: 550, capacity: 3, totalRooms: 1 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // MATARA (4 hotels)
  {
    name: "Dickwella Resort & Spa",
    brand: "Dickwella Hotels",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Beachfront resort with Ayurvedic spa near Matara.",
    detailedDescription: "Dickwella Resort offers a perfect blend of beach relaxation and wellness, featuring an authentic Ayurvedic spa, multiple pools, and direct access to a pristine beach.",
    address: "Dickwella, Matara",
    city: "Matara",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Ayurvedic Spa", "Fitness Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Children's Pool"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with garden view", basePrice: 100, capacity: 2, totalRooms: 80 },
      { id: "superior-room", name: "Superior Room", description: "Spacious room with partial sea view", basePrice: 140, capacity: 2, totalRooms: 40 },
      { id: "deluxe-suite", name: "Deluxe Suite", description: "Suite with ocean view and balcony", basePrice: 220, capacity: 3, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Amaloh by Jetwing",
    brand: "Jetwing Hotels",
    hotelType: "Boutique Hotel",
    starRating: 4,
    shortDescription: "Adults-only boutique hotel with contemporary design.",
    detailedDescription: "Amaloh offers a tranquil adults-only escape with modern architecture, personalized service, and easy access to Matara's beaches and cultural sites.",
    address: "Polhena, Matara",
    city: "Matara",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Adults Only"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga"],
      businessFamily: ["Adults Only"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Modern room with contemporary design", basePrice: 120, capacity: 2, totalRooms: 20 },
      { id: "premium-room", name: "Premium Room", description: "Spacious room with balcony", basePrice: 160, capacity: 2, totalRooms: 15 },
      { id: "suite", name: "Suite", description: "Luxurious suite with separate living area", basePrice: 250, capacity: 2, totalRooms: 5 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Shalom Tourist Guest House & Hotel",
    brand: "Independent",
    hotelType: "Budget Hotel",
    starRating: 3,
    shortDescription: "Affordable accommodation near Polhena Beach.",
    detailedDescription: "Shalom offers clean, comfortable rooms at budget prices, perfect for travelers wanting to explore Matara and nearby beaches without breaking the bank.",
    address: "Polhena, Matara",
    city: "Matara",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Room Service", "Beach Access"],
      businessFamily: ["Family Rooms", "Tour Desk"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Basic room with fan", basePrice: 35, capacity: 2, totalRooms: 15 },
      { id: "ac-room", name: "AC Room", description: "Air-conditioned room", basePrice: 50, capacity: 2, totalRooms: 10 },
      { id: "family-room", name: "Family Room", description: "Larger room for families", basePrice: 70, capacity: 4, totalRooms: 5 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "The Frangipani Tree by Edwards Collection",
    brand: "Edwards Collection",
    hotelType: "Boutique Hotel",
    starRating: 4,
    shortDescription: "Charming boutique hotel with tropical gardens.",
    detailedDescription: "The Frangipani Tree combines Sri Lankan hospitality with modern comfort, set in beautiful tropical gardens just minutes from Matara's beaches.",
    address: "Madiha, Matara",
    city: "Matara",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Garden", "Library"]
    },
    roomTypes: [
      { id: "garden-room", name: "Garden Room", description: "Room with garden view", basePrice: 90, capacity: 2, totalRooms: 12 },
      { id: "superior-room", name: "Superior Room", description: "Spacious room with balcony", basePrice: 120, capacity: 2, totalRooms: 8 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 200, capacity: 4, totalRooms: 4 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // YALA (4 hotels)
  {
    name: "Wild Coast Tented Lodge",
    brand: "Resplendent Ceylon",
    hotelType: "Luxury Safari Lodge",
    starRating: 5,
    shortDescription: "Unique luxury tented lodge adjacent to Yala National Park.",
    detailedDescription: "Inspired by leopard dens and boulder formations, Wild Coast Tented Lodge offers extraordinary luxury safari experiences with cocoon-shaped tents overlooking the ocean and jungle.",
    address: "Wild Coast, Yala",
    city: "Yala",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Safari Jeep Service"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Private Beach"],
      businessFamily: ["Safari Tours", "Wildlife Experiences"]
    },
    roomTypes: [
      { id: "cocoon", name: "Cocoon Tent", description: "Luxury tent with ocean view", basePrice: 600, capacity: 2, totalRooms: 20 },
      { id: "duplex-cocoon", name: "Duplex Cocoon", description: "Two-level tent with panoramic views", basePrice: 900, capacity: 3, totalRooms: 8 },
      { id: "master-cocoon", name: "Master Cocoon", description: "Ultimate luxury tent with private plunge pool", basePrice: 1200, capacity: 3, totalRooms: 4 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Jetwing Yala",
    brand: "Jetwing Hotels",
    hotelType: "Safari Resort",
    starRating: 4,
    shortDescription: "Contemporary safari resort near Yala National Park entrance.",
    detailedDescription: "Jetwing Yala blends modern luxury with wildlife adventure, offering comfortable rooms, excellent dining, and convenient access to Yala's incredible safari experiences.",
    address: "Yala Road, Palatupana",
    city: "Yala",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Safari Arrangements"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Rooms", "Kids Pool", "Safari Tours"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with nature view", basePrice: 150, capacity: 2, totalRooms: 40 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with balcony", basePrice: 200, capacity: 2, totalRooms: 30 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 350, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Cinnamon Wild Yala",
    brand: "Cinnamon Hotels",
    hotelType: "Safari Resort",
    starRating: 4,
    shortDescription: "Nature-inspired resort on the edge of Yala National Park.",
    detailedDescription: "Cinnamon Wild offers an immersive wildlife experience with comfortable chalets, traditional Sri Lankan cuisine, and expert-guided safaris into Yala.",
    address: "Palatupana, Yala",
    city: "Yala",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Safari Services"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Chalets", "Wildlife Tours", "Nature Walks"]
    },
    roomTypes: [
      { id: "standard-chalet", name: "Standard Chalet", description: "Comfortable chalet with garden view", basePrice: 140, capacity: 2, totalRooms: 50 },
      { id: "deluxe-chalet", name: "Deluxe Chalet", description: "Spacious chalet with terrace", basePrice: 180, capacity: 2, totalRooms: 30 },
      { id: "family-chalet", name: "Family Chalet", description: "Large chalet for families", basePrice: 300, capacity: 4, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Leopard Trails Yala",
    brand: "Leopard Trails",
    hotelType: "Luxury Safari Camp",
    starRating: 5,
    shortDescription: "Exclusive mobile safari camp for intimate wildlife experiences.",
    detailedDescription: "Leopard Trails offers the ultimate safari luxury with just 4-5 tents, private safaris, and a mobile camp that moves with wildlife patterns.",
    address: "Yala National Park Boundary",
    city: "Yala",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Wi-Fi", "24-hour Service", "Private Safari Jeeps"],
      foodLeisure: ["Gourmet Dining", "Bar / Lounge", "Private Dinners", "Spa Treatments"],
      businessFamily: ["Exclusive Safari Experiences", "Wildlife Photography"]
    },
    roomTypes: [
      { id: "luxury-tent", name: "Luxury Safari Tent", description: "Spacious tent with ensuite bathroom", basePrice: 800, capacity: 2, totalRooms: 4 },
      { id: "family-tent", name: "Family Safari Tent", description: "Large tent for families", basePrice: 1200, capacity: 4, totalRooms: 1 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },

  // KATARAGAMA (3 hotels)
  {
    name: "Chandrika Hotel",
    brand: "Independent",
    hotelType: "Pilgrimage Hotel",
    starRating: 3,
    shortDescription: "Comfortable hotel near Kataragama sacred temple.",
    detailedDescription: "Chandrika Hotel provides clean, comfortable accommodation for pilgrims and tourists visiting the sacred Kataragama temple complex.",
    address: "Detagamuwa Road, Kataragama",
    city: "Kataragama",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Room Service", "Garden"],
      businessFamily: ["Family Rooms", "Temple Tours"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Simple room with AC", basePrice: 45, capacity: 2, totalRooms: 30 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Larger room with better amenities", basePrice: 65, capacity: 2, totalRooms: 20 },
      { id: "family-room", name: "Family Room", description: "Spacious room for families", basePrice: 90, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Kithala Resort",
    brand: "Kithala",
    hotelType: "Resort",
    starRating: 4,
    shortDescription: "Nature resort near Kataragama with modern facilities.",
    detailedDescription: "Kithala Resort offers a peaceful retreat surrounded by nature, with comfortable rooms, good dining, and proximity to both Kataragama temple and Yala National Park.",
    address: "Kataragama Road",
    city: "Kataragama",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Rooms", "Safari Arrangements", "Temple Tours"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 80, capacity: 2, totalRooms: 25 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with balcony", basePrice: 110, capacity: 2, totalRooms: 15 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 180, capacity: 4, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Elephant Reach Yala",
    brand: "Elephant Reach",
    hotelType: "Safari Hotel",
    starRating: 3,
    shortDescription: "Budget-friendly safari hotel near Kataragama.",
    detailedDescription: "Elephant Reach offers affordable accommodation for safari enthusiasts, with basic but comfortable rooms and safari arrangement services.",
    address: "Kataragama - Buttala Road",
    city: "Kataragama",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking", "Safari Jeeps"],
      foodLeisure: ["Restaurant", "Room Service", "Swimming Pool"],
      businessFamily: ["Family Rooms", "Safari Tours"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Basic room with AC", basePrice: 55, capacity: 2, totalRooms: 20 },
      { id: "superior-room", name: "Superior Room", description: "Better room with modern amenities", basePrice: 75, capacity: 2, totalRooms: 15 },
      { id: "family-room", name: "Family Room", description: "Larger room for families", basePrice: 120, capacity: 4, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // PASSIKUDA (4 hotels)
  {
    name: "Anilana Pasikuda",
    brand: "Anilana Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Luxury beachfront resort on pristine Pasikuda Bay.",
    detailedDescription: "Anilana Pasikuda offers contemporary luxury on one of Sri Lanka's most beautiful beaches, with spacious rooms, multiple pools, and exceptional water sports facilities.",
    address: "Pasikuda Beach, Pasikuda",
    city: "Passikuda",
    state: "Eastern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Concierge"],
      foodLeisure: ["3 Restaurants", "Beach Bar", "Pool Bar", "Room Service", "Swimming Pools", "Spa / Wellness", "Water Sports", "Diving Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Children's Pool", "Conference Facilities"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Modern room with pool or garden view", basePrice: 160, capacity: 2, totalRooms: 60 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with stunning bay views", basePrice: 220, capacity: 2, totalRooms: 40 },
      { id: "beach-suite", name: "Beach Suite", description: "Beachfront suite with direct access", basePrice: 380, capacity: 3, totalRooms: 15 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Maalu Maalu Resort & Spa",
    brand: "Maalu Maalu",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Unique resort with fishing-inspired architecture.",
    detailedDescription: "Maalu Maalu (meaning Fish Fish) celebrates the local fishing heritage with unique boat-inspired architecture, offering a distinctive beachfront experience.",
    address: "Pasikudah Beach",
    city: "Passikuda",
    state: "Eastern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Kids Club", "Family Rooms"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Comfortable room with unique design", basePrice: 130, capacity: 2, totalRooms: 50 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with sea view", basePrice: 180, capacity: 2, totalRooms: 30 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom beach suite", basePrice: 300, capacity: 4, totalRooms: 12 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Amaya Beach Pasikuda",
    brand: "Amaya Resorts",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Family-friendly beachfront resort with excellent facilities.",
    detailedDescription: "Amaya Beach offers a perfect family vacation destination with direct beach access, multiple dining options, and activities for all ages on Pasikuda's calm waters.",
    address: "Pasikudah",
    city: "Passikuda",
    state: "Eastern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["3 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Fitness Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Children's Pool", "Babysitting"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 140, capacity: 2, totalRooms: 70 },
      { id: "sea-view-room", name: "Sea View Room", description: "Room with ocean views", basePrice: 190, capacity: 2, totalRooms: 45 },
      { id: "family-room", name: "Family Room", description: "Interconnecting rooms for families", basePrice: 280, capacity: 4, totalRooms: 20 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Uga Bay by Uga Escapes",
    brand: "Uga Escapes",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Contemporary luxury resort with sophisticated design.",
    detailedDescription: "Uga Bay combines modern architecture with natural materials, offering understated luxury, gourmet dining, and personalized service on Pasikuda's pristine beach.",
    address: "Pasikuda Beach",
    city: "Passikuda",
    state: "Eastern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Butler Service"],
      foodLeisure: ["2 Restaurants", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports", "Yoga"],
      businessFamily: ["Kids Club", "Family Rooms"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Stylish room with modern amenities", basePrice: 200, capacity: 2, totalRooms: 35 },
      { id: "bay-room", name: "Bay Room", description: "Room with direct bay views", basePrice: 280, capacity: 2, totalRooms: 25 },
      { id: "bay-suite", name: "Bay Suite", description: "Luxurious suite with private terrace", basePrice: 450, capacity: 3, totalRooms: 10 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },

  // ANURADHAPURA (3 hotels)
  {
    name: "Ulagalla by Uga Escapes",
    brand: "Uga Escapes",
    hotelType: "Heritage Resort",
    starRating: 5,
    shortDescription: "Luxury resort in historic mansion with private pool villas.",
    detailedDescription: "Set in a 150-year-old mansion estate, Ulagalla offers 20 private pool villas amidst 58 acres of gardens, perfect for exploring ancient Anuradhapura.",
    address: "Thirappane, Anuradhapura",
    city: "Anuradhapura",
    state: "North Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Butler Service"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga", "Cycling", "Organic Farm"],
      businessFamily: ["Cultural Tours", "Temple Visits", "Nature Walks"]
    },
    roomTypes: [
      { id: "pool-villa", name: "Pool Villa", description: "Private villa with plunge pool", basePrice: 280, capacity: 2, totalRooms: 15 },
      { id: "luxury-villa", name: "Luxury Pool Villa", description: "Larger villa with enhanced amenities", basePrice: 380, capacity: 3, totalRooms: 4 },
      { id: "mansion-suite", name: "Mansion Suite", description: "Heritage suite in main mansion", basePrice: 500, capacity: 2, totalRooms: 1 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Heritage Hotel Anuradhapura",
    brand: "Jetwing Hotels",
    hotelType: "Heritage Hotel",
    starRating: 4,
    shortDescription: "Historic hotel near ancient city ruins.",
    detailedDescription: "Heritage Hotel provides comfortable accommodation with easy access to Anuradhapura's sacred sites and archaeological wonders.",
    address: "Puttalam-Anuradhapura-Trincomalee Highway",
    city: "Anuradhapura",
    state: "North Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Garden"],
      businessFamily: ["Family Rooms", "Cultural Tours", "Bicycle Rental"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with AC", basePrice: 70, capacity: 2, totalRooms: 40 },
      { id: "superior-room", name: "Superior Room", description: "Larger room with better amenities", basePrice: 95, capacity: 2, totalRooms: 25 },
      { id: "family-room", name: "Family Room", description: "Spacious room for families", basePrice: 140, capacity: 4, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Palm Garden Village Hotel",
    brand: "Palm Garden",
    hotelType: "Resort Hotel",
    starRating: 4,
    shortDescription: "Resort-style hotel with tropical gardens.",
    detailedDescription: "Palm Garden Village offers a peaceful retreat with well-maintained gardens, comfortable chalets, and excellent facilities for exploring Anuradhapura.",
    address: "Puttalam Road, Anuradhapura",
    city: "Anuradhapura",
    state: "North Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Chalets", "Garden", "Cultural Tours"]
    },
    roomTypes: [
      { id: "standard-chalet", name: "Standard Chalet", description: "Garden chalet with terrace", basePrice: 80, capacity: 2, totalRooms: 30 },
      { id: "deluxe-chalet", name: "Deluxe Chalet", description: "Spacious chalet with modern amenities", basePrice: 110, capacity: 2, totalRooms: 20 },
      { id: "family-chalet", name: "Family Chalet", description: "Large chalet for families", basePrice: 170, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // ELLA (5 hotels)
  {
    name: "98 Acres Resort and Spa",
    brand: "98 Acres",
    hotelType: "Mountain Resort",
    starRating: 5,
    shortDescription: "Luxury resort amidst tea plantations with spectacular views.",
    detailedDescription: "Perched on a mountainside surrounded by tea estates, 98 Acres offers breathtaking views, luxurious chalets, and an infinity pool overlooking Ella's iconic landscapes.",
    address: "Passara Road, Ella",
    city: "Ella",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Yoga", "Tea Plantation Tours"],
      businessFamily: ["Garden", "Nature Walks", "Bird Watching"]
    },
    roomTypes: [
      { id: "mountain-chalet", name: "Mountain Chalet", description: "Chalet with mountain views", basePrice: 180, capacity: 2, totalRooms: 20 },
      { id: "luxury-chalet", name: "Luxury Chalet", description: "Premium chalet with panoramic views", basePrice: 250, capacity: 2, totalRooms: 12 },
      { id: "family-chalet", name: "Family Chalet", description: "Two-bedroom chalet", basePrice: 380, capacity: 4, totalRooms: 6 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Ella Jungle Resort",
    brand: "Ella Jungle",
    hotelType: "Eco Resort",
    starRating: 4,
    shortDescription: "Eco-friendly resort with stunning Ella Gap views.",
    detailedDescription: "Ella Jungle Resort offers sustainable luxury in harmony with nature, featuring comfortable chalets, organic dining, and spectacular views of Ella Gap.",
    address: "Kithalella Road, Ella",
    city: "Ella",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking", "Eco-Friendly"],
      foodLeisure: ["Organic Restaurant", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Yoga", "Hiking"],
      businessFamily: ["Garden", "Nature Walks", "Bird Watching"]
    },
    roomTypes: [
      { id: "valley-chalet", name: "Valley View Chalet", description: "Chalet with valley views", basePrice: 120, capacity: 2, totalRooms: 15 },
      { id: "jungle-chalet", name: "Jungle Chalet", description: "Secluded chalet in nature", basePrice: 160, capacity: 2, totalRooms: 10 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 260, capacity: 4, totalRooms: 5 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Grand Ella Motel",
    brand: "Grand Ella",
    hotelType: "Boutique Hotel",
    starRating: 4,
    shortDescription: "Charming hotel in Ella town with mountain views.",
    detailedDescription: "Grand Ella Motel combines comfort with convenience, located in the heart of Ella with easy access to attractions and stunning views from the rooftop restaurant.",
    address: "Ella Town, Ella",
    city: "Ella",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Rooftop Restaurant", "Bar / Lounge", "Room Service", "Garden"],
      businessFamily: ["Family Rooms", "Tour Desk"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with mountain view", basePrice: 70, capacity: 2, totalRooms: 20 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with balcony", basePrice: 95, capacity: 2, totalRooms: 15 },
      { id: "family-room", name: "Family Room", description: "Large room for families", basePrice: 140, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Zest Ella",
    brand: "Zest Hotels",
    hotelType: "Boutique Hotel",
    starRating: 3,
    shortDescription: "Modern budget hotel with scenic views.",
    detailedDescription: "Zest Ella offers clean, modern accommodation at affordable prices, with a rooftop terrace providing panoramic views of Ella's mountains.",
    address: "Passara Road, Ella",
    city: "Ella",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Rooftop Terrace", "Room Service"],
      businessFamily: ["Family Rooms", "Tour Arrangements"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Clean room with basic amenities", basePrice: 45, capacity: 2, totalRooms: 15 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Better room with mountain view", basePrice: 65, capacity: 2, totalRooms: 10 },
      { id: "family-room", name: "Family Room", description: "Larger room for families", basePrice: 90, capacity: 4, totalRooms: 5 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "The View Ella",
    brand: "Independent",
    hotelType: "Guesthouse",
    starRating: 3,
    shortDescription: "Cozy guesthouse with panoramic mountain views.",
    detailedDescription: "The View Ella lives up to its name with spectacular panoramic views, comfortable rooms, and warm hospitality in a peaceful hillside setting.",
    address: "Upper Lake Road, Ella",
    city: "Ella",
    state: "Uva Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Room Service", "Garden", "Terrace"],
      businessFamily: ["Family Rooms"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Simple room with view", basePrice: 40, capacity: 2, totalRooms: 8 },
      { id: "superior-room", name: "Superior Room", description: "Larger room with better view", basePrice: 55, capacity: 2, totalRooms: 6 },
      { id: "family-room", name: "Family Room", description: "Room for families", basePrice: 80, capacity: 4, totalRooms: 3 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // NEGOMBO (4 hotels)
  {
    name: "Jetwing Blue",
    brand: "Jetwing Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Contemporary beachfront resort near Colombo Airport.",
    detailedDescription: "Jetwing Blue offers modern luxury on Negombo beach, making it perfect for first or last night stays with excellent dining and spa facilities.",
    address: "Ethukala, Negombo",
    city: "Negombo",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Airport Transfer"],
      foodLeisure: ["3 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Fitness Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Conference Facilities"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with pool view", basePrice: 140, capacity: 2, totalRooms: 60 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with ocean view", basePrice: 180, capacity: 2, totalRooms: 40 },
      { id: "suite", name: "Suite", description: "Luxurious suite with separate living area", basePrice: 300, capacity: 3, totalRooms: 20 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Heritance Negombo",
    brand: "Aitken Spence Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Luxury beachfront resort with Geoffrey Bawa influence.",
    detailedDescription: "Heritance Negombo showcases tropical modernism with Geoffrey Bawa-inspired design, offering sophisticated luxury just 20 minutes from the airport.",
    address: "Lewis Place, Negombo",
    city: "Negombo",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Airport Transfer"],
      foodLeisure: ["4 Restaurants", "Beach Bar", "Pool Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Kids Club", "Family Rooms", "Teen Zone", "Conference Facilities"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Stylish room with garden or lagoon view", basePrice: 160, capacity: 2, totalRooms: 80 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with stunning ocean views", basePrice: 210, capacity: 2, totalRooms: 50 },
      { id: "ocean-suite", name: "Ocean Suite", description: "Luxurious beachfront suite", basePrice: 350, capacity: 3, totalRooms: 25 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Amagi Aria",
    brand: "Amagi Hotels",
    hotelType: "Boutique Hotel",
    starRating: 4,
    shortDescription: "Modern boutique hotel near beach and airport.",
    detailedDescription: "Amagi Aria offers contemporary comfort with rooftop dining, comfortable rooms, and convenient location near both beach and airport.",
    address: "Poruthota Road, Negombo",
    city: "Negombo",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Airport Transfer"],
      foodLeisure: ["Rooftop Restaurant", "Bar / Lounge", "Room Service", "Rooftop Pool", "Spa / Wellness"],
      businessFamily: ["Family Rooms", "Business Center"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with city view", basePrice: 90, capacity: 2, totalRooms: 30 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with balcony", basePrice: 120, capacity: 2, totalRooms: 20 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 200, capacity: 4, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Camelot Beach Hotel",
    brand: "Camelot",
    hotelType: "Beach Hotel",
    starRating: 3,
    shortDescription: "Beachfront budget hotel near airport.",
    detailedDescription: "Camelot Beach Hotel offers simple beachfront accommodation at affordable prices, ideal for transit stays near Colombo Airport.",
    address: "Browns Road, Negombo",
    city: "Negombo",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking", "Airport Transfer"],
      foodLeisure: ["Restaurant", "Beach Bar", "Room Service", "Swimming Pool"],
      businessFamily: ["Family Rooms"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Basic room with AC", basePrice: 55, capacity: 2, totalRooms: 40 },
      { id: "sea-view-room", name: "Sea View Room", description: "Room with ocean view", basePrice: 75, capacity: 2, totalRooms: 25 },
      { id: "family-room", name: "Family Room", description: "Larger room for families", basePrice: 110, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // SIGIRIYA (5 hotels)
  {
    name: "Vil Uyana",
    brand: "Jetwing Hotels",
    hotelType: "Luxury Nature Resort",
    starRating: 5,
    shortDescription: "Eco-luxury resort with private dwellings amidst wetlands.",
    detailedDescription: "Vil Uyana offers an extraordinary nature experience with private dwellings scattered across wetlands, paddy fields, and forest, near the iconic Sigiriya Rock.",
    address: "Sigiriya Road, Sigiriya",
    city: "Sigiriya",
    state: "Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Nature Guide"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga", "Nature Walks", "Bird Watching"],
      businessFamily: ["Family Dwellings", "Cultural Tours"]
    },
    roomTypes: [
      { id: "water-dwelling", name: "Water Dwelling", description: "Private dwelling overlooking wetlands", basePrice: 280, capacity: 2, totalRooms: 10 },
      { id: "paddy-dwelling", name: "Paddy Dwelling", description: "Dwelling amidst paddy fields", basePrice: 280, capacity: 2, totalRooms: 10 },
      { id: "forest-dwelling", name: "Forest Dwelling", description: "Secluded forest dwelling", basePrice: 320, capacity: 2, totalRooms: 5 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Water Garden Sigiriya",
    brand: "Water Garden",
    hotelType: "Boutique Hotel",
    starRating: 5,
    shortDescription: "Award-winning boutique hotel with stunning water gardens.",
    detailedDescription: "Water Garden Sigiriya features contemporary architecture integrated with beautiful water features, offering luxury accommodation near ancient Sigiriya.",
    address: "Sigiriya",
    city: "Sigiriya",
    state: "Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness", "Yoga"],
      businessFamily: ["Garden", "Cultural Tours", "Cycling"]
    },
    roomTypes: [
      { id: "garden-room", name: "Water Garden Room", description: "Room with water garden view", basePrice: 200, capacity: 2, totalRooms: 15 },
      { id: "luxury-room", name: "Luxury Room", description: "Spacious room with enhanced amenities", basePrice: 260, capacity: 2, totalRooms: 10 },
      { id: "suite", name: "Suite", description: "Luxurious suite with private courtyard", basePrice: 400, capacity: 3, totalRooms: 5 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Heritance Kandalama",
    brand: "Aitken Spence Hotels",
    hotelType: "Eco Hotel",
    starRating: 5,
    shortDescription: "Iconic Geoffrey Bawa masterpiece built into rock face.",
    detailedDescription: "This legendary Geoffrey Bawa creation merges seamlessly with nature, offering spectacular views of Sigiriya Rock from an eco-luxury hotel built into a cliff face.",
    address: "Kandalama, Dambulla",
    city: "Sigiriya",
    state: "Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["3 Restaurants", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Nature Walks"],
      businessFamily: ["Family Rooms", "Kids Activities", "Conference Facilities"]
    },
    roomTypes: [
      { id: "comfort-room", name: "Comfort Room", description: "Room with jungle or lake view", basePrice: 170, capacity: 2, totalRooms: 80 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Larger room with balcony", basePrice: 220, capacity: 2, totalRooms: 50 },
      { id: "royal-suite", name: "Royal Suite", description: "Luxurious suite with panoramic views", basePrice: 450, capacity: 3, totalRooms: 10 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Aliya Resort and Spa",
    brand: "Aliya",
    hotelType: "Resort",
    starRating: 4,
    shortDescription: "Modern resort with Sigiriya Rock views.",
    detailedDescription: "Aliya Resort offers contemporary comfort with stunning Sigiriya Rock views from rooms and rooftop, plus excellent facilities and service.",
    address: "Sigiriya Road, Sigiriya",
    city: "Sigiriya",
    state: "Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Rooftop Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Fitness Center"],
      businessFamily: ["Family Rooms", "Cultural Tours"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 120, capacity: 2, totalRooms: 40 },
      { id: "deluxe-room", name: "Deluxe Rock View", description: "Room with Sigiriya Rock view", basePrice: 160, capacity: 2, totalRooms: 30 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 260, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Hotel Sigiriya",
    brand: "Jetwing Hotels",
    hotelType: "Heritage Hotel",
    starRating: 4,
    shortDescription: "Historic hotel with colonial charm near Sigiriya Rock.",
    detailedDescription: "Hotel Sigiriya combines colonial architecture with modern comfort, set in expansive gardens with views of the iconic rock fortress.",
    address: "Sigiriya",
    city: "Sigiriya",
    state: "Central Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Rooms", "Garden", "Cultural Tours"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with garden view", basePrice: 100, capacity: 2, totalRooms: 50 },
      { id: "superior-room", name: "Superior Room", description: "Larger room with better amenities", basePrice: 130, capacity: 2, totalRooms: 30 },
      { id: "family-room", name: "Family Room", description: "Spacious room for families", basePrice: 200, capacity: 4, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // MIRISSA (4 hotels)
  {
    name: "Cape Weligama",
    brand: "Resplendent Ceylon",
    hotelType: "Luxury Resort",
    starRating: 5,
    shortDescription: "Clifftop luxury resort with private residences.",
    detailedDescription: "Cape Weligama offers ultra-luxury with private residences, infinity pools, and butler service on a dramatic clifftop location between Mirissa and Weligama.",
    address: "Upper Weligama, Galle",
    city: "Mirissa",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Butler Service", "Free Parking", "Concierge"],
      foodLeisure: ["3 Restaurants", "Beach Club", "Bar / Lounge", "Room Service", "Infinity Pools", "Spa / Wellness", "Water Sports", "Surfing"],
      businessFamily: ["Kids Club", "Family Residences", "Teen Activities"]
    },
    roomTypes: [
      { id: "ocean-suite", name: "Ocean Suite", description: "Luxurious suite with ocean view", basePrice: 450, capacity: 2, totalRooms: 20 },
      { id: "residence", name: "2 Bedroom Residence", description: "Private residence with plunge pool", basePrice: 800, capacity: 4, totalRooms: 15 },
      { id: "luxury-residence", name: "3 Bedroom Residence", description: "Ultimate luxury residence", basePrice: 1200, capacity: 6, totalRooms: 5 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Mandara Resort",
    brand: "Mandara",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Boutique resort on Mirissa Beach.",
    detailedDescription: "Mandara Resort offers intimate beachfront luxury on Mirissa's famous beach, perfect for whale watching and beach relaxation.",
    address: "Mirissa Beach, Mirissa",
    city: "Mirissa",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Beachfront Restaurant", "Bar / Lounge", "Room Service", "Swimming Pool", "Spa / Wellness"],
      businessFamily: ["Family Rooms", "Whale Watching Tours", "Snorkeling"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 110, capacity: 2, totalRooms: 20 },
      { id: "deluxe-room", name: "Deluxe Ocean View", description: "Room with ocean views", basePrice: 150, capacity: 2, totalRooms: 15 },
      { id: "beach-suite", name: "Beach Suite", description: "Beachfront suite", basePrice: 240, capacity: 3, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Paradise Beach Club",
    brand: "Paradise Beach",
    hotelType: "Beach Hotel",
    starRating: 3,
    shortDescription: "Beachfront hotel with laid-back atmosphere.",
    detailedDescription: "Paradise Beach Club offers comfortable beachfront accommodation with a relaxed vibe, perfect for budget-conscious travelers wanting beach access.",
    address: "Mirissa Beach Road, Mirissa",
    city: "Mirissa",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Beach Restaurant", "Bar / Lounge", "Room Service", "Beach Access"],
      businessFamily: ["Family Rooms", "Whale Watching", "Water Sports"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Simple room with fan", basePrice: 50, capacity: 2, totalRooms: 15 },
      { id: "ac-room", name: "AC Room", description: "Air-conditioned room", basePrice: 70, capacity: 2, totalRooms: 12 },
      { id: "beach-room", name: "Beach Room", description: "Direct beach access room", basePrice: 95, capacity: 2, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "The Long Beach Resort",
    brand: "The Long Beach",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Modern beachfront resort with pool and spa.",
    detailedDescription: "The Long Beach Resort offers contemporary comfort on Mirissa beach with excellent facilities including pool, spa, and beachfront dining.",
    address: "Mirissa Beach",
    city: "Mirissa",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Family Rooms", "Kids Pool"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with pool view", basePrice: 130, capacity: 2, totalRooms: 30 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with ocean views", basePrice: 170, capacity: 2, totalRooms: 20 },
      { id: "family-suite", name: "Family Suite", description: "Beachfront family suite", basePrice: 280, capacity: 4, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // BERUWALA (3 hotels)
  {
    name: "Cinnamon Bey Beruwala",
    brand: "Cinnamon Hotels",
    hotelType: "Beach Resort",
    starRating: 5,
    shortDescription: "Luxury beachfront resort with exceptional facilities.",
    detailedDescription: "Cinnamon Bey offers premium beachfront luxury with multiple dining venues, extensive water sports, and excellent spa facilities on Beruwala's golden beach.",
    address: "Beruwala Beach, Beruwala",
    city: "Beruwala",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking", "Concierge"],
      foodLeisure: ["4 Restaurants", "Beach Bar", "Pool Bar", "Room Service", "Swimming Pools", "Spa / Wellness", "Water Sports", "Diving Center"],
      businessFamily: ["Kids Club", "Family Rooms", "Teen Zone", "Conference Facilities"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden or pool view", basePrice: 150, capacity: 2, totalRooms: 80 },
      { id: "deluxe-room", name: "Deluxe Ocean View", description: "Room with ocean views", basePrice: 200, capacity: 2, totalRooms: 60 },
      { id: "suite", name: "Executive Suite", description: "Luxurious suite with separate living area", basePrice: 350, capacity: 3, totalRooms: 20 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Earls Reef Beruwala",
    brand: "Aitken Spence Hotels",
    hotelType: "Beach Hotel",
    starRating: 4,
    shortDescription: "Family-friendly beachfront hotel.",
    detailedDescription: "Earls Reef offers comfortable beachfront accommodation with family-friendly facilities and good dining options on Beruwala beach.",
    address: "Beruwala Beach",
    city: "Beruwala",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Kids Club", "Family Rooms", "Children's Pool"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with garden view", basePrice: 100, capacity: 2, totalRooms: 60 },
      { id: "superior-room", name: "Superior Room", description: "Better room with partial sea view", basePrice: 130, capacity: 2, totalRooms: 40 },
      { id: "family-room", name: "Family Room", description: "Spacious room for families", basePrice: 200, capacity: 4, totalRooms: 25 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Heritance Ayurveda Maha Gedara",
    brand: "Aitken Spence Hotels",
    hotelType: "Ayurveda Resort",
    starRating: 4,
    shortDescription: "Authentic Ayurvedic wellness resort.",
    detailedDescription: "Heritance Ayurveda Maha Gedara specializes in traditional Ayurvedic treatments, offering healing programs in a tranquil beachfront setting.",
    address: "Beruwala",
    city: "Beruwala",
    state: "Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Ayurvedic Restaurant", "Juice Bar", "Ayurvedic Spa", "Yoga", "Meditation", "Beach Access"],
      businessFamily: ["Wellness Programs", "Detox Programs"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Simple room with Ayurvedic amenities", basePrice: 120, capacity: 2, totalRooms: 40 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Larger room with balcony", basePrice: 160, capacity: 2, totalRooms: 25 },
      { id: "suite", name: "Ayurveda Suite", description: "Suite with private treatment area", basePrice: 250, capacity: 2, totalRooms: 10 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // WELIGAMA (4 hotels)
  {
    name: "W15 Weligama",
    brand: "W15",
    hotelType: "Boutique Resort",
    starRating: 5,
    shortDescription: "Luxury boutique resort overlooking Weligama Bay.",
    detailedDescription: "W15 Weligama offers contemporary luxury with stunning bay views, infinity pool, and personalized service in one of Sri Lanka's best surf destinations.",
    address: "Kapparathota Road, Weligama",
    city: "Weligama",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Fine Dining Restaurant", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Surfing", "Yoga"],
      businessFamily: ["Library", "Surf School"]
    },
    roomTypes: [
      { id: "deluxe-room", name: "Deluxe Room", description: "Stylish room with bay view", basePrice: 180, capacity: 2, totalRooms: 12 },
      { id: "bay-view-suite", name: "Bay View Suite", description: "Suite with panoramic views", basePrice: 280, capacity: 2, totalRooms: 8 },
      { id: "penthouse", name: "Penthouse Suite", description: "Top floor suite with private terrace", basePrice: 450, capacity: 3, totalRooms: 2 }
    ],
    currency: "USD",
    featured: true,
    status: "Active",
    verified: true
  },
  {
    name: "Weligama Bay Resort",
    brand: "Weligama Bay",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Beachfront resort perfect for surfing and relaxation.",
    detailedDescription: "Weligama Bay Resort offers direct beach access, comfortable rooms, and excellent surf conditions, ideal for both beginners and experienced surfers.",
    address: "Weligama Beach, Weligama",
    city: "Weligama",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Surf School", "Yoga"],
      businessFamily: ["Family Rooms", "Surf Lessons"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with garden view", basePrice: 110, capacity: 2, totalRooms: 40 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with bay views", basePrice: 150, capacity: 2, totalRooms: 30 },
      { id: "family-suite", name: "Family Suite", description: "Beachfront family suite", basePrice: 250, capacity: 4, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Mirissa Hills",
    brand: "Mirissa Hills",
    hotelType: "Boutique Hotel",
    starRating: 4,
    shortDescription: "Hilltop hotel with panoramic ocean views.",
    detailedDescription: "Perched on a hill overlooking Weligama Bay, Mirissa Hills offers stunning views, infinity pool, and tranquil atmosphere away from the beach crowds.",
    address: "Kadolana, Weligama",
    city: "Weligama",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Bar / Lounge", "Room Service", "Infinity Pool", "Spa / Wellness", "Yoga"],
      businessFamily: ["Garden", "Tuk-tuk to Beach"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with partial view", basePrice: 90, capacity: 2, totalRooms: 15 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with panoramic ocean view", basePrice: 130, capacity: 2, totalRooms: 12 },
      { id: "suite", name: "Luxury Suite", description: "Spacious suite with private balcony", basePrice: 200, capacity: 3, totalRooms: 5 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "South Point Chalets",
    brand: "South Point",
    hotelType: "Beach Chalets",
    starRating: 3,
    shortDescription: "Budget-friendly beach chalets.",
    detailedDescription: "South Point Chalets offers simple, clean beachfront accommodation at affordable prices, perfect for surfers and budget travelers.",
    address: "Weligama Beach",
    city: "Weligama",
    state: "Southern Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Beach Restaurant", "Bar / Lounge", "Beach Access", "Surf Board Rental"],
      businessFamily: ["Family Chalets"]
    },
    roomTypes: [
      { id: "standard-chalet", name: "Standard Chalet", description: "Basic beach chalet", basePrice: 55, capacity: 2, totalRooms: 12 },
      { id: "deluxe-chalet", name: "Deluxe Chalet", description: "Better chalet with AC", basePrice: 75, capacity: 2, totalRooms: 8 },
      { id: "family-chalet", name: "Family Chalet", description: "Larger chalet for families", basePrice: 110, capacity: 4, totalRooms: 5 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },

  // KALPITIYA (3 hotels)
  {
    name: "Kalpitiya Discovery Diving",
    brand: "Kalpitiya Discovery",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Beach resort specializing in water sports and diving.",
    detailedDescription: "Kalpitiya Discovery offers beachfront accommodation with focus on kite surfing, diving, and dolphin watching in this pristine coastal area.",
    address: "Kalpitiya Beach, Kalpitiya",
    city: "Kalpitiya",
    state: "North Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["Restaurant", "Beach Bar", "Room Service", "Swimming Pool", "Diving Center", "Kite Surfing School", "Dolphin Watching"],
      businessFamily: ["Family Rooms", "Water Sports"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Comfortable room with garden view", basePrice: 80, capacity: 2, totalRooms: 20 },
      { id: "ocean-view", name: "Ocean View Room", description: "Room with lagoon views", basePrice: 110, capacity: 2, totalRooms: 15 },
      { id: "family-suite", name: "Family Suite", description: "Two-bedroom suite", basePrice: 180, capacity: 4, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Anantaya Resort & Spa Chilaw",
    brand: "Anantaya",
    hotelType: "Beach Resort",
    starRating: 4,
    shortDescription: "Beachfront resort near Kalpitiya lagoon.",
    detailedDescription: "Anantaya offers comfortable beachfront accommodation with easy access to Kalpitiya's famous kite surfing spots and dolphin watching excursions.",
    address: "Karativu, Chilaw",
    city: "Kalpitiya",
    state: "North Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "24-hour Service", "Free Parking"],
      foodLeisure: ["2 Restaurants", "Beach Bar", "Room Service", "Swimming Pool", "Spa / Wellness", "Water Sports"],
      businessFamily: ["Kids Club", "Family Rooms", "Conference Facilities"]
    },
    roomTypes: [
      { id: "superior-room", name: "Superior Room", description: "Modern room with pool view", basePrice: 100, capacity: 2, totalRooms: 50 },
      { id: "deluxe-room", name: "Deluxe Room", description: "Spacious room with ocean view", basePrice: 140, capacity: 2, totalRooms: 30 },
      { id: "family-suite", name: "Family Suite", description: "Large suite for families", basePrice: 220, capacity: 4, totalRooms: 15 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  },
  {
    name: "Dolphin Beach Resort",
    brand: "Dolphin Beach",
    hotelType: "Beach Hotel",
    starRating: 3,
    shortDescription: "Budget beach hotel with dolphin watching.",
    detailedDescription: "Dolphin Beach Resort offers simple beachfront accommodation with excellent access to dolphin watching tours and water sports at affordable prices.",
    address: "Kalpitiya",
    city: "Kalpitiya",
    state: "North Western Province",
    country: "Sri Lanka",
    facilities: {
      general: ["Free Wi-Fi", "Free Parking"],
      foodLeisure: ["Restaurant", "Beach Bar", "Beach Access", "Dolphin Tours", "Kite Surfing"],
      businessFamily: ["Family Rooms"]
    },
    roomTypes: [
      { id: "standard-room", name: "Standard Room", description: "Simple room with fan", basePrice: 45, capacity: 2, totalRooms: 15 },
      { id: "ac-room", name: "AC Room", description: "Air-conditioned room", basePrice: 60, capacity: 2, totalRooms: 12 },
      { id: "family-room", name: "Family Room", description: "Larger room for families", basePrice: 90, capacity: 4, totalRooms: 8 }
    ],
    currency: "USD",
    featured: false,
    status: "Active",
    verified: true
  }
];
