export const products = [
  // Fruits & Vegetables
  {
    id: 1001,
    name: "Fresh Tomatoes",
    slug: "fresh-tomatoes",
    categoryId: 1,
    subcategoryId: 101,
    price: 40,
    originalPrice: 60,
    unit: "kg",
    image: "https://cdn.prod.website-files.com/647f5f57971124c0cca3b75f/64879ed0accadf3f2cbfb474_tvftomato.png",
    images: [
      "https://cdn.prod.website-files.com/647f5f57971124c0cca3b75f/64879ed0accadf3f2cbfb474_tvftomato.png",
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop"
    ],
    description: "Fresh, red tomatoes perfect for salads and cooking",
    brand: "Farm Fresh",
    inStock: true,
    rating: 4.5,
    reviews: 234,
    isOrganic: false,
    isBestseller: true,
    tags: ["vegetables", "fresh", "daily"],
    nutritionalInfo: {
      calories: 18,
      protein: 0.9,
      carbs: 3.9,
      fat: 0.2
    }
  },
  {
    id: 1002,
    name: "Onions",
    slug: "onions",
    categoryId: 1,
    subcategoryId: 101,
    price: 30,
    originalPrice: 45,
    unit: "kg",
    image: "https://www.jiomart.com/images/product/original/590004446/onion-sirka-1-kg-product-images-o590004446-p590110224-0-202409251835.jpg?im=Resize=(420,420)",
    images: [
      "https://www.jiomart.com/images/product/original/590004446/onion-sirka-1-kg-product-images-o590004446-p590110224-0-202409251835.jpg?im=Resize=(420,420)",
      "https://tiimg.tistatic.com/fp/1/007/837/25-kilogram-packaging-size-medium-size-with-86-percent-moisture-fresh-red-onion--513.jpg"
    ],
    description: "Fresh onions, essential for Indian cooking",
    brand: "Farm Fresh",
    inStock: true,
    rating: 4.3,
    reviews: 189,
    isOrganic: false,
    isBestseller: true,
    tags: ["vegetables", "essential", "cooking"]
  },
  {
    id: 1003,
    name: "Apples",
    slug: "apples",
    categoryId: 1,
    subcategoryId: 102,
    price: 120,
    originalPrice: 150,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=400&h=400&fit=crop"
    ],
    description: "Crisp and sweet red apples",
    brand: "Fresh Fruits Co.",
    inStock: true,
    rating: 4.7,
    reviews: 456,
    isOrganic: true,
    isBestseller: true,
    tags: ["fruits", "sweet", "healthy"]
  },
  {
    id: 1004,
    name: "Bananas",
    slug: "bananas",
    categoryId: 1,
    subcategoryId: 102,
    price: 40,
    originalPrice: 60,
    unit: "dozen",
    image: "https://images.unsplash.com/photo-1566393028639-d108a42c46a7?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1566393028639-d108a42c46a7?w=400&h=400&fit=crop"
    ],
    description: "Fresh ripe bananas, rich in potassium",
    brand: "Tropical Fruits",
    inStock: true,
    rating: 4.4,
    reviews: 321,
    isOrganic: false,
    isBestseller: true,
    tags: ["fruits", "tropical", "energy"]
  },
  // Dairy & Bakery
  {
    id: 2001,
    name: "Fresh Milk",
    slug: "fresh-milk",
    categoryId: 2,
    subcategoryId: 201,
    price: 56,
    originalPrice: 60,
    unit: "1L",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
    ],
    description: "Pasteurized fresh milk, 3.5% fat",
    brand: "Amul",
    inStock: true,
    rating: 4.6,
    reviews: 567,
    isOrganic: false,
    isBestseller: true,
    tags: ["dairy", "milk", "fresh"]
  },
  {
    id: 2002,
    name: "White Bread",
    slug: "white-bread",
    categoryId: 2,
    subcategoryId: 202,
    price: 35,
    originalPrice: 40,
    unit: "400g",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop"
    ],
    description: "Soft white bread, perfect for sandwiches",
    brand: "Britannia",
    inStock: true,
    rating: 4.2,
    reviews: 234,
    isOrganic: false,
    isBestseller: false,
    tags: ["bakery", "bread", "breakfast"]
  },
  {
    id: 2003,
    name: "Butter",
    slug: "butter",
    categoryId: 2,
    subcategoryId: 201,
    price: 120,
    originalPrice: 140,
    unit: "500g",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop"
    ],
    description: "Salted butter, perfect for cooking and baking",
    brand: "Amul",
    inStock: true,
    rating: 4.7,
    reviews: 445,
    isOrganic: false,
    isBestseller: true,
    tags: ["dairy", "butter", "cooking"]
  },
  // Staples
  {
    id: 3001,
    name: "Basmati Rice",
    slug: "basmati-rice",
    categoryId: 3,
    subcategoryId: 301,
    price: 150,
    originalPrice: 180,
    unit: "5kg",
    image: "https://bsmedia.business-standard.com/_media/bs/img/article/2022-03/21/full/1647851191-8337.jpg",
    images: [
      "https://bsmedia.business-standard.com/_media/bs/img/article/2022-03/21/full/1647851191-8337.jpg",
      "https://spicebasket.com/cdn/shop/files/basmati-rice-1kg-4868958.jpg?v=1759023549&width=1946"
    ],
    description: "Premium long grain basmati rice",
    brand: "India Gate",
    inStock: true,
    rating: 4.8,
    reviews: 789,
    isOrganic: false,
    isBestseller: true,
    tags: ["rice", "staple", "premium"]
  },
  {
    id: 3002,
    name: "Wheat Atta",
    slug: "wheat-atta",
    categoryId: 3,
    subcategoryId: 302,
    price: 200,
    originalPrice: 240,
    unit: "10kg",
    image: "https://sudhantira.com/cdn/shop/files/wheat-flour-chakki-atta-1000x1000.jpg?v=1752227009&width=1024",
    images: [
      "https://sudhantira.com/cdn/shop/files/wheat-flour-chakki-atta-1000x1000.jpg?v=1752227009&width=1024",
      "https://dhatuorganics.com/wp-content/uploads/2024/09/Stock-2-10.jpg"
    ],
    description: "Whole wheat flour for soft rotis",
    brand: "Aashirvaad",
    inStock: true,
    rating: 4.6,
    reviews: 612,
    isOrganic: false,
    isBestseller: true,
    tags: ["atta", "wheat", "flour"]
  },
  {
    id: 3003,
    name: "Toor Dal",
    slug: "toor-dal",
    categoryId: 3,
    subcategoryId: 303,
    price: 120,
    originalPrice: 150,
    unit: "1kg",
    image: "https://tiimg.tistatic.com/fp/1/007/105/fresh-toor-dal-for-cooking-135.jpg",
    images: [
      "https://tiimg.tistatic.com/fp/1/007/105/fresh-toor-dal-for-cooking-135.jpg",
      "https://cpimg.tistatic.com/10306490/b/4/Unpolished-Toor-Dal..jpg"
    ],
    description: "Premium quality toor dal",
    brand: "Tata Sampann",
    inStock: true,
    rating: 4.5,
    reviews: 423,
    isOrganic: false,
    isBestseller: true,
    tags: ["dal", "pulses", "protein"]
  },
  // Snacks & Beverages
  {
    id: 4001,
    name: "Potato Chips",
    slug: "potato-chips",
    categoryId: 4,
    subcategoryId: 401,
    price: 20,
    originalPrice: 30,
    unit: "50g",
    image: "https://www.allrecipes.com/thmb/WyCC-RL8cuAEKfYHsdnzqi64iTc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/73135-homestyle-potato-chips-ddmfs-0348-3x4-hero-c21021303c8849bbb40c1007bfa9af6e.jpg",
    images: [
      "https://www.allrecipes.com/thmb/WyCC-RL8cuAEKfYHsdnzqi64iTc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/73135-homestyle-potato-chips-ddmfs-0348-3x4-hero-c21021303c8849bbb40c1007bfa9af6e.jpg"
    ],
    description: "Crispy potato chips with salted flavor",
    brand: "Lays",
    inStock: true,
    rating: 4.3,
    reviews: 234,
    isOrganic: false,
    isBestseller: true,
    tags: ["snacks", "chips", "crispy"]
  },
  {
    id: 4002,
    name: "Soft Drink",
    slug: "soft-drink",
    categoryId: 4,
    subcategoryId: 403,
    price: 40,
    originalPrice: 50,
    unit: "750ml",
    image: "https://ganeshaeksanskriti.com/cdn/shop/files/IMG_2681.jpg?v=1705569574",
    images: [
      "https://ganeshaeksanskriti.com/cdn/shop/files/IMG_2681.jpg?v=1705569574"
    ],
    description: "Refreshing cola soft drink",
    brand: "Coca-Cola",
    inStock: true,
    rating: 4.4,
    reviews: 567,
    isOrganic: false,
    isBestseller: true,
    tags: ["beverages", "cold-drinks", "refreshing"]
  },
  // Personal Care
  {
    id: 5001,
    name: "Shampoo",
    slug: "shampoo",
    categoryId: 5,
    subcategoryId: 501,
    price: 180,
    originalPrice: 220,
    unit: "340ml",
    image: "https://innovist.com/cdn/shop/files/250.jpg?v=1770359700",
    images: [
      "https://innovist.com/cdn/shop/files/250.jpg?v=1770359700"
    ],
    description: "Anti-hair fall shampoo with protein",
    brand: "Dove",
    inStock: true,
    rating: 4.5,
    reviews: 345,
    isOrganic: false,
    isBestseller: true,
    tags: ["hair-care", "shampoo", "beauty"]
  },
  {
    id: 5002,
    name: "Toothpaste",
    slug: "toothpaste",
    categoryId: 5,
    subcategoryId: 503,
    price: 80,
    originalPrice: 100,
    unit: "150g",
    image: "https://domf5oio6qrcr.cloudfront.net/medialibrary/10048/GettyImages-983312054.jpg",
    images: [
      "https://domf5oio6qrcr.cloudfront.net/medialibrary/10048/GettyImages-983312054.jpg"
    ],
    description: "Fresh breath toothpaste with fluoride",
    brand: "Colgate",
    inStock: true,
    rating: 4.4,
    reviews: 456,
    isOrganic: false,
    isBestseller: true,
    tags: ["oral-care", "toothpaste", "freshness"]
  },
  // Home Care
  {
    id: 6001,
    name: "Laundry Detergent",
    slug: "laundry-detergent",
    categoryId: 6,
    subcategoryId: 601,
    price: 120,
    originalPrice: 150,
    unit: "1kg",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
    ],
    description: "Power clean laundry detergent powder",
    brand: "Surf Excel",
    inStock: true,
    rating: 4.6,
    reviews: 234,
    isOrganic: false,
    isBestseller: true,
    tags: ["detergent", "laundry", "cleaning"]
  },
  {
    id: 6002,
    name: "Dish Wash Liquid",
    slug: "dish-wash-liquid",
    categoryId: 6,
    subcategoryId: 602,
    price: 90,
    originalPrice: 110,
    unit: "500ml",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
    ],
    description: "Lemon fresh dish wash liquid",
    brand: "Vim",
    inStock: true,
    rating: 4.3,
    reviews: 189,
    isOrganic: false,
    isBestseller: false,
    tags: ["cleaning", "dish-wash", "kitchen"]
  },

  // Extended Fresh Catalog
  {
    id: 1005,
    name: "Coriander Leaves",
    slug: "coriander-leaves",
    categoryId: 1,
    subcategoryId: 103,
    price: 20,
    originalPrice: 28,
    unit: "100g",
    image: "https://www.pepperhub.in/wp-content/uploads/2024/02/Coriander-leaves-Malliyila-Seeds-DIY-Kit-Grow-bagPot-mix-Seeds.webp",
    images: [
      "https://www.pepperhub.in/wp-content/uploads/2024/02/Coriander-leaves-Malliyila-Seeds-DIY-Kit-Grow-bagPot-mix-Seeds.webp",
      "https://rukmini1.flixcart.com/image/1500/1500/xif0q/vegetable/1/l/d/-original-imahkcnhpdfnfq4f.jpeg?q=70"
    ],
    description: "Fresh coriander bunch for chutneys and garnishing",
    brand: "Farm Fresh",
    inStock: true,
    rating: 4.4,
    reviews: 163,
    isOrganic: true,
    isBestseller: false,
    tags: ["herbs", "fresh", "garnish"]
  },
  {
    id: 1006,
    name: "Baby Spinach",
    slug: "baby-spinach",
    categoryId: 1,
    subcategoryId: 104,
    price: 65,
    originalPrice: 80,
    unit: "250g",
    image: "https://cdn.britannica.com/30/82530-050-79911DD4/Spinach-leaves-vitamins-source-person.jpg",
    images: [
      "https://cdn.britannica.com/30/82530-050-79911DD4/Spinach-leaves-vitamins-source-person.jpg"
    ],
    description: "Organic baby spinach leaves washed and packed",
    brand: "Nature Basket",
    inStock: true,
    rating: 4.6,
    reviews: 98,
    isOrganic: true,
    isBestseller: true,
    tags: ["organic", "greens", "healthy"]
  },
  {
    id: 2004,
    name: "Greek Yogurt",
    slug: "greek-yogurt",
    categoryId: 2,
    subcategoryId: 201,
    price: 85,
    originalPrice: 99,
    unit: "400g",
    image: "https://assets.bonappetit.com/photos/63b5fe187015aa59a8e880ac/4:3/w_4032,h_3024,c_limit/010323-its-greek-yogurt-taste-test-01.jpg",
    images: [
      "https://assets.bonappetit.com/photos/63b5fe187015aa59a8e880ac/4:3/w_4032,h_3024,c_limit/010323-its-greek-yogurt-taste-test-01.jpg",
      "https://source.unsplash.com/600x600/?curd,yogurt"
    ],
    description: "High-protein creamy Greek yogurt",
    brand: "Epigamia",
    inStock: true,
    rating: 4.7,
    reviews: 278,
    isOrganic: false,
    isBestseller: true,
    tags: ["dairy", "protein", "healthy"]
  },
  {
    id: 2005,
    name: "Multigrain Bread",
    slug: "multigrain-bread",
    categoryId: 2,
    subcategoryId: 202,
    price: 55,
    originalPrice: 65,
    unit: "400g",
    image: "https://static.toiimg.com/thumb/76626392.cms?width=1200&height=900",
    images: [
      "https://static.toiimg.com/thumb/76626392.cms?width=1200&height=900"
    ],
    description: "Soft and healthy multigrain sliced bread",
    brand: "Harvest Gold",
    inStock: true,
    rating: 4.3,
    reviews: 241,
    isOrganic: false,
    isBestseller: false,
    tags: ["bakery", "bread", "healthy"]
  },
  {
    id: 3004,
    name: "Cold Pressed Mustard Oil",
    slug: "cold-pressed-mustard-oil",
    categoryId: 3,
    subcategoryId: 304,
    price: 210,
    originalPrice: 260,
    unit: "1L",
    image: "https://m.media-amazon.com/images/I/614NSB52pKL._AC_UF350,350_QL80_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/614NSB52pKL._AC_UF350,350_QL80_.jpg"
    ],
    description: "Kachi ghani cold pressed mustard oil",
    brand: "Fortune",
    inStock: true,
    rating: 4.5,
    reviews: 332,
    isOrganic: false,
    isBestseller: true,
    tags: ["oil", "staple", "cooking"]
  },
  {
    id: 4003,
    name: "Oats Cookies",
    slug: "oats-cookies",
    categoryId: 4,
    subcategoryId: 402,
    price: 45,
    originalPrice: 55,
    unit: "200g",
    image: "https://www.seriouseats.com/thmb/69Ewk0PbM5TOujiRV1CCm6wLXZM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20241007-SEA-OatmealRaisinCookies-FredHardy-Hero-94-70645ebdd8c540488081305b4cfc6e19.jpg",
    images: [
      "https://www.seriouseats.com/thmb/69Ewk0PbM5TOujiRV1CCm6wLXZM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20241007-SEA-OatmealRaisinCookies-FredHardy-Hero-94-70645ebdd8c540488081305b4cfc6e19.jpg"
    ],
    description: "Crunchy oats cookies with low sugar",
    brand: "Sunfeast",
    inStock: true,
    rating: 4.2,
    reviews: 184,
    isOrganic: false,
    isBestseller: false,
    tags: ["cookies", "snacks", "tea-time"]
  },
  {
    id: 4004,
    name: "Premium Filter Coffee",
    slug: "premium-filter-coffee",
    categoryId: 4,
    subcategoryId: 404,
    price: 180,
    originalPrice: 220,
    unit: "250g",
    image: "https://m.media-amazon.com/images/I/61UKxd945hL._AC_UF894,1000_QL80_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/61UKxd945hL._AC_UF894,1000_QL80_.jpg",
      "https://source.unsplash.com/600x600/?coffee-powder"
    ],
    description: "Rich aroma South Indian filter coffee blend",
    brand: "Blue Tokai",
    inStock: true,
    rating: 4.8,
    reviews: 207,
    isOrganic: false,
    isBestseller: true,
    tags: ["coffee", "beverage", "premium"]
  },
  {
    id: 5003,
    name: "Vitamin C Face Wash",
    slug: "vitamin-c-face-wash",
    categoryId: 5,
    subcategoryId: 502,
    price: 249,
    originalPrice: 299,
    unit: "100ml",
    image: "https://www.dotandkey.com/cdn/shop/files/Artboard1-175ml_a9d72220-eec0-444b-b1b9-b71cee19dec6.jpg?v=1754919216",
    images: [
      "https://www.dotandkey.com/cdn/shop/files/Artboard1-175ml_a9d72220-eec0-444b-b1b9-b71cee19dec6.jpg?v=1754919216"
    ],
    description: "Brightening face wash with vitamin C",
    brand: "Mamaearth",
    inStock: true,
    rating: 4.4,
    reviews: 365,
    isOrganic: false,
    isBestseller: true,
    tags: ["skin-care", "face-wash", "beauty"]
  },
  {
    id: 5004,
    name: "Moisturizing Body Wash",
    slug: "moisturizing-body-wash",
    categoryId: 5,
    subcategoryId: 504,
    price: 199,
    originalPrice: 240,
    unit: "250ml",
    image: "https://www.health.com/thmb/pqNxoFEEtkHymn3sS7ODNUNzAeo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/hlt-necessaire-the-body-wash-multi-oil-niusha-ocean-14-12fbd0f96d4643ff8587c2a35be3daa4.jpeg",
    images: [
      "https://www.health.com/thmb/pqNxoFEEtkHymn3sS7ODNUNzAeo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/hlt-necessaire-the-body-wash-multi-oil-niusha-ocean-14-12fbd0f96d4643ff8587c2a35be3daa4.jpeg"
    ],
    description: "Gentle body wash with deep moisture",
    brand: "Nivea",
    inStock: true,
    rating: 4.3,
    reviews: 271,
    isOrganic: false,
    isBestseller: false,
    tags: ["bath", "body-care", "daily-use"]
  },
  {
    id: 6003,
    name: "Surface Disinfectant Spray",
    slug: "surface-disinfectant-spray",
    categoryId: 6,
    subcategoryId: 602,
    price: 160,
    originalPrice: 199,
    unit: "500ml",
    image: "https://images-static.nykaa.com/media/catalog/product/3/5/35ec0bf8905110002482_2.jpg?tr=w-500",
    images: [
      "https://images-static.nykaa.com/media/catalog/product/3/5/35ec0bf8905110002482_2.jpg?tr=w-500"
    ],
    description: "Kills 99.9% germs on home surfaces",
    brand: "Lizol",
    inStock: true,
    rating: 4.5,
    reviews: 310,
    isOrganic: false,
    isBestseller: true,
    tags: ["home-care", "cleaning", "hygiene"]
  },
  {
    id: 6004,
    name: "Kitchen Garbage Bags",
    slug: "kitchen-garbage-bags",
    categoryId: 6,
    subcategoryId: 604,
    price: 99,
    originalPrice: 120,
    unit: "30 bags",
    image: "https://www.hefty.com/sites/default/files/styles/medium/public/2025-04/Web_Ready_JPG-Hefty_UltraStrong_TK_13G_WhiteBags_0068.jpg?itok=REnZDj1z",
    images: [
      "https://www.hefty.com/sites/default/files/styles/medium/public/2025-04/Web_Ready_JPG-Hefty_UltraStrong_TK_13G_WhiteBags_0068.jpg?itok=REnZDj1z"
    ],
    description: "Leakproof drawstring garbage bags",
    brand: "Origami",
    inStock: true,
    rating: 4.2,
    reviews: 144,
    isOrganic: false,
    isBestseller: false,
    tags: ["kitchen", "home-care", "daily-use"]
  }
];

export const getProductBySlug = (slug) => {
  return products.find(product => product.slug === slug);
};

export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.categoryId === categoryId);
};

export const getProductsBySubcategory = (subcategoryId) => {
  return products.filter(product => product.subcategoryId === subcategoryId);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isBestseller).slice(0, 8);
};

export const getOrganicProducts = () => {
  return products.filter(product => product.isOrganic);
};