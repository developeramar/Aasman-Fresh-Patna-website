import { Category, Product, StoreFeature, GalleryPhoto } from '../types';

export const STORE_INFO = {
  name: 'AASMAN FRESH SUPERMARKET',
  shortName: 'Aasman Fresh',
  tagline: 'Fresh Choices. Better Living.',
  storeBoardText: '7 TO 11',
  locationIdentifier: 'S.K. PURI',
  city: 'Patna, Bihar',
  openingHours: '7:00 AM – 11:00 PM (All 7 Days)',
  announcement: 'Welcome to Aasman Fresh Supermarket – Your Everyday Shopping Destination.',
  phoneDisplay: '+91 (Store Desk - S.K. Puri)',
  storeHighlights: [
    'Air-Conditioned Shopping Aisles',
    'Open 7 AM to 11 PM Daily',
    'Fresh Dairy & Chilled Chillers',
    'Premium Cosmetics & Personal Care Corner',
    'Wide Selection of Daily Staples & Grains',
    'Convenient Wheelchair & Trolley Access'
  ]
};

export const STORE_IMAGES = {
  signboard: '/assets/aistudio/image_b6df07d7.png',
  storeInteriorWide: '/assets/aistudio/image_2808ef1f.png',
  aisleGrocery: '/assets/aistudio/image_dc696934.png',
  dairyRefrigerator: '/assets/aistudio/image_fccba913.png',
  personalCareShelves: '/assets/aistudio/image_cb3b0939.png',
  beautyCosmeticsGlow: '/assets/aistudio/image_a73412f6.png',
  roastedPuffedChana: '/assets/aistudio/image_b0882658.png',
  snacksEndcap: '/assets/aistudio/image_f9d3e046.png',
  staplesFloorGrains: '/assets/aistudio/image_e8201abb.png',
  buddhaShowpiece: '/assets/aistudio/image_d4f9bd5a.png',
};

export const CATEGORIES_DATA: Category[] = [
  {
    id: 'groceries-staples',
    name: 'Groceries & Staples',
    hindiName: 'अनाज एवं किराना',
    image: STORE_IMAGES.staplesFloorGrains,
    itemCount: 'Aisle 1 & 2',
    description: 'High quality pulses, aromatic rice, flours, edible oils, spices, and whole grains stored in hygienic food-grade containers.',
    popularItems: ['Basmati Rice', 'Chakki Atta', 'Cooking Oils', 'Pulses & Dals', 'Spices'],
    tag: 'Staples'
  },
  {
    id: 'snacks-namkeen',
    name: 'Snacks & Namkeen',
    hindiName: 'नमकीन एवं स्नैक्स',
    image: STORE_IMAGES.snacksEndcap,
    itemCount: 'Aisle 3',
    description: 'Crisp Indian savouries, branded namkeen, extruded snacks, potato chips, and instant munchies for family time.',
    popularItems: ['Branded Namkeen', 'Crisps', 'Puffed Snacks', 'Bikaneri Bhujia', 'Wafers'],
    tag: 'Snacks'
  },
  {
    id: 'dry-fruits-nuts',
    name: 'Dry Fruits & Nuts',
    hindiName: 'मेवे एवं भुना चना',
    image: STORE_IMAGES.roastedPuffedChana,
    itemCount: 'Specialty Rack',
    description: 'Nutrient-rich almonds, cashews, raisins, walnuts, and traditional roasted puffed chana (भुना चना) packs.',
    popularItems: ['Roasted Puffed Chana', 'California Almonds', 'Cashew Nuts', 'Kishmish', 'Flavoured Seeds'],
    tag: 'Dry Fruits'
  },
  {
    id: 'dairy-beverages',
    name: 'Dairy & Beverages',
    hindiName: 'डेयरी एवं पेय पदार्थ',
    image: STORE_IMAGES.dairyRefrigerator,
    itemCount: 'Chiller Zone',
    description: 'Temperature-controlled multi-deck chillers loaded with fresh milk, butter, cheese, gourmet syrups, energy drinks, and fruit juices.',
    popularItems: ['Amul Butter & Ghee', 'Monin Gourmet Syrups', 'Fresh Milk', 'Cheese Slices', 'Cold Fruit Drinks'],
    tag: 'Chilled'
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    hindiName: 'पर्सनल केयर',
    image: STORE_IMAGES.personalCareShelves,
    itemCount: 'Aisle 4',
    description: 'Complete grooming solutions including premium deodorants, perfumes, body mists, men’s styling, and oral care.',
    popularItems: ['Denver & Engage Deos', 'Body Sprays', 'Shampoos', 'Face Washes', 'Flasks & Bottles'],
    tag: 'Grooming'
  },
  {
    id: 'beauty-cosmetics',
    name: 'Beauty & Cosmetics',
    hindiName: 'सौंदर्य एवं प्रसाधन',
    image: STORE_IMAGES.beautyCosmeticsGlow,
    itemCount: 'Premium Glow Wall',
    description: 'Dedicated illuminated display shelves featuring luxury skincare, natural body washes, radiance moisturizers, and cosmetics.',
    popularItems: ['The Body Shop Shower Gels', 'Lotus Herbals Radiance', 'Body Butter', 'Hydrating Lotions'],
    tag: 'Cosmetics'
  },
  {
    id: 'household-essentials',
    name: 'Household Essentials',
    hindiName: 'घरेलू सामान',
    image: STORE_IMAGES.aisleGrocery,
    itemCount: 'Aisle 5',
    description: 'Detergents, floor cleaners, dishwash liquids, kitchen accessories, insulated flasks, and everyday home upkeep necessities.',
    popularItems: ['Cleaners', 'Kitchen Paper & Foils', 'Dishwash Bars', 'Air Fresheners', 'Storage Jars'],
    tag: 'Home Care'
  },
  {
    id: 'chocolates-confectionery',
    name: 'Chocolates & Confectionery',
    hindiName: 'चॉकलेट्स एवं बिस्कुट',
    image: STORE_IMAGES.storeInteriorWide,
    itemCount: 'Aisle 6',
    description: 'Irresistible assortment of Indian and imported chocolates, dessert syrups, premium butter cookies, and crunchy biscuits.',
    popularItems: ['Hershey’s Syrups', 'NutriChoice', 'Kravour Coconut Cookies', 'Choco Bites', 'Wafers'],
    tag: 'Sweet Treats'
  }
];

