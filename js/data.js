/**
 * ALLURI WONDERS - Central Data Store
 * Authentic research data & reference design specifications for Alluri Sitarama Raju (ASR) District
 */

const ALLURI_DATA = {
  districtInfo: {
    name: "ALLURI WONDERS",
    teluguQuote: "మన ప్రకృతి ... మన సంస్కృతి ... మన రైతులు ... మన గర్వం",
    tagline: "Experience the Real Beauty of Eastern Ghats",
    quoteTop: "“Nature is not a place to visit, it’s a home to protect.” 🍃",
    headquarters: "Paderu",
    state: "Andhra Pradesh",
    country: "India"
  },

  destinations: [
    {
      id: "araku-valley",
      name: "Araku Valley",
      category: "Scenic Beauty",
      distance: "115 km",
      elevation: "911 m",
      rating: 4.8,
      reviewsCount: 1240,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
      description: "Renowned worldwide for its organic Arabica coffee plantations, rolling emerald meadows, and vibrant tribal Dhimsa dance traditions.",
      bestTime: "September to March",
      entryFee: "Free (Gardens: ₹40)",
      timings: "Open 24/7",
      coords: [18.3273, 82.8775]
    },
    {
      id: "borra-caves",
      name: "Borra Caves",
      category: "Natural Wonder",
      distance: "90 km",
      elevation: "705 m",
      rating: 4.9,
      reviewsCount: 3120,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      description: "One of the deepest and largest caves in India, dating back over a million years with karst limestone stalactites and stalagmites.",
      bestTime: "October to April",
      entryFee: "₹80 (Adults), ₹60 (Children)",
      timings: "10:00 AM – 5:00 PM",
      coords: [18.2811, 83.0401]
    },
    {
      id: "katiki-waterfalls",
      name: "Katiki Waterfalls",
      category: "Waterfalls",
      distance: "95 km",
      elevation: "750 m",
      rating: 4.7,
      reviewsCount: 1420,
      image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80",
      description: "Plunging 50 feet through bamboo groves into a natural pool, reached through an adventurous 4x4 safari jeep ride.",
      bestTime: "August to December",
      entryFee: "Free (Jeep ~₹250/seat)",
      timings: "6:00 AM – 5:00 PM",
      coords: [18.2917, 83.0183]
    },
    {
      id: "pedhabayalu-ytc",
      name: "YTC Pedhabayalu",
      category: "Skill & Cultural Hub",
      distance: "138 km",
      elevation: "870 m",
      rating: 4.9,
      reviewsCount: 520,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80",
      description: "Premier ITDA Youth Training Centre (YTC) empowering indigenous tribal youth with modern technical skills, organic agriculture, and eco-tourism leadership.",
      bestTime: "Throughout the year",
      entryFee: "Free Community Hub",
      timings: "9:00 AM – 5:30 PM",
      coords: [18.2592, 82.5731]
    },
    {
      id: "paderu",
      name: "Paderu",
      category: "Cultural Hub",
      distance: "110 km",
      elevation: "900 m",
      rating: 4.7,
      reviewsCount: 980,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
      description: "Headquarters of Alluri Sitarama Raju district, home to Sri Modakondamma Temple and the weekly Sunday tribal shandy.",
      bestTime: "Throughout the year",
      entryFee: "Free",
      timings: "6:00 AM – 8:30 PM",
      coords: [18.0827, 82.6657]
    },
    {
      id: "chaparai-waterfalls",
      name: "Chaparai Waterfalls",
      category: "Picnic Spot",
      distance: "120 km",
      elevation: "880 m",
      rating: 4.6,
      reviewsCount: 1890,
      image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=600&q=80",
      description: "Continuous sheets of refreshing hill water sliding across smooth rock beds, popular for relaxing family outings.",
      bestTime: "September to February",
      entryFee: "₹20",
      timings: "8:00 AM – 6:00 PM",
      coords: [18.2982, 82.7663]
    },
    {
      id: "tyda-nature-camp",
      name: "Tyda Nature Camp",
      category: "Nature Camp",
      distance: "75 km",
      elevation: "650 m",
      rating: 4.6,
      reviewsCount: 1110,
      image: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=600&q=80",
      description: "AP Tourism eco-sanctuary with rustic log huts, tree cabins, jungle walks, bird watching, and archery guided by tribal naturalists.",
      bestTime: "September to March",
      entryFee: "Day visit: ₹50",
      timings: "9:00 AM – 5:00 PM",
      coords: [18.2167, 83.0500]
    }
  ],

  marketTrends: [
    {
      id: "mkt-1",
      name: "Tomato",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=120&q=80",
      todayPrice: "₹32 / kg",
      trend: "up",
      trendText: "▲ +5%",
      demand: "High"
    },
    {
      id: "mkt-2",
      name: "Onion",
      image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=120&q=80",
      todayPrice: "₹28 / kg",
      trend: "down",
      trendText: "▼ -3%",
      demand: "Normal"
    },
    {
      id: "mkt-3",
      name: "Potato",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=120&q=80",
      todayPrice: "₹25 / kg",
      trend: "stable",
      trendText: "▬ 0%",
      demand: "Steady"
    },
    {
      id: "mkt-4",
      name: "Ginger",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=120&q=80",
      todayPrice: "₹98 / kg",
      trend: "up",
      trendText: "▲ +8%",
      demand: "High"
    },
    {
      id: "mkt-5",
      name: "Turmeric",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=120&q=80",
      todayPrice: "₹84 / kg",
      trend: "up",
      trendText: "▲ +2%",
      demand: "Very High"
    }
  ],

  sidebarCategories: [
    { id: "vegetables", name: "Vegetables", count: 22, icon: "🥬" },
    { id: "fruits", name: "Fruits", count: 18, icon: "🍎" },
    { id: "roots", name: "Dumparallu & Roots", count: 14, icon: "🥔" },
    { id: "seeds", name: "Seeds & Grains", count: 16, icon: "🌾" },
    { id: "spices", name: "Spices", count: 28, icon: "🌶️" },
    { id: "tribal", name: "Tribal Products", count: 15, icon: "🎨" },
    { id: "organics", name: "Organic & Natural", count: 24, icon: "🌱" }
  ],

  productCategories: [
    { id: "all", name: "All Products (42)", count: 42 },
    { id: "vegetables", name: "Vegetables", count: 22 },
    { id: "fruits", name: "Fruits", count: 18 },
    { id: "roots", name: "Roots", count: 14 },
    { id: "seeds", name: "Seeds", count: 16 },
    { id: "spices", name: "Spices", count: 28 },
    { id: "organics", name: "Organics", count: 24 }
  ],

  products: [
    {
      id: "prod-tomato",
      name: "Tomato",
      tag: "Fresh & Organic",
      category: "vegetables",
      price: 32,
      unit: "kg",
      rating: 4.5,
      reviewsCount: 122,
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "prod-brinjal",
      name: "Brinjal",
      tag: "Farm Fresh",
      category: "vegetables",
      price: 28,
      unit: "kg",
      rating: 4.4,
      reviewsCount: 98,
      image: "https://images.unsplash.com/photo-1659283085521-88f2441c2c31?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "prod-carrot",
      name: "Carrot",
      tag: "Naturally Grown",
      category: "vegetables",
      price: 42,
      unit: "kg",
      rating: 4.7,
      reviewsCount: 84,
      image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "prod-ginger",
      name: "Ginger",
      tag: "Premium Quality",
      category: "spices",
      price: 98,
      unit: "kg",
      rating: 4.7,
      reviewsCount: 102,
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "prod-turmeric",
      name: "Turmeric",
      tag: "Aromatic & Pure",
      category: "spices",
      price: 84,
      unit: "kg",
      rating: 4.8,
      reviewsCount: 115,
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "prod-banana",
      name: "Banana",
      tag: "Hill Grown",
      category: "fruits",
      price: 36,
      unit: "kg",
      rating: 4.6,
      reviewsCount: 88,
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80"
    }
  ],

  initialCart: [
    {
      id: "prod-tomato",
      name: "Tomato",
      weight: "1 kg",
      price: 32,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=120&q=80"
    },
    {
      id: "prod-ginger",
      name: "Ginger",
      weight: "1 kg",
      price: 98,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=120&q=80"
    },
    {
      id: "prod-banana",
      name: "Banana",
      weight: "1 kg",
      price: 36,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=120&q=80"
    }
  ],

  trustBadges: [
    {
      icon: "🌾",
      title: "Fresh from Tribal Farmers",
      desc: "Directly to Your Door"
    },
    {
      icon: "🤝",
      title: "Support Tribal & Local Communities",
      desc: "Empower rural livelihoods"
    },
    {
      icon: "💳",
      title: "Multiple Payment Options",
      desc: "UPI • Card • Cash on Delivery"
    },
    {
      icon: "🔒",
      title: "Secure & Safe Shopping",
      desc: "Your Trust, Our Priority"
    },
    {
      icon: "🌿",
      title: "Eco-Friendly Packaging",
      desc: "For a Greener Tomorrow"
    }
  ]
};

if (typeof Object.freeze === 'function') {
  Object.freeze(ALLURI_DATA);
}
