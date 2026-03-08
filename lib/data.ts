export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  fabric: string;
  sizes: string[];
  features: string[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Blush Cotton Dream",
    price: 599,
    originalPrice: 799,
    image: "/images/product-1.jpg",
    category: "Cotton Night Dresses",
    description: "Experience ultimate comfort with our signature blush pink cotton night dress. Designed for a perfect night's sleep with breathable fabric and elegant styling.",
    fabric: "100% Premium Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: ["Breathable fabric", "Soft finish", "Easy wash", "Color fast"]
  },
  {
    id: "2",
    name: "Floral Garden Nightie",
    price: 699,
    originalPrice: 899,
    image: "/images/product-2.jpg",
    category: "Printed Night Dresses",
    description: "Beautiful floral printed night dress in cream and pink. Perfect blend of style and comfort for those who love feminine patterns.",
    fabric: "Cotton Blend",
    sizes: ["S", "M", "L", "XL"],
    features: ["Floral print", "Lightweight", "Comfortable fit", "Machine washable"]
  },
  {
    id: "3",
    name: "Champagne Satin Elegance",
    price: 999,
    originalPrice: 1299,
    image: "/images/product-3.jpg",
    category: "Premium Nightwear",
    description: "Luxurious satin nightgown in champagne beige with delicate lace trim. Feel elegant every night with this premium sleepwear piece.",
    fabric: "Satin with Lace Trim",
    sizes: ["S", "M", "L", "XL"],
    features: ["Premium satin", "Lace details", "Elegant design", "Gift ready"]
  },
  {
    id: "4",
    name: "Pure White Comfort",
    price: 549,
    originalPrice: 699,
    image: "/images/product-4.jpg",
    category: "Cotton Night Dresses",
    description: "Classic white cotton nightdress with subtle embroidery. Timeless elegance meets everyday comfort in this beautiful piece.",
    fabric: "100% Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: ["Embroidered details", "Breathable", "Soft touch", "Durable"]
  },
  {
    id: "5",
    name: "Butterfly Dreams",
    price: 649,
    originalPrice: 849,
    image: "/images/product-5.jpg",
    category: "Printed Night Dresses",
    description: "Delicate butterfly pattern on pastel pink fabric. This charming night dress brings joy and comfort to your bedtime routine.",
    fabric: "Soft Cotton",
    sizes: ["S", "M", "L", "XL"],
    features: ["Butterfly print", "Pastel colors", "Soft fabric", "Comfortable fit"]
  },
  {
    id: "6",
    name: "Rose Maxi Gown",
    price: 899,
    originalPrice: 1099,
    image: "/images/product-6.jpg",
    category: "Premium Nightwear",
    description: "Elegant maxi nightgown in dusty rose. Long flowing design provides maximum comfort while maintaining a sophisticated look.",
    fabric: "Premium Cotton Blend",
    sizes: ["S", "M", "L", "XL"],
    features: ["Maxi length", "Flowing design", "Premium fabric", "Elegant look"]
  },
  {
    id: "7",
    name: "Lavender Vintage",
    price: 599,
    originalPrice: 749,
    image: "/images/product-7.jpg",
    category: "Cotton Night Dresses",
    description: "Vintage-style cotton nightdress in soft lavender with ruffled hem. Combines classic charm with modern comfort.",
    fabric: "100% Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: ["Ruffled hem", "Vintage style", "Soft cotton", "Breathable"]
  },
  {
    id: "8",
    name: "Cream Lace Luxe Set",
    price: 1299,
    originalPrice: 1599,
    image: "/images/product-8.jpg",
    category: "Premium Nightwear",
    description: "Premium two-piece nightdress set in cream white with delicate lace details. The ultimate in luxury sleepwear.",
    fabric: "Premium Satin & Lace",
    sizes: ["S", "M", "L", "XL"],
    features: ["Two-piece set", "Lace details", "Premium quality", "Perfect gift"]
  }
];

export const collections: Collection[] = [
  {
    id: "cotton",
    name: "Cotton Night Dresses",
    description: "Breathable and comfortable cotton sleepwear for everyday comfort",
    image: "/images/collection-cotton.jpg",
    productCount: 12
  },
  {
    id: "printed",
    name: "Printed Night Dresses",
    description: "Beautiful patterns and prints for those who love stylish sleepwear",
    image: "/images/collection-printed.jpg",
    productCount: 8
  },
  {
    id: "premium",
    name: "Premium Nightwear",
    description: "Luxurious satin and silk blend nightgowns for special occasions",
    image: "/images/collection-premium.jpg",
    productCount: 6
  }
];

export const reviews: Review[] = [
  {
    id: "1",
    name: "Priya S.",
    rating: 5,
    comment: "The fabric quality is amazing! So soft and comfortable. I ordered for my whole family.",
    date: "February 2026"
  },
  {
    id: "2",
    name: "Meera K.",
    rating: 5,
    comment: "Best nightwear I've ever bought. The cotton is premium quality and prices are very reasonable.",
    date: "January 2026"
  },
  {
    id: "3",
    name: "Anjali R.",
    rating: 5,
    comment: "Ordered wholesale for my boutique. Customers love the quality! Will definitely order again.",
    date: "February 2026"
  },
  {
    id: "4",
    name: "Sunita M.",
    rating: 5,
    comment: "Perfect fit and beautiful designs. The satin nightgown feels so luxurious!",
    date: "January 2026"
  }
];

export const instagramImages = [
  "/images/instagram-1.jpg",
  "/images/instagram-2.jpg",
  "/images/instagram-3.jpg",
  "/images/instagram-4.jpg",
  "/images/instagram-5.jpg",
  "/images/instagram-6.jpg"
];