export const FEATURED_PRODUCTS_DATA: Product[] = [
  {
    id: 'prod-roasted-chana',
    name: 'Roasted Puffed Chana (भुना चना)',
    category: 'Dry Fruits & Nuts',
    image: STORE_IMAGES.roastedPuffedChana,
    badge: 'Store Favorite',
    availability: 'Available In Store',
    description: 'Crispy, freshly packaged healthy roasted chana rich in natural protein and fiber, sourced directly for premium crunch.',
    shelfLocation: 'Specialty Healthy Snack Rack',
    tags: ['Protein Rich', 'Authentic Indian Snack', 'Crispy']
  },
  {
    id: 'prod-body-shop-rose',
    name: 'The Body Shop British Rose Shower Gel',
    category: 'Beauty & Cosmetics',
    image: STORE_IMAGES.beautyCosmeticsGlow,
    badge: 'Premium Range',
    availability: 'Available In Store',
    description: 'Infused with the essence of hand-picked British roses, leaves skin feeling fresh, fragrant, and petal-soft.',
    shelfLocation: 'Cosmetics Illuminated Display Wall',
    tags: ['Skin Radiance', 'Floral Scent', 'Vegan Care']
  },
  {
    id: 'prod-lotus-herbals',
    name: 'Lotus Herbals WhiteGlow Skin Radiance Kit',
    category: 'Beauty & Cosmetics',
    image: STORE_IMAGES.beautyCosmeticsGlow,
    badge: 'Popular',
    availability: 'Available In Store',
    description: 'Gentle herbal formulation designed to clarify, moisturize, and rejuvenate skin for a natural radiant glow.',
    shelfLocation: 'Cosmetics Illuminated Display Wall',
    tags: ['Herbal Care', 'Moisturizing', 'Daily Use']
  },
  {
    id: 'prod-monin-syrups',
    name: 'Monin Gourmet Flavored Syrups',
    category: 'Dairy & Beverages',
    image: STORE_IMAGES.dairyRefrigerator,
    badge: 'Cafe Grade',
    availability: 'Available In Store',
    description: 'Exquisite range of beverage syrups ideal for mocktails, shakes, coffees, and chilled summer quenchers.',
    shelfLocation: 'Chiller Top Display Deck',
    tags: ['Beverages', 'Mocktails & Coffee', 'Barista Pick']
  },
  {
    id: 'prod-amul-dairy',
    name: 'Amul & Go Cheese, Butter & Fresh Dairy',
    category: 'Dairy & Beverages',
    image: STORE_IMAGES.dairyRefrigerator,
    badge: 'Chilled Daily',
    availability: 'Available In Store',
    description: 'Kept chilled in commercial refrigerators to ensure 100% freshness, rich taste, and authentic dairy richness.',
    shelfLocation: 'Commercial Refrigerator Zone',
    tags: ['Pure Dairy', 'Temperature Controlled', 'Breakfast Essential']
  },
  {
    id: 'prod-nutrichoice-kravour',
    name: 'NutriChoice & Kravour Crispy Cookies',
    category: 'Chocolates & Confectionery',
    image: STORE_IMAGES.storeInteriorWide,
    badge: 'Tea Time Special',
    availability: 'Available In Store',
    description: 'Assorted butter, coconut, and multigrain biscuits packed with crispness to elevate your morning tea and evening coffee.',
    shelfLocation: 'Bakery & Biscuits Aisle',
    tags: ['Tea Companion', 'Fresh Batch', 'Crisp Baked']
  },
  {
    id: 'prod-hersheys-confectionery',
    name: 'Hershey’s Syrups & Choco Spreads',
    category: 'Chocolates & Confectionery',
    image: STORE_IMAGES.snacksEndcap,
    badge: 'Kids Favorite',
    availability: 'Available In Store',
    description: 'Smooth chocolate and strawberry syrups perfect for milkshakes, ice cream sundaes, and dessert toppings.',
    shelfLocation: 'Confectionery Endcap Rack',
    tags: ['Chocolate', 'Dessert Topping', 'Sweet Treats']
  },
  {
    id: 'prod-fragrances-grooming',
    name: 'Denver & Engage Long-Lasting Fragrances',
    category: 'Personal Care',
    image: STORE_IMAGES.personalCareShelves,
    badge: 'All-Day Freshness',
    availability: 'Available In Store',
    description: 'Wide assortment of masculine and feminine deodorants, pocket perfumes, and refreshing body mists.',
    shelfLocation: 'Personal Grooming Aisle',
    tags: ['Long Lasting', 'Deodorants', 'Body Sprays']
  },
  {
    id: 'prod-staples-grains',
    name: 'Tata Sampann & Kosh Whole Grains & Atta',
    category: 'Groceries & Staples',
    image: STORE_IMAGES.staplesFloorGrains,
    badge: 'Kitchen Essential',
    availability: 'Available In Store',
    description: 'Unpolished grains, high quality wheat flours, and clean packaged pulses stored in hygienic bulk containers.',
    shelfLocation: 'Main Staples & Grains Section',
    tags: ['Purity Guaranteed', 'Unpolished Dals', 'Wholesome']
  },
  {
    id: 'prod-pringles-crisps',
    name: 'Pringles Assorted Potato Crisps',
    category: 'Snacks & Namkeen',
    image: STORE_IMAGES.staplesFloorGrains,
    badge: 'Grab & Go',
    availability: 'Available In Store',
    description: 'Crisp, stackable chips packed in iconic canister tubes with classic sour cream & onion, spicy, and original flavors.',
    shelfLocation: 'Center Aisle Snack Tower',
    tags: ['Crispy Snack', 'Popular Canister', 'Party Snack']
  },
  {
    id: 'prod-cello-flasks',
    name: 'Cello Duro Stainless Steel Flasks & Bottles',
    category: 'Household Essentials',
    image: STORE_IMAGES.personalCareShelves,
    badge: 'Durable Quality',
    availability: 'Available In Store',
    description: 'Double walled vacuum insulated bottles keeping hot beverages hot and chilled water cold throughout the day.',
    shelfLocation: 'Home Utility Top Shelves',
    tags: ['Stainless Steel', 'Thermal Flask', 'BPA Free']
  },
  {
    id: 'prod-frooti-fruit-drinks',
    name: 'Frooti & Assorted Chilled Fruit Juices',
    category: 'Dairy & Beverages',
    image: STORE_IMAGES.dairyRefrigerator,
    badge: 'Instant Refreshment',
    availability: 'Available In Store',
    description: 'Rich mango nectar and assorted refreshing fruit juices stored ice-cold in our refrigerated showcase.',
    shelfLocation: 'Chiller Lower Decks',
    tags: ['Mango Drink', 'Chilled Juices', 'Ready to Drink']
  }
];

