export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specs: string[];
  price: number;
  images: string[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  gallery: string[];
}

/* =======================
   Helpers
======================= */
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

/* =======================
   Categories
======================= */
export const categories: Category[] = [
  { id: "kitchens", name: "Kitchens", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80" },
  { id: "wardrobes", name: "Wardrobes", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80" },
  { id: "doors", name: "Doors", image: "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?w=600&q=80" },
  { id: "bathrooms", name: "Bathrooms", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80" },
  { id: "living", name: "Living Spaces", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80" },
  { id: "office", name: "Office", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80" },
];

/* =======================
   Products Generator
======================= */
const generateProducts = (
  categoryId: string,
  categoryName: string,
  count: number
): Product[] => {
  const baseImages: Record<string, string[]> = {
    kitchens: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      "https://images.unsplash.com/photo-1565183275290-0b6026ff02bb?w=800&q=80",
      "https://images.unsplash.com/photo-1556911223-e15204206583?w=800&q=80",
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
      "https://images.unsplash.com/photo-1560448075-bb4e2b1f5a8b?w=800&q=80",
    ],
    wardrobes: [
      "https://images.unsplash.com/photo-1616486701797-0f33f61038ec?w=800&q=80",
      "https://images.unsplash.com/photo-1594498653385-d5172b532c00?w=800&q=80",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80",
    ],
    doors: [
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=800&q=80",
      "https://images.unsplash.com/photo-1517646281553-9b935c7a3d95?w=800&q=80",
      "https://images.unsplash.com/photo-1533221216134-c3309f33923d?w=800&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    ],
    bathrooms: [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      "https://images.unsplash.com/photo-1620626011761-9963d7b69763?w=800&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80",
      "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800&q=80",
    ],
    living: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80",
    ],
    office: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
      "https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?w=800&q=80",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80",
    ],
  };

  const names: Record<string, string[]> = {
    kitchens: ["Milano", "Vienna", "Nordic", "Luxe", "Artisan", "Cosmo", "Elegance", "Onyx", "Pearl", "Aurora", "Summit", "Nova", "Zenith", "Eclipse"],
    wardrobes: ["Aria", "Linear", "Vista", "Prime", "Haven", "Drift", "Serene", "Velvet", "Slate", "Horizon", "Contour", "Grace", "Apex", "Prism"],
    doors: ["Titan", "Arch", "Classic", "Modern", "Heritage", "Signature", "Pivot", "Prestige", "Noble", "Regal", "Atlas", "Crown", "Forge", "Steel"],
    bathrooms: ["Aqua", "Marble", "Stone", "Crystal", "Basin", "Flow", "Wave", "Oasis", "Rain", "Stream", "Cove", "Bay", "Reef", "Spring"],
    living: ["Comfort", "Lounge", "Harmony", "Nest", "Cloud", "Breeze", "Maple", "Cedar", "Haven", "Willow", "Sage", "Amber", "Ivory", "Bliss"],
    office: ["Executive", "Studio", "Focus", "Vertex", "Matrix", "Hub", "Core", "Axis", "Zenith", "Pulse", "Logic", "Vector", "Prism", "Edge"],
  };

  const imagesPool = shuffleArray(baseImages[categoryId] || baseImages.kitchens);

  return Array.from({ length: count }, (_, i) => ({
    id: `${categoryId}-${i + 1}`,
    name: `${names[categoryId]?.[i] || `Model ${i + 1}`} ${categoryName.slice(0, -1)}`,
    category: categoryId,
    description: `Premium ${categoryName.toLowerCase()} crafted with the finest materials. Designed for modern spaces with timeless elegance.`,
    specs: [
      "Premium Materials",
      "Custom Dimensions",
      "5-Year Warranty",
      "Soft-Close Mechanism",
    ],
    price: Math.floor(Math.random() * 40000 + 10000),
    images: [
      imagesPool[i % imagesPool.length],
      imagesPool[(i + 1) % imagesPool.length],
      imagesPool[(i + 2) % imagesPool.length],
    ],
  }));
};

/* =======================
   Products
======================= */
export const products: Product[] = categories.flatMap((cat) =>
  generateProducts(cat.id, cat.name, 14)
);

/* =======================
   Partners (كما هي)
======================= */
export const partners: Partner[] = [
  {
    id: "p1",
    name: "Moda Interiors",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&q=80",
      "https://images.unsplash.com/photo-1513584684032-29f1b2225b29?w=800&q=80",
    ],
  },
  {
    id: "p2",
    name: "Urban Craft Co.",
    logo: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1536376074432-af4644421e49?w=800&q=80",
      "https://images.unsplash.com/photo-1499916078039-922301b0eb9b?w=800&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80",
    ],
  },
  {
    id: "p3",
    name: "Prime Build",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
      "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=800&q=80",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
    ],
  },
  {
    id: "p4",
    name: "Luxe Homes",
    logo: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
      "https://images.unsplash.com/photo-1615529328322-9249dca25e92?w=800&q=80",
    ],
  },
  {
    id: "p5",
    name: "Arch Design Studio",
    logo: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618219740975-d429804e854b?w=800&q=80",
      "https://images.unsplash.com/photo-1616486029423-aaa47a69d47a?w=800&q=80",
      "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=800&q=80",
    ],
  },
  {
    id: "p6",
    name: "The Workshop",
    logo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503174971373-b1f69850bbd8?w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
      "https://images.unsplash.com/photo-1554295405-abb8fd54f153?w=800&q=80",
    ],
  },
];
