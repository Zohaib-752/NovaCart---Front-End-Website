import t1 from "../assets/images/product/t-shirt.png";
import t2 from "../assets/images/product/t-shirt-2.png";
import t3 from "../assets/images/product/t-shirt-3.png";
import t4 from "../assets/images/product/t-shirt-4.png";
import t5 from "../assets/images/product/t-shirt-5.png";
import t6 from "../assets/images/product/t-shirt-6.png";
import t7 from "../assets/images/product/t-shirt-7.png";
import hoodie from "../assets/images/product/hoodie.png";

const products = [
  {
    id: "1",
    slug: "essential-black-crewneck-tee",
    title: "Essential Black Crewneck Tee",
    categorySlug: "t-shirts",
    subcategorySlug: "crewneck",
    price: 45.0,
    rating: 4.7,
    reviewCount: 86,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["17", "11", "16", "8"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t1, t2],
    details: {
      description:
        "A timeless black crewneck t-shirt made from premium cotton for everyday comfort. Its clean silhouette makes it an effortless wardrobe essential.",
      features: [
        "100% Premium Combed Cotton",
        "Soft Breathable Fabric",
        "Classic Crewneck Collar",
        "Regular Everyday Fit",
      ],
    },
  },

  {
    id: "2",
    slug: "classic-white-v-neck-tee",
    title: "Classic White V-Neck Tee",
    categorySlug: "t-shirts",
    subcategorySlug: "v-neck",
    price: 42.0,
    rating: 4.6,
    reviewCount: 64,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["8", "9", "10"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t2, t1],
    details: {
      description:
        "A lightweight white V-neck tee designed for clean everyday styling. Crafted from soft cotton with a comfortable regular fit.",
      features: [
        "100% Cotton",
        "Soft Lightweight Fabric",
        "Clean V-Neck Design",
        "Regular Breathable Fit",
      ],
    },
  },

  {
    id: "3",
    slug: "vintage-graphic-street-tee",
    title: "Vintage Graphic Street Tee",
    categorySlug: "t-shirts",
    subcategorySlug: "graphic-tees",
    price: 55.0,
    rating: 4.8,
    reviewCount: 91,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["11", "17", "10"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t3, t1],
    details: {
      description:
        "A relaxed graphic t-shirt featuring a vintage-inspired print and heavyweight cotton construction for an authentic streetwear look.",
      features: [
        "Heavyweight Cotton",
        "Vintage Screen Print",
        "Ribbed Crewneck",
        "Relaxed Streetwear Fit",
      ],
    },
  },

  {
    id: "4",
    slug: "heavyweight-pocket-tee",
    title: "Heavyweight Pocket Tee",
    categorySlug: "t-shirts",
    subcategorySlug: "heavyweight",
    price: 60.0,
    rating: 4.5,
    reviewCount: 47,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["22", "23", "16"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t4, t3],
    details: {
      description:
        "A durable heavyweight cotton tee featuring a classic chest pocket and structured silhouette for a premium everyday feel.",
      features: [
        "280 GSM Heavy Cotton",
        "Chest Pocket",
        "Durable Construction",
        "Boxy Modern Fit",
      ],
    },
  },

  {
    id: "5",
    slug: "premium-linen-overshirt",
    title: "Premium Linen Overshirt",
    categorySlug: "casual-shirts",
    subcategorySlug: "linen-shirts",
    price: 85.0,
    rating: 4.6,
    reviewCount: 39,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["13", "14", "15"],
    sizes: ["1", "2", "3", "4"],
    images: [t5, t4],
    details: {
      description:
        "A lightweight linen-blend overshirt designed for warm-weather layering. Breathable, versatile, and easy to style.",
      features: [
        "Linen-Cotton Blend",
        "Breathable Fabric",
        "Button Front Closure",
        "Relaxed Modern Fit",
      ],
    },
  },

  {
    id: "6",
    slug: "urban-tapered-joggers",
    title: "Urban Tapered Joggers",
    categorySlug: "pants",
    subcategorySlug: "joggers",
    price: 78.0,
    rating: 4.7,
    reviewCount: 73,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["16", "17", "14"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t6, t5],
    details: {
      description:
        "Modern tapered joggers combining everyday comfort with a clean urban silhouette. Built with flexible stretch fabric for easy movement.",
      features: [
        "4-Way Stretch Fabric",
        "Elastic Waistband",
        "Zippered Pockets",
        "Tapered Leg Design",
      ],
    },
  },

  {
    id: "7",
    slug: "classic-denim-trucker-jacket",
    title: "Classic Denim Trucker Jacket",
    categorySlug: "outerwear",
    subcategorySlug: "denim-jackets",
    price: 125.0,
    rating: 4.9,
    reviewCount: 58,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["18", "19"],
    sizes: ["1", "2", "3", "4"],
    images: [t7, t6],
    details: {
      description:
        "A timeless denim trucker jacket made from durable cotton denim. Designed as a versatile layering piece for every season.",
      features: [
        "Durable Cotton Denim",
        "Metal Button Closure",
        "Adjustable Waist Tabs",
        "Classic Trucker Fit",
      ],
    },
  },

  {
    id: "8",
    slug: "performance-tech-polo",
    title: "Performance Tech Polo",
    categorySlug: "polos",
    subcategorySlug: "performance-polos",
    price: 65.0,
    rating: 4.7,
    reviewCount: 52,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["20", "21", "8"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t2, t7],
    details: {
      description:
        "A performance polo engineered with breathable, moisture-wicking fabric for active days and comfortable everyday wear.",
      features: [
        "Moisture-Wicking Fabric",
        "Fast-Drying Material",
        "Lightweight Construction",
        "Athletic Slim Fit",
      ],
    },
  },

  {
    id: "9",
    slug: "merino-wool-crew-sweater",
    title: "Merino Wool Crew Sweater",
    categorySlug: "knitwear",
    subcategorySlug: "merino-wool",
    price: 120.0,
    rating: 4.8,
    reviewCount: 69,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["24", "25", "16"],
    sizes: ["1", "2", "3", "4"],
    images: [t1, t2],
    details: {
      description:
        "A refined merino wool sweater offering natural warmth and breathable comfort. Designed with a classic silhouette for versatile styling.",
      features: [
        "100% Extra Fine Merino Wool",
        "Natural Temperature Regulation",
        "Ribbed Cuffs and Hem",
        "Classic Crew Fit",
      ],
    },
  },

  {
    id: "10",
    slug: "relaxed-cargo-shorts",
    title: "Relaxed Cargo Shorts",
    categorySlug: "shorts",
    subcategorySlug: "cargo-shorts",
    price: 68.0,
    rating: 4.4,
    reviewCount: 34,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["26", "27", "17"],
    sizes: ["1", "2", "3", "4"],
    images: [t4, t5],
    details: {
      description:
        "Relaxed cargo shorts made from durable cotton ripstop with multiple utility pockets and an adjustable waistband.",
      features: [
        "100% Cotton Ripstop",
        "Multiple Utility Pockets",
        "Adjustable Waistband",
        "Relaxed Knee-Length Fit",
      ],
    },
  },

  {
    id: "16",
    slug: "essential-heavyweight-crewneck",
    title: "Essential Heavyweight Crewneck",
    categorySlug: "t-shirts",
    subcategorySlug: "heavyweight",
    price: 58.0,
    rating: 4.5,
    reviewCount: 41,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["11", "16", "17"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t1, t3],
    details: {
      description:
        "A heavyweight everyday crewneck crafted from dense premium cotton for a structured feel and long-lasting comfort.",
      features: [
        "300 GSM Premium Cotton",
        "Structured Heavyweight Fabric",
        "Reinforced Crewneck",
        "Relaxed Everyday Fit",
      ],
    },
  },

  {
    id: "17",
    slug: "premium-linen-button-shirt",
    title: "Premium Linen Button Shirt",
    categorySlug: "casual-shirts",
    subcategorySlug: "linen-shirts",
    price: 89.0,
    rating: 4.7,
    reviewCount: 36,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["13", "14", "15"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t4, t2],
    details: {
      description:
        "Lightweight premium linen shirt designed for effortless summer styling with a breathable relaxed construction.",
      features: [
        "Premium Linen Blend",
        "Breathable Lightweight Fabric",
        "Button Front Closure",
        "Relaxed Modern Fit",
      ],
    },
  },

  {
    id: "18",
    slug: "everyday-stretch-chinos",
    title: "Everyday Stretch Chinos",
    categorySlug: "pants",
    subcategorySlug: "chinos",
    price: 85.0,
    rating: 4.6,
    reviewCount: 63,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["14", "16", "17"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t5, t6],
    details: {
      description:
        "Versatile stretch chinos combining a clean tailored appearance with comfortable flexibility for everyday wear.",
      features: [
        "Comfort Stretch Cotton",
        "Wrinkle-Resistant Fabric",
        "Classic Chino Pockets",
        "Slim Tapered Fit",
      ],
    },
  },

  {
    id: "19",
    slug: "classic-cotton-pique-polo",
    title: "Classic Cotton Pique Polo",
    categorySlug: "polos",
    subcategorySlug: "classic-cotton",
    price: 62.0,
    rating: 4.7,
    reviewCount: 48,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["8", "17", "20"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [t7, t4],
    details: {
      description:
        "Classic cotton pique polo with a refined silhouette, breathable construction, and timeless everyday styling.",
      features: [
        "100% Cotton Pique",
        "Breathable Construction",
        "Ribbed Collar and Cuffs",
        "Regular Modern Fit",
      ],
    },
  },

  {
    id: "20",
    slug: "relaxed-fleece-pullover",
    title: "Relaxed Fleece Pullover Hoodie",
    categorySlug: "hoodies-sweatshirts",
    subcategorySlug: "pullover-hoodies",
    price: 105.0,
    rating: 4.8,
    reviewCount: 71,
    Stock: "In Stock",
    freeShippingThreshold: 100,
    availableColors: ["11", "12", "16"],
    sizes: ["1", "2", "3", "4", "5"],
    images: [hoodie, t6],
    details: {
      description:
        "Soft heavyweight fleece pullover hoodie designed for everyday comfort with a relaxed silhouette and warm interior.",
      features: [
        "420 GSM Heavyweight Fleece",
        "Soft Brushed Interior",
        "Kangaroo Front Pocket",
        "Relaxed Drop-Shoulder Fit",
      ],
    },
  },
];

export default products;
