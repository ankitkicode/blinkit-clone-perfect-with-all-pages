export const offers = [
  {
    id: 1,
    title: "Mega Grocery Fest",
    subtitle: "Up to 40% off on daily essentials",
    description: "Limited-time discounts on bestsellers across fresh, dairy and staples",
    code: "BIG50",
    discount: 40,
    discountType: "percentage",
    minOrder: 299,
    maxDiscount: 180,
    applicableCategories: [1, 2, 3],
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    image: "https://source.unsplash.com/1200x500/?grocery-shopping,supermarket",
    isActive: true,
    priority: 1,
    terms: "Valid on minimum order of ₹299. Maximum discount ₹180."
  },
  {
    id: 2,
    title: "Welcome Offer",
    subtitle: "Flat ₹120 off on first order",
    description: "Special starter discount for new BasketNow customers",
    code: "FIRST100",
    discount: 120,
    discountType: "fixed",
    minOrder: 249,
    maxDiscount: 120,
    applicableCategories: [],
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    image: "https://source.unsplash.com/1200x500/?grocery-delivery,shopping-bag",
    isActive: true,
    priority: 2,
    terms: "Valid only for first-time users. Minimum order ₹249."
  },
  {
    id: 3,
    title: "Weekend Treat",
    subtitle: "Extra 20% off on snacks & personal care",
    description: "Stock up your favorites every Saturday and Sunday",
    code: "WEEKEND20",
    discount: 20,
    discountType: "percentage",
    minOrder: 399,
    maxDiscount: 120,
    applicableCategories: [4, 5],
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    image: "https://source.unsplash.com/1200x500/?snacks,weekend",
    isActive: true,
    priority: 3,
    terms: "Valid only on weekends. Minimum order ₹399. Maximum discount ₹120."
  },
  {
    id: 4,
    title: "Delivery Saver",
    subtitle: "Free delivery above ₹199",
    description: "Skip delivery fees and save more on every order",
    code: "FREEDelivery",
    discount: 0,
    discountType: "free_delivery",
    minOrder: 199,
    maxDiscount: 40,
    applicableCategories: [],
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    image: "https://source.unsplash.com/1200x500/?delivery-bike,grocery",
    isActive: true,
    priority: 4,
    terms: "Free delivery on minimum order of ₹199."
  }
];

export const banners = [
  {
    id: 1,
    title: "10 Minute Delivery",
    subtitle: "Get groceries delivered in 10 minutes",
    description: "Super fast delivery to your doorstep",
    image: "https://www.lokaly.in/wp-content/uploads/2024/11/main-image-scaled.jpg",
    link: "/products",
    isActive: true,
    priority: 1,
    backgroundColor: "#FF6B6B"
  },
  {
    id: 2,
    title: "Fresh Vegetables",
    subtitle: "Farm fresh produce daily",
    description: "Direct from farms to your home",
    image: "https://cdn.britannica.com/17/196817-159-9E487F15/vegetables.jpg",
    link: "/category/fruits-vegetables",
    isActive: true,
    priority: 2,
    backgroundColor: "#4ECDC4"
  },
  {
    id: 3,
    title: "Dairy Products",
    subtitle: "Fresh milk and dairy items",
    description: "Daily fresh dairy products",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&h=400&fit=crop",
    link: "/category/dairy-bakery",
    isActive: true,
    priority: 3,
    backgroundColor: "#45B7D1"
  },
  {
    id: 4,
    title: "BasketNow Plus",
    subtitle: "Get exclusive benefits",
    description: "Join now for free delivery and special offers",
    image: "https://source.unsplash.com/1400x500/?premium,grocery-membership",
    link: "/plus",
    isActive: true,
    priority: 4,
    backgroundColor: "#96CEB4"
  }
];

export const getActiveOffers = () => {
  return offers.filter(offer => offer.isActive);
};

export const getActiveBanners = () => {
  return banners.filter(banner => banner.isActive);
};