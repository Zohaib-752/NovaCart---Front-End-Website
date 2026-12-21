const categories = [
  {
    id: "1",
    name: "T-Shirts",
    slug: "t-shirts",
    description:
      "Everyday essentials, graphic tees, and premium organic cotton tops.",
    itemCount: 24,
    image: "/images/categories/t-shirts.jpg",
    featured: true,
    subcategories: [
      { id: "crewneck", name: "Crewneck", slug: "crewneck" },
      { id: "v-neck", name: "V-Neck", slug: "v-neck" },
      { id: "graphic-tees", name: "Graphic Tees", slug: "graphic-tees" },
      { id: "heavyweight", name: "Heavyweight", slug: "heavyweight" },
    ],
  },
  {
    id: "2",
    name: "Casual Shirts",
    slug: "casual-shirts",
    description: "Button-downs, linen overshirts, and lightweight woven tops.",
    itemCount: 15,
    image: "/images/categories/casual-shirts.jpg",
    featured: false,
    subcategories: [
      { id: "linen-shirts", name: "Linen Shirts", slug: "linen-shirts" },
      { id: "flannels", name: "Flannels", slug: "flannels" },
      { id: "overshirts", name: "Overshirts", slug: "overshirts" },
    ],
  },
  {
    id: "3",
    name: "Pants & Trousers",
    slug: "pants",
    description:
      "Tailored chinos, performance joggers, and relaxed everyday trousers.",
    itemCount: 20,
    image: "/images/categories/pants.jpg",
    featured: true,
    subcategories: [
      { id: "joggers", name: "Joggers", slug: "joggers" },
      { id: "chinos", name: "Chinos", slug: "chinos" },
      { id: "cargo-pants", name: "Cargo Pants", slug: "cargo-pants" },
    ],
  },
  {
    id: "4",
    name: "Outerwear & Jackets",
    slug: "outerwear",
    description: "Denim truckers, bomber jackets, and heavy winter coats.",
    itemCount: 12,
    image: "/images/categories/outerwear.jpg",
    featured: false,
    subcategories: [
      { id: "denim-jackets", name: "Denim Jackets", slug: "denim-jackets" },
      { id: "bombers", name: "Bomber Jackets", slug: "bombers" },
      { id: "parkas", name: "Parkas", slug: "parkas" },
    ],
  },
  {
    id: "5",
    name: "Polos",
    slug: "polos",
    description: "Performance tech polos and classic cotton knit polo shirts.",
    itemCount: 10,
    image: "/images/categories/polos.jpg",
    featured: true,
    subcategories: [
      { id: "performance-polos", name: "Performance", slug: "performance" },
      { id: "classic-polos", name: "Classic Cotton", slug: "classic-cotton" },
    ],
  },
  {
    id: "6",
    name: "Knitwear & Sweaters",
    slug: "knitwear",
    description: "Merino wool crews, cashmere blends, and ribbed cardigans.",
    itemCount: 8,
    image: "/images/categories/knitwear.jpg",
    featured: false,
    subcategories: [
      { id: "merino-wool", name: "Merino Wool", slug: "merino-wool" },
      { id: "cardigans", name: "Cardigans", slug: "cardigans" },
    ],
  },
  {
    id: "7",
    name: "Shorts",
    slug: "shorts",
    description:
      "Utility cargo shorts, athletic sweatshorts, and tailored swim shorts.",
    itemCount: 14,
    image: "/images/categories/shorts.jpg",
    featured: false,
    subcategories: [
      { id: "cargo-shorts", name: "Cargo Shorts", slug: "cargo-shorts" },
      {
        id: "athletic-shorts",
        name: "Athletic Shorts",
        slug: "athletic-shorts",
      },
    ],
  },
  {
    id: "8",
    name: "Hoodies & Sweatshirts",
    slug: "hoodies-sweatshirts",
    description:
      "Cozy fleece pullover hoodies, zip-ups, and heavyweight crewnecks.",
    itemCount: 18,
    image: "/images/categories/hoodies.jpg",
    featured: true,
    subcategories: [
      {
        id: "pullover-hoodies",
        name: "Pullover Hoodies",
        slug: "pullover-hoodies",
      },
      { id: "zip-up-hoodies", name: "Zip-Up Hoodies", slug: "zip-up-hoodies" },
      {
        id: "crewneck-sweatshirts",
        name: "Crewnecks",
        slug: "crewneck-sweatshirts",
      },
    ],
  },
];

export default categories;
