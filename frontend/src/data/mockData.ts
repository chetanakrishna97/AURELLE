export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category?: string;
  tags?: string[];
}

const images = [
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594938298596-70f56fb3cecb?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1485230895905-ef0ba73debe0?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1618932260643-ee46250567f8?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1574634534894-89d7576c8259?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1434389670869-c8873cb58c85?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop'
];

// Helper to reliably generate identical products based on a unique index
const createProducts = (startIndex: number, count: number, namePrefixes: string | string[], startPrice: number, isSale = false, tags: string[] = []): Product[] => {
  const prefixes = Array.isArray(namePrefixes) ? namePrefixes : [namePrefixes];

  return Array.from({ length: count }).map((_, i) => {
    const idx = startIndex + i;
    const id = `prod-5a1e-4000-8000-${String(idx).padStart(12, '0')}`;
    const prefix = prefixes[i % prefixes.length];
    return {
      id,
      name: `${prefix} ${Math.floor(i/prefixes.length) + 1}`,
      slug: `${prefix.toLowerCase().replace(/ /g, '-')}-${idx}`,
      price: startPrice + ((i % 5) * 150),
      originalPrice: isSale ? startPrice + ((i % 5) * 150) + 1500 : undefined,
      rating: parseFloat((4.5 + (i % 5) * 0.1).toFixed(1)),
      reviews: 12 + (i * 7),
      image: images[idx % images.length],
      category: prefixes[0],
      tags: [...tags, prefix.toLowerCase()]
    };
  });
};

const createDiscountedProducts = (startIndex: number, count: number, namePrefixes: string | string[], originalPrice: number, discountPercent: number): Product[] => {
  const prefixes = Array.isArray(namePrefixes) ? namePrefixes : [namePrefixes];

  return Array.from({ length: count }).map((_, i) => {
    const idx = startIndex + i;
    const id = `prod-5a1e-4000-8000-${String(idx).padStart(12, '0')}`;
    // Ensure final price ends up mathematically sound and looks like a real price (e.g. rounded to nearest 10)
    const exactPrice = originalPrice * (1 - discountPercent / 100);
    const price = Math.floor(exactPrice / 10) * 10;
    const prefix = prefixes[i % prefixes.length];

    return {
      id,
      name: `${prefix} ${Math.floor(i/prefixes.length) + 1}`,
      slug: `${prefix.toLowerCase().replace(/ /g, '-')}-${idx}`,
      price,
      originalPrice,
      rating: parseFloat((4.5 + (i % 5) * 0.1).toFixed(1)),
      reviews: 12 + (i * 7),
      image: images[idx % images.length],
      category: 'Sale',
      tags: ['sale', 'discount', prefix.toLowerCase()]
    };
  });
};

