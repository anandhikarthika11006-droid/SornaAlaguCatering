export const BUSINESS_INFO = {
  name: "Sorna Alagu Catering",
  tagline: "AUTHENTIC FLAVOURS • EXCEPTIONAL HOSPITALITY",
  headline: "EVERY CELEBRATION DESERVES A FEAST.",
  subheadline: "Bringing people together through authentic flavours, thoughtful hospitality and unforgettable catering experiences.",
  phone: "9688342430",
  whatsappNumber: "919688342430",
  whatsappUrl: "https://wa.me/919688342430",
  location: "Amravathi Pudhur, Tamil Nadu",
  shortLocation: "Amravathi Pudhur",
  copyrightYear: 2026,
};

export const SERVICES = [
  {
    id: "wedding",
    title: "Wedding Catering",
    shortDesc: "Traditional wedding feasts and thoughtfully arranged dining experiences.",
    description: "Honouring timeless culinary heritage with grand banana-leaf spreads, attentive traditional serving, and masterfully crafted multi-course wedding feasts that leave your guests raving.",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=80",
    eventType: "Wedding",
    features: ["Authentic Elai Sappadu (Banana Leaf Feast)", "Experienced Traditional Service Team", "Custom Auspicious Muhurtham Menus"],
    popular: true
  },
  {
    id: "engagement",
    title: "Engagement Catering",
    shortDesc: "Delicious food arrangements for engagement ceremonies and family celebrations.",
    description: "Curated delicacies tailored for intimate rings and joyous family unions, blending traditional tastes with contemporary hospitality and warm service.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
    eventType: "Engagement",
    features: ["Artisan Welcome Drinks & Starters", "Elegant Buffet or Leaf Service", "Signature Sweets for the Couple"],
    popular: false
  },
  {
    id: "reception",
    title: "Reception Catering",
    shortDesc: "Elegant catering for grand receptions and memorable occasions.",
    description: "Sophisticated buffet spreads and interactive live counters featuring mouthwatering starters, aromatic biryanis, gravies, and grand dessert selections.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80",
    eventType: "Reception",
    features: ["Live Cooking & Chat Counters", "Grand Multi-Cuisine Presentation", "Polished Serving Professionals"],
    popular: true
  },
  {
    id: "birthday",
    title: "Birthday Catering",
    shortDesc: "Food arrangements for birthdays and private celebrations.",
    description: "Flavour-packed menus loved by children, elders, and youth alike. From delightful finger foods to satisfying festive mains and desserts.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80",
    eventType: "Birthday",
    features: ["Kid-Friendly & Crowd-Favorite Dishes", "Customizable Snack & Dinner Menus", "Hassle-Free Table & Buffet Setup"],
    popular: false
  },
  {
    id: "corporate",
    title: "Corporate Catering",
    shortDesc: "Catering for meetings, corporate gatherings and office events.",
    description: "Punctual, hygienic, and tastefully presented culinary service for boardroom lunches, annual corporate galas, and professional seminars.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
    eventType: "Corporate",
    features: ["Strict Timeliness & Hygiene Standards", "Executive Bento Boxes or Buffet", "Flexible Capacity for 25 to 1000+ Attendees"],
    popular: false
  },
  {
    id: "housewarming",
    title: "Housewarming & Family Functions",
    shortDesc: "Traditional food experiences for intimate family gatherings.",
    description: "Auspicious Griha Pravesh breakfasts, Seemantham spreads, and milestone anniversary lunches prepared with sanctity, devotion, and homely perfection.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80",
    eventType: "Housewarming",
    features: ["Auspicious Morning Breakfast Menus", "Traditional Ghee Roasts & Filter Coffee", "Warm, Courteous Guest Serving"],
    popular: false
  }
];

export const MENU_CATEGORIES = [
  { id: "traditional-meals", label: "Traditional South Indian Meals" },
  { id: "veg-specialties", label: "Vegetarian Specialties" },
  { id: "non-veg-specialties", label: "Non-Vegetarian Specialties" },
  { id: "welcome-drinks", label: "Welcome Drinks" },
  { id: "starters", label: "Starters" },
  { id: "main-course", label: "Main Course" },
  { id: "rice-varieties", label: "Rice Varieties" },
  { id: "traditional-sweets", label: "Traditional Sweets" },
  { id: "desserts", label: "Desserts" },
];

