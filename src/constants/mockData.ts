import { Category, Product, Address, Order } from '../types';

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Avakaya & Pickles', slug: 'pickles', icon: '🍯', sortOrder: 1, isActive: true },
  { id: 'cat2', name: 'Traditional Podis', slug: 'podis', icon: '🌶️', sortOrder: 2, isActive: true },
  { id: 'cat3', name: 'Telugu Sweets', slug: 'sweets', icon: '🍭', sortOrder: 3, isActive: true },
  { id: 'cat4', name: 'Ready To Eat', slug: 'ready-to-eat', icon: '🍛', sortOrder: 4, isActive: true },
  { id: 'cat5', name: 'Festival Specials', slug: 'specials', icon: '✨', sortOrder: 5, isActive: true }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod1',
    name: 'Andhra Avakaya (ఆవకాయ పచ్చడి)',
    categoryId: 'cat1',
    description: 'Authentic Andhra Mango Pickle made with sour raw mangoes, freshly grounded mustard powder, pure cold-pressed sesame oil, and traditional spices. Prepared under pure hygienic conditions just like grandmother’s kitchen.',
    images: ['https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Raw Mango Pieces, Mustard Powder, Fenugreek Powder, Red Chili Powder, Salt, Garlic, Cold-pressed Sesame Oil.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v1_1', productId: 'prod1', weight: '250g', price: 150, mrp: 180, stock: 45, isDefault: true },
      { id: 'v1_2', productId: 'prod1', weight: '500g', price: 290, mrp: 350, stock: 30, isDefault: false },
      { id: 'v1_3', productId: 'prod1', weight: '1kg', price: 560, mrp: 650, stock: 15, isDefault: false }
    ],
    reviews: [
      { id: 'r1', userId: 'user2', userName: 'Srinivas R.', productId: 'prod1', orderId: 'ord_mock1', rating: 5, comment: 'Simply superb! Tastes exactly like home.', createdAt: new Date().toISOString() },
      { id: 'r2', userId: 'user3', userName: 'Radha M.', productId: 'prod1', orderId: 'ord_mock2', rating: 4, comment: 'Perfect spice level and oil quality. highly recommended!', createdAt: new Date().toISOString() }
    ]
  },
  {
    id: 'prod2',
    name: 'Gongura Pachadi (గోంగూర పచ్చడి)',
    categoryId: 'cat1',
    description: 'Traditional spicy Sorrel Leaves pickle. Tangy, spicy, and perfectly paired with piping hot steamed rice and ghee. Prepared with fresh handpicked gongura leaves.',
    images: ['https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Sorrel Leaves (Gongura), Tamarind, Red Chili, Coriander seeds, Fenugreek, Cumin, Mustard, Sesame Oil, Garlic.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v2_1', productId: 'prod2', weight: '250g', price: 130, mrp: 150, stock: 50, isDefault: true },
      { id: 'v2_2', productId: 'prod2', weight: '500g', price: 250, mrp: 280, stock: 25, isDefault: false }
    ],
    reviews: [
      { id: 'r3', userId: 'user4', userName: 'Kalyan K.', productId: 'prod2', orderId: 'ord_mock3', rating: 5, comment: 'Spicy and tangy! Absolute delight with hot rice.', createdAt: new Date().toISOString() }
    ]
  },
  {
    id: 'prod3',
    name: 'Kandi Podi (కంది పొడి)',
    categoryId: 'cat2',
    description: 'A traditional Telugu protein-rich roasted lentil powder. Mix with hot ghee and rice for the ultimate comforting meal. Hand-roasted in small batches to preserve flavors.',
    images: ['https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Toor Dal, Chana Dal, Moong Dal, Cumin Seeds, Dry Red Chilies, Asafoetida (Hing), Salt.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v3_1', productId: 'prod3', weight: '250g', price: 120, mrp: 140, stock: 40, isDefault: true },
      { id: 'v3_2', productId: 'prod3', weight: '500g', price: 220, mrp: 260, stock: 20, isDefault: false }
    ],
    reviews: []
  },
  {
    id: 'prod4',
    name: 'Nalla Karam Podi (నల్ల కారం)',
    categoryId: 'cat2',
    description: 'Traditional black coriander and curry leaf spice powder. Known for digestive properties and an absolute staple with Idli and Dosa in every Telugu household.',
    images: ['https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Urad Dal, Coriander Seeds, Curry Leaves, Garlic Cloves, Tamarind, Dry Red Chili, Cumin, Oil, Salt.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v4_1', productId: 'prod4', weight: '250g', price: 110, mrp: 130, stock: 60, isDefault: true }
    ],
    reviews: [
      { id: 'r4', userId: 'user5', userName: 'Anjali V.', productId: 'prod4', orderId: 'ord_mock4', rating: 5, comment: 'Aromatic and fresh! Makes my breakfast taste amazing.', createdAt: new Date().toISOString() }
    ]
  },
  {
    id: 'prod5',
    name: 'Nethi Ariselu (నేతి అరిసెలు)',
    categoryId: 'cat3',
    description: 'Traditional festive sweet made with premium quality rice flour, pure organic jaggery, cardamoms, and fried to perfection in pure cow ghee. Soft, chewy, and nostalgic.',
    images: ['https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Raw Rice, Jaggery, Cardamom Powder, Pure Cow Ghee, Sesame Seeds.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v5_1', productId: 'prod5', weight: '250g', price: 180, mrp: 210, stock: 30, isDefault: true },
      { id: 'v5_2', productId: 'prod5', weight: '500g', price: 340, mrp: 400, stock: 20, isDefault: false }
    ],
    reviews: []
  },
  {
    id: 'prod6',
    name: 'Kobbari Lauz / Sweet (కొబ్బరి లౌజ్)',
    categoryId: 'cat3',
    description: 'Authentic grated coconut sweet fudge cooked with cardamom and jaggery syrup. A sweet delight that melts in your mouth and brings back childhood memories.',
    images: ['https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Fresh Grated Coconut, Jaggery, Ghee, Cardamom Powder.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v6_1', productId: 'prod6', weight: '250g', price: 140, mrp: 160, stock: 15, isDefault: true }
    ],
    reviews: []
  },
  {
    id: 'prod7',
    name: 'Sambar Rice Combo (సాంబార్ అన్నం)',
    categoryId: 'cat4',
    description: 'Freshly prepared hot steamed rice slow-cooked with our signature spice-rich house sambar, tempered in pure ghee and mustard seeds. Served with raw mango pieces and fried papad.',
    images: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Sona Masuri Rice, Toor Dal, Mixed Vegetables (Drumstick, Carrot, Pumpkin), House Sambar Powder, Pure Cow Ghee, Spices.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v7_1', productId: 'prod7', weight: 'Regular Bowl', price: 120, mrp: 150, stock: 20, isDefault: true },
      { id: 'v7_2', productId: 'prod7', weight: 'Jumbo Pack', price: 210, mrp: 250, stock: 10, isDefault: false }
    ],
    reviews: [
      { id: 'r7', userId: 'user4', userName: 'Naresh B.', productId: 'prod7', orderId: 'ord_mock7', rating: 5, comment: 'Amazing taste! Feels like home-made comfort food.', createdAt: new Date().toISOString() }
    ]
  },
  {
    id: 'prod8',
    name: 'Mudhapappu Avakaya Rice (ముద్దపప్పు ఆవకాయ అన్నం)',
    categoryId: 'cat4',
    description: 'The ultimate Telugu culinary emotion. Steamed Sona Masuri rice served with thick, creamy yellow lentil mudhapappu, spicy home-made Avakaya Mango pickle, and pure hand-churned cow ghee.',
    images: ['https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80'],
    ingredients: 'Steamed Rice, Yellow Moong/Toor Dal (Mudhapappu), Homemade Avakaya Pickle, Pure Cow Ghee, Salt.',
    isAvailable: true,
    createdAt: new Date().toISOString(),
    variants: [
      { id: 'v8_1', productId: 'prod8', weight: 'Single Serving', price: 140, mrp: 170, stock: 15, isDefault: true },
      { id: 'v8_2', productId: 'prod8', weight: 'Family Feast', price: 320, mrp: 380, stock: 8, isDefault: false }
    ],
    reviews: [
      { id: 'r8', userId: 'user3', userName: 'Priya K.', productId: 'prod8', orderId: 'ord_mock8', rating: 5, comment: 'Pure bliss! The combination of mudhapappu, pickle and ghee is perfect.', createdAt: new Date().toISOString() }
    ]
  }
];

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr1',
    userId: 'user1',
    label: 'Home',
    line1: 'Flat 402, Sai Residency',
    line2: 'Kavuri Hills, Madhapur',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    isDefault: true
  },
  {
    id: 'addr2',
    userId: 'user1',
    label: 'Work',
    line1: 'Building 12, Mindspace IT Park',
    line2: 'Hitech City',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    isDefault: false
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ABR-83921',
    userId: 'user1',
    status: 'DELIVERED',
    totalAmount: 420.00,
    paymentMethod: 'UPI',
    paymentStatus: 'PAID',
    addressId: 'addr1',
    addressDetails: MOCK_ADDRESSES[0],
    notes: 'Please leave at security gate',
    items: [
      { id: 'item1', orderId: 'ABR-83921', variantId: 'v1_1', productName: 'Andhra Avakaya (ఆవకాయ పచ్చడి)', weight: '250g', quantity: 1, unitPrice: 150, subtotal: 150 },
      { id: 'item2', orderId: 'ABR-83921', variantId: 'v2_1', productName: 'Gongura Pachadi (గోంగూర పచ్చడి)', weight: '250g', quantity: 1, unitPrice: 130, subtotal: 130 },
      { id: 'item3', orderId: 'ABR-83921', variantId: 'v6_1', productName: 'Kobbari Lauz / Sweet (కొబ్బరి లౌజ్)', weight: '250g', quantity: 1, unitPrice: 140, subtotal: 140 }
    ],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    eta: 'Delivered'
  },
  {
    id: 'ABR-94821',
    userId: 'user1',
    status: 'PREPARING',
    totalAmount: 300.00,
    paymentMethod: 'COD',
    paymentStatus: 'PENDING',
    addressId: 'addr1',
    addressDetails: MOCK_ADDRESSES[0],
    notes: 'Call before arriving',
    items: [
      { id: 'item4', orderId: 'ABR-94821', variantId: 'v5_1', productName: 'Nethi Ariselu (నేతి అరిసెలు)', weight: '250g', quantity: 1, unitPrice: 180, subtotal: 180 },
      { id: 'item5', orderId: 'ABR-94821', variantId: 'v3_1', productName: 'Kandi Podi (కంది పొడి)', weight: '250g', quantity: 1, unitPrice: 120, subtotal: 120 }
    ],
    createdAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    eta: 'Today, 6:00 PM'
  }
];
