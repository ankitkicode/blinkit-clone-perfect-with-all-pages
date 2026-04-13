export const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91-9876543210",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&face=center",
    isVerified: true,
    isPlusMember: true,
    joinDate: "2023-01-15",
    walletBalance: 150,
    credits: 50,
    defaultAddress: 1,
    preferences: {
      notifications: true,
      emailOffers: true,
      smsUpdates: false,
      language: "en"
    }
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.patel@email.com",
    phone: "+91-9876543211",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&face=center",
    isVerified: true,
    isPlusMember: false,
    joinDate: "2023-03-20",
    walletBalance: 75,
    credits: 25,
    defaultAddress: 3,
    preferences: {
      notifications: true,
      emailOffers: false,
      smsUpdates: true,
      language: "en"
    }
  }
];

export const addresses = [
  {
    id: 1,
    userId: 1,
    type: "home",
    name: "Rahul Sharma",
    phone: "+91-9876543210",
    addressLine1: "123, Sector 15",
    addressLine2: "Near Main Market",
    landmark: "Opposite Metro Station",
    area: "Sector 15",
    city: "Gurgaon",
    state: "Haryana",
    pincode: "122001",
    coordinates: {
      lat: 28.4595,
      lng: 77.0266
    },
    isDefault: true
  },
  {
    id: 2,
    userId: 1,
    type: "work",
    name: "Rahul Sharma",
    phone: "+91-9876543210",
    addressLine1: "456, Cyber City",
    addressLine2: "Tower A, 5th Floor",
    landmark: "Near Ambience Mall",
    area: "Cyber City",
    city: "Gurgaon",
    state: "Haryana",
    pincode: "122002",
    coordinates: {
      lat: 28.4932,
      lng: 77.0885
    },
    isDefault: false
  },
  {
    id: 3,
    userId: 2,
    type: "home",
    name: "Priya Patel",
    phone: "+91-9876543211",
    addressLine1: "789, Defence Colony",
    addressLine2: "Block C, Apartment 42",
    landmark: "Near Central Market",
    area: "Defence Colony",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110024",
    coordinates: {
      lat: 28.5747,
      lng: 77.2421
    },
    isDefault: true
  }
];

export const orders = [
  {
    id: "ORD001",
    userId: 1,
    orderDate: "2024-01-15T10:30:00Z",
    deliveryDate: "2024-01-15T10:40:00Z",
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "upi",
    subtotal: 456,
    deliveryFee: 0,
    platformFee: 2,
    discount: 50,
    total: 408,
    items: [
      {
        productId: 1001,
        name: "Fresh Tomatoes",
        quantity: 2,
        unit: "kg",
        price: 40,
        totalPrice: 80,
        image: "https://images.unsplash.com/photo-1546470427-e92b2c9c09d6?w=100&h=100&fit=crop"
      },
      {
        productId: 1002,
        name: "Onions",
        quantity: 1,
        unit: "kg",
        price: 30,
        totalPrice: 30,
        image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=100&h=100&fit=crop"
      },
      {
        productId: 2001,
        name: "Fresh Milk",
        quantity: 2,
        unit: "1L",
        price: 56,
        totalPrice: 112,
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=100&h=100&fit=crop"
      },
      {
        productId: 3001,
        name: "Basmati Rice",
        quantity: 1,
        unit: "5kg",
        price: 150,
        totalPrice: 150,
        image: "https://images.unsplash.com/photo-1536304993881-ff1e9d3d65d1?w=100&h=100&fit=crop"
      },
      {
        productId: 5001,
        name: "Shampoo",
        quantity: 1,
        unit: "340ml",
        price: 180,
        totalPrice: 180,
        image: "https://images.unsplash.com/photo-1556228720-195a0d829506?w=100&h=100&fit=crop"
      }
    ],
    deliveryAddress: addresses[0],
    coupon: {
      code: "BIG50",
      discount: 50
    },
    tracking: [
      {
        status: "order_placed",
        timestamp: "2024-01-15T10:30:00Z",
        title: "Order Placed",
        description: "Your order has been placed successfully"
      },
      {
        status: "order_confirmed",
        timestamp: "2024-01-15T10:32:00Z",
        title: "Order Confirmed",
        description: "Your order has been confirmed"
      },
      {
        status: "out_for_delivery",
        timestamp: "2024-01-15T10:35:00Z",
        title: "Out for Delivery",
        description: "Your order is on the way"
      },
      {
        status: "delivered",
        timestamp: "2024-01-15T10:40:00Z",
        title: "Delivered",
        description: "Your order has been delivered"
      }
    ],
    rating: 5,
    review: "Excellent service! Delivered within 10 minutes."
  },
  {
    id: "ORD002",
    userId: 1,
    orderDate: "2024-01-14T19:15:00Z",
    deliveryDate: "2024-01-14T19:25:00Z",
    status: "delivered",
    paymentStatus: "paid",
    paymentMethod: "card",
    subtotal: 234,
    deliveryFee: 20,
    platformFee: 2,
    discount: 0,
    total: 256,
    items: [
      {
        productId: 1003,
        name: "Apples",
        quantity: 1,
        unit: "kg",
        price: 120,
        totalPrice: 120,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=100&h=100&fit=crop"
      },
      {
        productId: 1004,
        name: "Bananas",
        quantity: 2,
        unit: "dozen",
        price: 40,
        totalPrice: 80,
        image: "https://images.unsplash.com/photo-1566393028639-d108a42c46a7?w=100&h=100&fit=crop"
      },
      {
        productId: 4001,
        name: "Potato Chips",
        quantity: 3,
        unit: "50g",
        price: 20,
        totalPrice: 60,
        image: "https://images.unsplash.com/photo-1563089145-5995878934e2?w=100&h=100&fit=crop"
      }
    ],
    deliveryAddress: addresses[0],
    coupon: null,
    tracking: [
      {
        status: "order_placed",
        timestamp: "2024-01-14T19:15:00Z",
        title: "Order Placed",
        description: "Your order has been placed successfully"
      },
      {
        status: "order_confirmed",
        timestamp: "2024-01-14T19:17:00Z",
        title: "Order Confirmed",
        description: "Your order has been confirmed"
      },
      {
        status: "out_for_delivery",
        timestamp: "2024-01-14T19:20:00Z",
        title: "Out for Delivery",
        description: "Your order is on the way"
      },
      {
        status: "delivered",
        timestamp: "2024-01-14T19:25:00Z",
        title: "Delivered",
        description: "Your order has been delivered"
      }
    ],
    rating: 4,
    review: "Good service, fresh products."
  },
  {
    id: "ORD003",
    userId: 2,
    orderDate: "2024-01-16T14:20:00Z",
    deliveryDate: "2024-01-16T14:35:00Z",
    status: "out_for_delivery",
    paymentStatus: "paid",
    paymentMethod: "cod",
    subtotal: 189,
    deliveryFee: 20,
    platformFee: 2,
    discount: 20,
    total: 191,
    items: [
      {
        productId: 2002,
        name: "White Bread",
        quantity: 2,
        unit: "400g",
        price: 35,
        totalPrice: 70,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop"
      },
      {
        productId: 2003,
        name: "Butter",
        quantity: 1,
        unit: "500g",
        price: 120,
        totalPrice: 120,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100&h=100&fit=crop"
      }
    ],
    deliveryAddress: addresses[2],
    coupon: {
      code: "FIRST100",
      discount: 20
    },
    tracking: [
      {
        status: "order_placed",
        timestamp: "2024-01-16T14:20:00Z",
        title: "Order Placed",
        description: "Your order has been placed successfully"
      },
      {
        status: "order_confirmed",
        timestamp: "2024-01-16T14:22:00Z",
        title: "Order Confirmed",
        description: "Your order has been confirmed"
      },
      {
        status: "out_for_delivery",
        timestamp: "2024-01-16T14:30:00Z",
        title: "Out for Delivery",
        description: "Your order is on the way"
      }
    ],
    rating: null,
    review: null
  }
];