export const MENU_ITEMS = [
  // Traditional South Indian Meals
  {
    id: "tm-1",
    category: "traditional-meals",
    name: "Royal Kalyana Virundhu (Wedding Leaf Feast)",
    description: "Full traditional multi-course meal served on fresh plantain leaf with 22+ auspicious items including payasam, vadai, kootu, poriyal, sambar, rasam, and mor.",
    tags: ["Signature", "Traditional", "Pure Veg"],
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tm-2",
    category: "traditional-meals",
    name: "Traditional Chettinad Feast Spread",
    description: "Authentic regional lunch featuring hand-ground spicy gravies, crispy appalam, seasoned greens, buttermilk curry, and slow-simmered rasam.",
    tags: ["Authentic", "Chettinad Heritage"],
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tm-3",
    category: "traditional-meals",
    name: "Grand Morning Tiffin Virundhu",
    description: "Steaming hot idlis, crispy medu vadai, melt-in-the-mouth ven pongal, ghee roast dosai served with three chutneys, sambar, and kesari.",
    tags: ["Breakfast Specialty", "Morning Feast"],
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
  },

  // Vegetarian Specialties
  {
    id: "veg-1",
    category: "veg-specialties",
    name: "Paneer Butter Masala & Malai Kofta",
    description: "Cottage cheese cubes cooked in rich, slow-cooked cashew-tomato gravy infused with fragrant kasuri methi and fresh cream.",
    tags: ["Rich Gravy", "Party Favorite"],
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "veg-2",
    category: "veg-specialties",
    name: "Ennai Kathirikai & Urulai Roast",
    description: "Baby brinjals stuffed with roasted spice paste and baby potatoes tossed with spicy Chettinad masala roast.",
    tags: ["Traditional Favorite", "South Indian"],
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "veg-3",
    category: "veg-specialties",
    name: "Avial & Vazhaipoo Vadai",
    description: "Classic Kerala-style vegetable avial simmered in ground coconut and yogurt, paired with crispy banana flower lentil patties.",
    tags: ["Heritage Special", "Festive"],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },

  // Non-Vegetarian Specialties
  {
    id: "nv-1",
    category: "non-veg-specialties",
    name: "Special Mutton Chukka Varuval",
    description: "Tender chunks of fresh mutton slow-roasted with freshly crushed shallots, dry red chillies, curry leaves, and black pepper.",
    tags: ["Chettinad Special", "Signature Dish"],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "nv-2",
    category: "non-veg-specialties",
    name: "Traditional Nattu Kozhi Pepper Gravy",
    description: "Free-range country chicken simmered in robust freshly stone-ground black pepper and coriander gravy.",
    tags: ["Country Chicken", "Aromatic Spices"],
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "nv-3",
    category: "non-veg-specialties",
    name: "Vanjaram Fish Fry & Meen Kulambu",
    description: "Crispy tawa-seared king seer fish steaks and tangy, spicy tamarind-based village fish curry.",
    tags: ["Coastal Delight", "Fresh Catch"],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80"
  },

  // Welcome Drinks
  {
    id: "wd-1",
    category: "welcome-drinks",
    name: "Elaneer Payasam & Tender Coconut Punch",
    description: "Chilled natural tender coconut water infused with soft coconut pulp, a hint of cardamom, and mild saffron.",
    tags: ["Refreshing", "Crowd Favorite"],
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wd-2",
    category: "welcome-drinks",
    name: "Nannari Sarbath & Panakam",
    description: "Traditional herbal sarsaparilla root syrup drink with basil seeds, and auspicious jaggery-ginger panakam.",
    tags: ["Traditional Cooling", "Herbal"],
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wd-3",
    category: "welcome-drinks",
    name: "Rose Milk & Mango Blossom Mocktail",
    description: "Fragrant chilled rose milk infused with real rose petals, and seasonal pulpy mango mocktail with mint sprigs.",
    tags: ["Celebration", "Chilled"],
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80"
  },

  // Starters
  {
    id: "st-1",
    category: "starters",
    name: "Crispy Gobi 65 & Paneer Tikka",
    description: "Batter-fried spiced cauliflower florets tossed with curry leaves, and marinated char-grilled cottage cheese skewers.",
    tags: ["Crispy", "Popular Starter"],
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "st-2",
    category: "starters",
    name: "Chicken 65 & Golden Prawn Pepper Fry",
    description: "Authentic fiery South Indian chicken 65 and crisp batter-fried prawns tossed in crushed garlic and black pepper.",
    tags: ["Non-Veg Starter", "Crispy & Spicy"],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "st-3",
    category: "starters",
    name: "Medu Vadai & Masala Vada Platter",
    description: "Golden crisp urad dal vadai with fresh coconut chutney, and crunchy spiced chana dal masala vadai.",
    tags: ["Traditional Snack", "Crispy Delight"],
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80"
  },

  // Main Course
  {
    id: "mc-1",
    category: "main-course",
    name: "Ceylon Egg Parotta & Bun Parotta",
    description: "Flaky, multi-layered Madurai style bun parottas served with rich, aromatic chicken or vegetable salna.",
    tags: ["Live Counter", "Guest Favorite"],
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mc-2",
    category: "main-course",
    name: "Soft Idiyappam & Appam with Coconut Milk",
    description: "Steamed string hoppers and fermented rice bowl hoppers served with sweet cardamom coconut milk and spicy kurma.",
    tags: ["Light & Delicate", "South Indian Heritage"],
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "mc-3",
    category: "main-course",
    name: "Butter Naan & Garlic Roti with Kadai Paneer",
    description: "Tandoor baked breads served alongside rich cottage cheese and bell peppers simmered in roasted spice gravy.",
    tags: ["North Indian Counter", "Fresh Tandoor"],
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80"
  },

  // Rice Varieties
  {
    id: "rv-1",
    category: "rice-varieties",
    name: "Authentic Seeraga Samba Mutton Dum Biryani",
    description: "Fragrant short-grain Seeraga Samba rice cooked on gentle dum with succulent mutton pieces, fried onions, and whole spices.",
    tags: ["Dindigul & Ambur Heritage", "Chef Specialty"],
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "rv-2",
    category: "rice-varieties",
    name: "Kalyana Bisibelebath & Ghee Pongal",
    description: "Spiced lentil-rice delicacy loaded with fresh vegetables and cashews in pure ghee, accompanied by spicy potato chips.",
    tags: ["Wedding Classic", "Pure Ghee"],
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "rv-3",
    category: "rice-varieties",
    name: "Puliogare, Lemon Rice & Curd Rice Trio",
    description: "Temple-style spicy tamarind rice, tempered fragrant lemon rice, and velvety cooling curd rice with pomegranate and mustard tadka.",
    tags: ["Auspicious Trio", "Homely Flavours"],
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
  },

  // Traditional Sweets
  {
    id: "sw-1",
    category: "traditional-sweets",
    name: "Pure Ghee Mysore Pak & Badam Halwa",
    description: "Melt-in-mouth traditional gram flour sweet infused with royal desi ghee, paired with rich almond paste halwa.",
    tags: ["Royal Sweet", "Desi Ghee"],
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sw-2",
    category: "traditional-sweets",
    name: "Tirunelveli Wheat Halwa & Jangri",
    description: "Glossy, aromatic whole wheat halwa slow-stirred for hours in copper cauldrons with ghee, alongside juicy golden jangris.",
    tags: ["Heritage Sweet", "Festive Favorite"],
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sw-3",
    category: "traditional-sweets",
    name: "Kaju Katli & Palkova",
    description: "Fine silver-leaf garnished cashew diamond sweets and authentic Srivilliputhur-style slow-reduced milk palkova.",
    tags: ["Celebration Classic", "Sweet Tooth"],
    image: "https://images.unsplash.com/photo-1605197586548-971c26b80261?auto=format&fit=crop&w=800&q=80"
  },

  // Desserts
  {
    id: "ds-1",
    category: "desserts",
    name: "Ada Pradhaman & Semiya Sago Payasam",
    description: "Classic Kerala steamed rice flake payasam stewed in jaggery and coconut milk, topped with fried coconut bits and cashews.",
    tags: ["Traditional Payasam", "Festive Highlight"],
    image: "https://images.unsplash.com/photo-1605197586548-971c26b80261?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "ds-2",
    category: "desserts",
    name: "Warm Gulab Jamun with Vanilla Ice Cream",
    description: "Soft golden khoya dumplings soaked in rose-cardamom syrup, served hot with a scoop of premium creamy vanilla bean ice cream.",
    tags: ["All-Time Favorite", "Hot & Cold"],
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "ds-3",
    category: "desserts",
    name: "Fruit Salad with Custard & Kumbakonam Degree Coffee",
    description: "Freshly cut seasonal fruits tossed in delicate vanilla cream custard, followed by aromatic South Indian filter degree coffee in brass dabarah.",
    tags: ["Grand Finale", "Coffee Experience"],
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Authentic Taste",
    description: "Handcrafted recipes preserving time-honoured South Indian culinary traditions with authentic ground masalas.",
    icon: "UtensilsCrossed"
  },
  {
    title: "Fresh Ingredients",
    description: "Sourcing strictly fresh farm produce, pure ghee, and unadulterated cold-pressed oils for uncompromised flavour.",
    icon: "Sparkles"
  },
  {
    title: "Hygiene & Quality",
    description: "Impeccably clean cooking facilities, certified food-grade equipment, and disciplined culinary hygiene standards.",
    icon: "ShieldCheck"
  },
  {
    title: "Professional Service",
    description: "Well-trained, uniformly groomed serving staff ensuring attentive, graceful, and warm hospitality for every guest.",
    icon: "Users"
  },
  {
    title: "Customised Menus",
    description: "Flexible menu designs crafted around your cultural customs, event timeline, dietary preferences, and budget.",
    icon: "ScrollText"
  },
  {
    title: "Reliable Event Coordination",
    description: "Punctual execution, meticulous buffet setup, and seamless serving flow so you can be completely stress-free.",
    icon: "Clock"
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Traditional Plantain Leaf Feast",
    category: "Traditional Meals",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=80",
    description: "Authentic multi-course banana leaf wedding service with traditional delicacies."
  },
  {
    id: 2,
    title: "Grand Wedding Reception Spread",
    category: "Weddings",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    description: "Lavish banquet tables with royal South Indian dinner arrangements."
  },
  {
    id: 3,
    title: "Aromatic Seeraga Samba Biryani",
    category: "Special Dishes",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
    description: "Signature slow-cooked dum biryani prepared with premium local spices."
  },
  {
    id: 4,
    title: "Elegant Buffet Arrangement",
    category: "Buffet",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
    description: "Warm brass chafing dishes and spotless buffet line for grand receptions."
  },
  {
    id: 5,
    title: "Crisp Golden Ghee Roast Dosas",
    category: "Traditional Meals",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80",
    description: "Live dosa counter with fresh coconut, mint, and tomato chutneys."
  },
  {
    id: 6,
    title: "Festive Banquet Table Setting",
    category: "Weddings",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    description: "Refined aesthetic tableware and warm floral ambience for family gatherings."
  },
  {
    id: 7,
    title: "Assorted Festive Starters",
    category: "Special Dishes",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    description: "Freshly fried hot savouries prepared on-site for welcoming guests."
  },
  {
    id: 8,
    title: "Heritage South Indian Feast",
    category: "Traditional Meals",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
    description: "Complete festive meal showcasing authentic vegetarian culinary arts."
  },
  {
    id: 9,
    title: "Traditional Sweets & Halwa Platter",
    category: "Special Dishes",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1200&q=80",
    description: "Desi ghee sweets crafted for auspicious beginnings and milestones."
  },
  {
    id: 10,
    title: "Contemporary Buffet Service",
    category: "Buffet",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80",
    description: "Seamless catering flow designed for high guest volume without queue delays."
  }
];