// Generate Global Master Product List (Total: ~600 distinct products)
// This ensures no two products share an ID or image configuration if we map properly
export const MASTER_PRODUCTS = {
  // Shop - Clothing
  tshirts: createProducts(0, 20, ['Premium T-Shirt', 'Graphic Tee', 'Basic Crewneck', 'V-Neck T-Shirt', 'Oversized Tee'], 1000, false, ['t-shirt', 'tshirt', 'tee', 'top', 'casual']),
  shirts: createProducts(20, 20, ['Classic Shirt', 'Oxford Button-Down', 'Linen Blend Shirt', 'Flannel Shirt', 'Camp Collar Shirt'], 1500, false, ['shirt', 'button down', 'top', 'casual', 'formal']),
  jeans: createProducts(40, 20, ['Denim Jeans', 'Slim Fit Jeans', 'Straight Leg Denim', 'Vintage Wash Jeans', 'Relaxed Fit Jeans'], 2500, false, ['jeans', 'denim', 'pants', 'bottoms']),
  hoodies: createProducts(60, 20, ['Cozy Hoodie', 'Zip-Up Hoodie', 'Fleece Pullover', 'Heavyweight Hoodie', 'Logo Hoodie'], 3000, false, ['hoodie', 'sweatshirt', 'pullover', 'warm']),
  jackets: createProducts(80, 20, ['Outerwear Jacket', 'Leather Biker Jacket', 'Denim Jacket', 'Bomber Jacket', 'Trench Coat'], 4000, false, ['jacket', 'coat', 'outerwear', 'winter']),
  dresses: createProducts(100, 24, ['Elegant Dress', 'Floral Wrap Dress', 'Pleated Midi Dress', 'Satin Slip Dress', 'Cotton Summer Dress', 'Evening Gown'], 4500, false, ['dress', 'dresses', 'gown', 'evening', 'summer']),
  ethnic: createProducts(124, 20, ['Ethnic Wear', 'Embroidered Kurta', 'Silk Saree', 'Festive Lehenga', 'Cotton Tunic'], 5000, false, ['ethnic', 'traditional', 'kurta', 'saree', 'lehenga']),
  sweaters: createProducts(144, 20, ['Knit Sweater', 'Cashmere Blend Sweater', 'Chunky Turtleneck', 'Cardigan', 'V-Neck Pullover'], 3500, false, ['sweater', 'knit', 'winter', 'cardigan']),
  activewear: createProducts(164, 20, ['Activewear Set', 'Performance Leggings', 'Sports Bra', 'Running Shorts', 'Workout Tank'], 2000, false, ['activewear', 'gym', 'workout', 'sports', 'leggings']),
  loungewear: createProducts(184, 20, ['Lounge Set', 'Cotton Pajamas', 'Fleece Joggers', 'Sleep Shirt', 'Cozy Robe'], 1500, false, ['loungewear', 'pajamas', 'sleepwear', 'home']),

  // Shop - Workwear
  formalShirts: createProducts(204, 20, ['Formal Shirt', 'Slim Fit Dress Shirt', 'French Cuff Shirt', 'Wrinkle-Free Shirt'], 2500, false, ['shirt', 'formal', 'work', 'office']),
  formalTrousers: createProducts(224, 20, ['Formal Trousers', 'Tailored Pants', 'Pleated Trousers', 'Slim Fit Chinos'], 3000, false, ['trousers', 'pants', 'formal', 'work']),
  blazers: createProducts(244, 20, ['Structured Blazer', 'Linen Blazer', 'Double Breasted Blazer', 'Tweed Jacket'], 6000, false, ['blazer', 'jacket', 'formal', 'work', 'suit']),
  officeDresses: createProducts(264, 20, ['Office Dress', 'Sheath Dress', 'Shift Dress', 'Wrap Work Dress'], 5500, false, ['dress', 'dresses', 'work', 'office', 'formal']),
  skirts: createProducts(284, 20, ['Midi Skirt', 'Pencil Skirt', 'A-Line Skirt', 'Pleated Skirt'], 2000, false, ['skirt', 'skirts', 'bottoms', 'work']),
  suits: createProducts(304, 20, ['Business Suit', 'Three-Piece Suit', 'Slim Fit Suit', 'Tuxedo'], 10000, false, ['suit', 'suits', 'formal', 'work', 'wedding']),
  shoes: createProducts(324, 24, ['Leather Shoes', 'Oxford Shoes', 'Derby Shoes', 'Loafers', 'Chelsea Boots', 'Heels'], 4500, false, ['shoe', 'shoes', 'footwear', 'leather', 'boots', 'heels']),
  briefcases: createProducts(348, 20, ['Briefcase', 'Leather Messenger Bag', 'Laptop Bag', 'Satchel'], 8000, false, ['bag', 'bags', 'briefcase', 'work', 'leather', 'handbag']),
  belts: createProducts(368, 20, ['Leather Belt', 'Reversible Belt', 'Braided Belt', 'Dress Belt'], 1200, false, ['belt', 'belts', 'accessory', 'leather']),
  ties: createProducts(388, 20, ['Silk Tie', 'Knit Tie', 'Bow Tie', 'Patterned Tie'], 800, false, ['tie', 'ties', 'accessory', 'formal']),

  // Sale Items
  saleUpTo20: createDiscountedProducts(408, 20, ['Premium Blend Tee', 'Casual Polo'], 3000, 15),
  sale30Off: createDiscountedProducts(428, 20, ['Signature Style Dress', 'Wrap Skirt'], 2500, 30),
  sale40Off: createDiscountedProducts(448, 20, ['Urban Classic Jacket', 'Denim Vest'], 4000, 40),
  sale50Off: createDiscountedProducts(468, 20, ['Essential Knit Sweater', 'Beanie'], 3500, 50),
  sale60Off: createDiscountedProducts(488, 20, ['Weekend Wear Joggers', 'Shorts'], 4500, 60),
  sale70Off: createDiscountedProducts(508, 20, ['Statement Piece Blazer', 'Trousers'], 5000, 70),
  sale80Off: createDiscountedProducts(528, 20, ['Designer Edit Suit', 'Silk Scarf'], 8000, 80),
  saleUnder999: createDiscountedProducts(548, 20, ['Everyday Basic Tee', 'Socks Set'], 1500, 40),
  saleLastChance: createDiscountedProducts(568, 20, ['Archive Collection Coat', 'Boots'], 6000, 75),

  // New In Exclusive
  newInExclusive: createProducts(588, 40, ['New Arrival Top', 'Designer Collaboration', 'Limited Edition Sneaker'], 3500, false, ['new', 'exclusive', 'arrival', 'shoe', 'top'])
};