export const notifications = [
  {
    id: 1,
    userId: 1,
    type: "order",
    title: "Order Delivered",
    message: "Your order #ORD001 has been delivered successfully",
    timestamp: "2024-01-15T10:40:00Z",
    isRead: true,
    data: {
      orderId: "ORD001"
    }
  },
  {
    id: 2,
    userId: 1,
    type: "promo",
    title: "Special Offer",
    message: "Get 50% off on your next order. Use code BIG50",
    timestamp: "2024-01-15T09:00:00Z",
    isRead: false,
    data: {
      code: "BIG50"
    }
  },
  {
    id: 3,
    userId: 1,
    type: "system",
    title: "Payment Successful",
    message: "Your payment for order #ORD002 has been processed",
    timestamp: "2024-01-14T19:16:00Z",
    isRead: true,
    data: {
      orderId: "ORD002"
    }
  },
  {
    id: 4,
    userId: 2,
    type: "order",
    title: "Order Out for Delivery",
    message: "Your order #ORD003 is on the way",
    timestamp: "2024-01-16T14:30:00Z",
    isRead: false,
    data: {
      orderId: "ORD003"
    }
  }
];

export const reviews = [
  {
    id: 1,
    userId: 1,
    productId: 1001,
    orderId: "ORD001",
    rating: 5,
    title: "Excellent Quality",
    comment: "Very fresh and good quality tomatoes. Will order again.",
    images: [],
    helpful: 12,
    timestamp: "2024-01-15T11:00:00Z",
    verified: true
  },
  {
    id: 2,
    userId: 1,
    productId: 2001,
    orderId: "ORD001",
    rating: 4,
    title: "Good Milk",
    comment: "Fresh milk with good taste. Packaging could be better.",
    images: [],
    helpful: 8,
    timestamp: "2024-01-15T11:05:00Z",
    verified: true
  },
  {
    id: 3,
    userId: 2,
    productId: 1003,
    orderId: "ORD002",
    rating: 5,
    title: "Sweet and Crispy",
    comment: "Best apples I've had in a while. Very fresh and sweet.",
    images: [],
    helpful: 15,
    timestamp: "2024-01-14T20:00:00Z",
    verified: true
  }
];

export const getOrdersByUser = (userId) => {
  return orders.filter(order => order.userId === userId);
};

export const getAddressesByUser = (userId) => {
  return addresses.filter(address => address.userId === userId);
};

export const getNotificationsByUser = (userId) => {
  return notifications.filter(notification => notification.userId === userId);
};

export const getReviewsByProduct = (productId) => {
  return reviews.filter(review => review.productId === productId);
};