export const WHY_CHOOSE_US_DATA: StoreFeature[] = [
  {
    icon: 'Store',
    title: 'Wide Product Selection',
    description: 'From pantry staples and traditional roasted chana to high-end skincare, Monin syrups, and chilled dairy—all under one expansive roof.',
    highlight: '10+ Broad Categories'
  },
  {
    icon: 'ShoppingBag',
    title: 'Everyday Essentials',
    description: 'Your trusted neighborhood supermarket in S.K. Puri catering to all household needs with daily fresh restocking and reliable availability.',
    highlight: '7 AM to 11 PM Everyday'
  },
  {
    icon: 'ShieldCheck',
    title: 'Quality Products',
    description: 'Hygienically maintained shelves, temperature-controlled chillers for dairy, and direct sourcing of trusted national and international brands.',
    highlight: '100% Authentic Stock'
  },
  {
    icon: 'Clock',
    title: 'Convenient Shopping',
    description: 'Spacious well-lit aisles, clear category signage, peaceful ambiance, and prompt checkout counters for a hassle-free shopping trip.',
    highlight: 'S.K. Puri Prime Location'
  }
];

export const GALLERY_PHOTOS_DATA: GalleryPhoto[] = [
  {
    id: 'gal-signboard',
    title: 'Exterior Supermarket Signboard',
    category: 'storefront',
    description: 'The iconic modern black storefront board of AASMAN FRESH SUPERMARKET in S.K. Puri featuring the green leaf & shopping cart logo and "7 TO 11" timing hallmark.',
    image: STORE_IMAGES.signboard,
    isFeatured: true,
    aspect: 'landscape',
    tag: 'Storefront Entrance'
  },
  {
    id: 'gal-interior-wide',
    title: 'Spacious Store Interior & Aisles',
    category: 'aisles',
    description: 'Brightly illuminated wide central shopping lanes with bakery displays, overhead track lighting, and organized product shelves.',
    image: STORE_IMAGES.storeInteriorWide,
    isFeatured: true,
    aspect: 'landscape',
    tag: 'Interior View'
  },
  {
    id: 'gal-aisles-grocery',
    title: 'Supermarket Aisles & Shelves',
    category: 'aisles',
    description: 'Meticulously organized aisles stocked with household items, packaged snacks, and everyday cooking groceries.',
    image: STORE_IMAGES.aisleGrocery,
    aspect: 'tall',
    tag: 'Grocery Aisles'
  },
  {
    id: 'gal-dairy-refrigerator',
    title: 'Refrigerator & Dairy Section',
    category: 'dairy',
    description: 'Large glass-door and multi-tier refrigerated unit showcasing fresh butter, cheese, gourmet syrups, energy drinks, and flavored milks.',
    image: STORE_IMAGES.dairyRefrigerator,
    isFeatured: true,
    aspect: 'tall',
    tag: 'Chiller & Dairy'
  },
  {
    id: 'gal-cosmetics-glow',
    title: 'Beauty & Cosmetics Illuminated Wall',
    category: 'personal-care',
    description: 'Warm LED-lit wooden shelves showcasing luxury skincare and shower gels including The Body Shop and Lotus Herbals.',
    image: STORE_IMAGES.beautyCosmeticsGlow,
    aspect: 'landscape',
    tag: 'Cosmetics Corner'
  },
  {
    id: 'gal-personal-care',
    title: 'Personal Care & Fragrance Aisles',
    category: 'personal-care',
    description: 'Extensive range of body sprays, grooming products, insulated flasks, and toiletries arranged for easy browsing.',
    image: STORE_IMAGES.personalCareShelves,
    aspect: 'tall',
    tag: 'Personal Grooming'
  },
  {
    id: 'gal-chana-snacks',
    title: 'Dry Fruits & Traditional Roasted Chana',
    category: 'snacks',
    description: 'Authentic packs of Roasted Puffed Chana (भुना चना) and wholesome dry snacks packed fresh for nutrition lovers.',
    image: STORE_IMAGES.roastedPuffedChana,
    aspect: 'portrait',
    tag: 'Healthy Snacks'
  },
  {
    id: 'gal-snack-endcap',
    title: 'Snacks & Confectionery Rack',
    category: 'snacks',
    description: 'Towering shelves of premium wafers, chocolates, Hershey’s dessert syrups, and crunchy cookies at the aisle endcap.',
    image: STORE_IMAGES.snacksEndcap,
    aspect: 'tall',
    tag: 'Confectionery'
  },
  {
    id: 'gal-staples-drums',
    title: 'Grains & Bulk Grocery Sale Section',
    category: 'aisles',
    description: 'Clean stainless containers with rice, flour, and staples beneath the Super Save Grocery Sale banner.',
    image: STORE_IMAGES.staplesFloorGrains,
    aspect: 'tall',
    tag: 'Staples & Grains'
  },
  {
    id: 'gal-buddha-piece',
    title: 'Decorative Buddha Water Showpiece',
    category: 'ambiance',
    description: 'Serene illuminated stone Buddha water fountain showpiece creating a calming and positive welcoming ambiance right at the store entrance.',
    image: STORE_IMAGES.buddhaShowpiece,
    isFeatured: false,
    aspect: 'portrait',
    tag: 'Store Ambiance'
  }
];