// Deduplication Helper
export const deduplicateProducts = (products: Product[]): Product[] => {
  const seen = new Set();
  const filtered = products.filter(p => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });

  if (filtered.length !== products.length) {
    console.warn(`[Data Warning] Deduplicated ${products.length - filtered.length} products.`);
  }
  return filtered;
};

// Category Definitions
export const shopCategories = [
  { id: 't-shirts', department: 'clothing', title: 'T-Shirts', items: MASTER_PRODUCTS.tshirts },
  { id: 'shirts', department: 'clothing', title: 'Shirts', items: MASTER_PRODUCTS.shirts },
  { id: 'jeans', department: 'clothing', title: 'Jeans', items: MASTER_PRODUCTS.jeans },
  { id: 'hoodies', department: 'clothing', title: 'Hoodies', items: MASTER_PRODUCTS.hoodies },
  { id: 'jackets', department: 'clothing', title: 'Jackets', items: MASTER_PRODUCTS.jackets },
  { id: 'dresses', department: 'clothing', title: 'Dresses', items: MASTER_PRODUCTS.dresses },
  { id: 'ethnic-wear', department: 'clothing', title: 'Ethnic Wear', items: MASTER_PRODUCTS.ethnic },
  { id: 'sweaters', department: 'clothing', title: 'Sweaters', items: MASTER_PRODUCTS.sweaters },
  { id: 'activewear', department: 'clothing', title: 'Activewear', items: MASTER_PRODUCTS.activewear },
  { id: 'loungewear', department: 'clothing', title: 'Loungewear', items: MASTER_PRODUCTS.loungewear },

  { id: 'formal-shirts', department: 'workwear', title: 'Formal Shirts', items: MASTER_PRODUCTS.formalShirts },
  { id: 'formal-trousers', department: 'workwear', title: 'Formal Trousers', items: MASTER_PRODUCTS.formalTrousers },
  { id: 'blazers', department: 'workwear', title: 'Blazers', items: MASTER_PRODUCTS.blazers },
  { id: 'office-dresses', department: 'workwear', title: 'Office Dresses', items: MASTER_PRODUCTS.officeDresses },
  { id: 'skirts', department: 'workwear', title: 'Skirts', items: MASTER_PRODUCTS.skirts },
  { id: 'business-suits', department: 'workwear', title: 'Business Suits', items: MASTER_PRODUCTS.suits },
  { id: 'shoes', department: 'workwear', title: 'Shoes', items: MASTER_PRODUCTS.shoes },
  { id: 'briefcases', department: 'workwear', title: 'Briefcases', items: MASTER_PRODUCTS.briefcases },
  { id: 'belts', department: 'workwear', title: 'Belts', items: MASTER_PRODUCTS.belts },
  { id: 'ties', department: 'workwear', title: 'Ties', items: MASTER_PRODUCTS.ties },
];

export const saleCategories = [
  { id: 'up-to-20', title: 'Up to 20% Off', items: MASTER_PRODUCTS.saleUpTo20 },
  { id: '30-off', title: '30% Off', items: MASTER_PRODUCTS.sale30Off },
  { id: '40-off', title: '40% Off', items: MASTER_PRODUCTS.sale40Off },
  { id: '50-off', title: '50% Off', items: MASTER_PRODUCTS.sale50Off },
  { id: '60-off', title: '60% Off', items: MASTER_PRODUCTS.sale60Off },
  { id: '70-off', title: '70% Off', items: MASTER_PRODUCTS.sale70Off },
  { id: '80-off', title: '80% Off', items: MASTER_PRODUCTS.sale80Off },
  { id: 'under-999', title: 'Under ₹999', items: MASTER_PRODUCTS.saleUnder999 },
  { id: 'last-chance', title: 'Last Chance', items: MASTER_PRODUCTS.saleLastChance }
];

export const newInCategories = [
  { id: 'this-week', title: 'New This Week', items: deduplicateProducts([...MASTER_PRODUCTS.newInExclusive.slice(0, 10), ...MASTER_PRODUCTS.jeans.slice(0, 5)]) },
  { id: 'trending-now', title: 'Trending Now', items: deduplicateProducts([...MASTER_PRODUCTS.newInExclusive.slice(10, 20), ...MASTER_PRODUCTS.hoodies.slice(0, 5)]) },
  { id: 'seasonal-edit', title: 'The Seasonal Edit', items: deduplicateProducts([...MASTER_PRODUCTS.newInExclusive.slice(20, 30), ...MASTER_PRODUCTS.dresses.slice(15, 20)]) },
  { id: 'runway', title: 'Fresh Off Runway', items: deduplicateProducts([...MASTER_PRODUCTS.newInExclusive.slice(30, 40), ...MASTER_PRODUCTS.suits.slice(0, 5)]) },
  { id: 'essentials', title: 'Elevated Essentials', items: deduplicateProducts([...MASTER_PRODUCTS.tshirts.slice(0, 10), ...MASTER_PRODUCTS.loungewear.slice(0, 5)]) },
];

export const collectionsData = [
  { id: 'premium-collection', title: 'Premium Collection', items: deduplicateProducts([...MASTER_PRODUCTS.suits.slice(5, 15), ...MASTER_PRODUCTS.briefcases.slice(0, 5)]) },
  { id: 'casual-collection', title: 'Casual Collection', items: deduplicateProducts([...MASTER_PRODUCTS.tshirts.slice(10, 20), ...MASTER_PRODUCTS.jeans.slice(10, 20)]) },
  { id: 'workwear-edit', title: 'Workwear Edit', items: deduplicateProducts([...MASTER_PRODUCTS.formalShirts.slice(0, 10), ...MASTER_PRODUCTS.officeDresses.slice(0, 10)]) },
  { id: 'summer-breeze', title: 'Summer Breeze', items: deduplicateProducts([...MASTER_PRODUCTS.activewear.slice(0, 10), ...MASTER_PRODUCTS.loungewear.slice(10, 20)]) },
  { id: 'winter-warmers', title: 'Winter Warmers', items: deduplicateProducts([...MASTER_PRODUCTS.sweaters.slice(0, 10), ...MASTER_PRODUCTS.jackets.slice(10, 20)]) },
  { id: 'evening-elegance', title: 'Evening Elegance', items: deduplicateProducts([...MASTER_PRODUCTS.dresses.slice(0, 5), ...MASTER_PRODUCTS.suits.slice(15, 20)]) },
];

export const getProductById = (id: string): Product | undefined => {
  for (const category of Object.values(MASTER_PRODUCTS)) {
    const found = category.find(p => p.id === id);
    if (found) return found;
  }
  return undefined;
};

export const getRelatedProducts = (currentProductId: string, limit: number = 10): Product[] => {
  const allProducts = Object.values(MASTER_PRODUCTS).flat();
  const deduplicated = deduplicateProducts(allProducts).filter(p => p.id !== currentProductId);

  // Deterministic "random" based on string length to avoid reshuffling on every render
  const pseudoRandomSort = (a: Product) => {
    return (a.id.charCodeAt(a.id.length - 1) + currentProductId.length) % 2 - 0.5;
  };

  return deduplicated.sort(pseudoRandomSort).slice(0, limit);
};

export const getProductImages = (mainImage: string): string[] => {
  const allImages = [...images].filter(img => img !== mainImage);
  const selectedExtraImages = allImages.sort(() => 0.5 - Math.random()).slice(0, 3);
  return [mainImage, ...selectedExtraImages];
};

export const searchProducts = (query: string): Product[] => {
  if (!query || query.trim() === '') return [];
  const lowerQuery = query.toLowerCase().trim();
  const allProducts = Object.values(MASTER_PRODUCTS).flat();
  const deduplicated = deduplicateProducts(allProducts);

  // Generous singular/plural matching logic
  const searchTerms = [lowerQuery];
  if (lowerQuery.endsWith('ies')) {
    searchTerms.push(lowerQuery.slice(0, -3) + 'y');
  } else if (lowerQuery.endsWith('es')) {
    searchTerms.push(lowerQuery.slice(0, -2));
    searchTerms.push(lowerQuery.slice(0, -1));
  } else if (lowerQuery.endsWith('s')) {
    searchTerms.push(lowerQuery.slice(0, -1));
  } else {
    // If singular, add common plurals
    searchTerms.push(lowerQuery + 's');
    searchTerms.push(lowerQuery + 'es');
  }

  const matches = (text?: string) => {
    if (!text) return false;
    const lowerText = text.toLowerCase();
    return searchTerms.some(term => lowerText.includes(term));
  };

  // Filter by name, slug, category, or tags match
  const filtered = deduplicated.filter(p => {
    if (matches(p.name) || matches(p.slug) || matches(p.category)) return true;
    if (p.tags && p.tags.some(tag => matches(tag))) return true;
    return false;
  });

  // Sort alphabetically by name (case-insensitive)
  return filtered.sort((a, b) => a.name.localeCompare(b.name));
};
