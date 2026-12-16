export type ProductCategory = 'spiced' | 'classic' | 'combo';

export interface NutritionFactRow {
  label: string;
  per80gJar: string;
  per30gServe: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  tastingNotes: string;
  weightGrams: number;
  weightLabel: string;
  mrpInr: number;
  offerPriceInr: number;
  category: ProductCategory;
  categoryLabel: string;
  spiceLevel: number; // 1 to 5
  crunchProfile: string;
  roastingMethod: string;
  shelfLife: string;
  ingredients: string;
  imageUrl: string;
  comboImages?: string[];
  tagText?: string;
  accentHex: string;
  nutrition: NutritionFactRow[];
}

export const DIETARY_PROMISES = [
  'Protein Rich',
  'Low Calorie',
  'Gluten Free',
  'No Palm Oil',
  'No Preservatives',
] as const;

export const FREE_SHIPPING_THRESHOLD_INR = 499;
export const STANDARD_SHIPPING_INR = 49;

export const VEDORA_CATALOG: ProductItem[] = [
  {
    id: 'peri-peri',
    slug: 'peri-peri',
    name: 'Peri Peri',
    subtitle: 'Fiery Bird’s Eye Chili & Smoked Paprika',
    shortDescription: 'Crisp slow-roasted lotus seeds tumbled in bright African bird’s eye chili, tangy citrus zest, and warm garlic.',
    tastingNotes: 'Bold, zesty heat up front with a clean roasted crunch and lingering smoky paprika warmth.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'spiced',
    categoryLabel: 'Spiced & Smoky',
    spiceLevel: 4,
    crunchProfile: 'Extra Crisp',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 76%), Cold-Pressed Olive Oil, Peri Peri Seasoning (Red Chili, Smoked Paprika, Garlic Powder, Onion Powder, Oregano, Dried Mango Powder, Rock Salt), Natural Spice Extracts.',
    imageUrl: '/src/assets/images/jar_peri_peri_1797442821315.jpg',
    tagText: 'Bestseller',
    accentHex: '#9E2A2B',
    nutrition: [
      { label: 'Energy', per80gJar: '332 kcal', per30gServe: '124 kcal' },
      { label: 'Protein', per80gJar: '7.4 g', per30gServe: '2.8 g' },
      { label: 'Carbohydrates', per80gJar: '58.2 g', per30gServe: '21.8 g' },
      { label: 'Dietary Fibre', per80gJar: '6.8 g', per30gServe: '2.5 g' },
      { label: 'Total Fat', per80gJar: '7.8 g', per30gServe: '2.9 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'pink-salt-pepper',
    slug: 'pink-salt-pepper',
    name: 'Pink Salt & Pepper',
    subtitle: 'Himalayan Pink Salt & Cracked Tellicherry Pepper',
    shortDescription: 'Our signature everyday classic: mineral-rich Himalayan pink salt balanced with freshly cracked black peppercorns.',
    tastingNotes: 'Clean, earthy lotus-seed nuttiness lifted by aromatic Tellicherry peppercorn bite and crisp mineral saltiness.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'classic',
    categoryLabel: 'Classic & Creamy',
    spiceLevel: 2,
    crunchProfile: 'Light & Airy',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 80%), Cold-Pressed Olive Oil, Himalayan Pink Salt (3.5%), Cracked Tellicherry Black Pepper (2.8%), White Pepper.',
    imageUrl: '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
    tagText: 'Signature Classic',
    accentHex: '#8C5E58',
    nutrition: [
      { label: 'Energy', per80gJar: '318 kcal', per30gServe: '119 kcal' },
      { label: 'Protein', per80gJar: '7.8 g', per30gServe: '2.9 g' },
      { label: 'Carbohydrates', per80gJar: '57.6 g', per30gServe: '21.6 g' },
      { label: 'Dietary Fibre', per80gJar: '7.2 g', per30gServe: '2.7 g' },
      { label: 'Total Fat', per80gJar: '6.4 g', per30gServe: '2.4 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'butter-cheese',
    slug: 'butter-cheese',
    name: 'Butter Cheese',
    subtitle: 'Cultured Golden Butter & Aged Cheddar',
    shortDescription: 'Velvety real butter and aged cheddar seasoning dusted generously over warm, light-as-air roasted foxnuts.',
    tastingNotes: 'Rich savoury cheddar melt paired with subtle cultured butter notes—zero artificial neon dust.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'classic',
    categoryLabel: 'Classic & Creamy',
    spiceLevel: 1,
    crunchProfile: 'Melt-in-Mouth Crisp',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 75%), Cold-Pressed Olive Oil, Cultured Butter Powder, Aged Cheddar Cheese Solids, Milk Solids, Pink Salt, Mild White Pepper.',
    imageUrl: '/src/assets/images/jar_butter_cheese_1797442821119.jpg',
    tagText: 'All-Age Favourite',
    accentHex: '#B68D40',
    nutrition: [
      { label: 'Energy', per80gJar: '344 kcal', per30gServe: '129 kcal' },
      { label: 'Protein', per80gJar: '8.1 g', per30gServe: '3.0 g' },
      { label: 'Carbohydrates', per80gJar: '55.4 g', per30gServe: '20.8 g' },
      { label: 'Dietary Fibre', per80gJar: '6.2 g', per30gServe: '2.3 g' },
      { label: 'Total Fat', per80gJar: '9.6 g', per30gServe: '3.6 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'pudina',
    slug: 'pudina',
    name: 'Pudina',
    subtitle: 'Garden Mint, Roasted Cumin & Rock Salt',
    shortDescription: 'Cooling shade-dried mint leaves blended with toasted jeera, amchur tang, and black salt for an Indian chai-time favourite.',
    tastingNotes: 'Refreshing garden mint coolness followed by tangy dry mango and fragrant roasted cumin.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'spiced',
    categoryLabel: 'Spiced & Smoky',
    spiceLevel: 2,
    crunchProfile: 'Crisp & Herb-Coated',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 77%), Cold-Pressed Olive Oil, Dehydrated Mint Leaves (Pudina), Roasted Cumin, Dry Mango Powder (Amchur), Black Salt, Coriander, Ginger.',
    imageUrl: '/src/assets/images/jar_pudina_1797442821449.jpg',
    tagText: 'Chai-Time Pick',
    accentHex: '#1F512E',
    nutrition: [
      { label: 'Energy', per80gJar: '324 kcal', per30gServe: '122 kcal' },
      { label: 'Protein', per80gJar: '7.5 g', per30gServe: '2.8 g' },
      { label: 'Carbohydrates', per80gJar: '58.0 g', per30gServe: '21.7 g' },
      { label: 'Dietary Fibre', per80gJar: '7.1 g', per30gServe: '2.7 g' },
      { label: 'Total Fat', per80gJar: '6.9 g', per30gServe: '2.6 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'barbecue',
    slug: 'barbecue',
    name: 'Barbecue',
    subtitle: 'Hickory Smoke, Tomato & Warm Spices',
    shortDescription: 'Sweet-smoky barbecue glaze crafted with sun-dried tomato, charred paprika, brown spice warmth, and gentle garlic.',
    tastingNotes: 'Balanced campfire smokiness, subtle natural sweetness, and a savoury paprika finish.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'spiced',
    categoryLabel: 'Spiced & Smoky',
    spiceLevel: 3,
    crunchProfile: 'Hearty Glazed Crunch',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 76%), Cold-Pressed Olive Oil, Smoked Paprika, Tomato Powder, Roasted Garlic, Onion, Unrefined Cane Sugar, Natural Hickory Smoke Flavour, Rock Salt.',
    imageUrl: '/src/assets/images/jar_barbecue_1797442823074.jpg',
    tagText: 'Small Batch',
    accentHex: '#8C3B1C',
    nutrition: [
      { label: 'Energy', per80gJar: '336 kcal', per30gServe: '126 kcal' },
      { label: 'Protein', per80gJar: '7.3 g', per30gServe: '2.7 g' },
      { label: 'Carbohydrates', per80gJar: '59.4 g', per30gServe: '22.3 g' },
      { label: 'Dietary Fibre', per80gJar: '6.6 g', per30gServe: '2.5 g' },
      { label: 'Total Fat', per80gJar: '7.4 g', per30gServe: '2.8 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'cream-onion',
    slug: 'cream-onion',
    name: 'Cream & Onion',
    subtitle: 'Silky Sour Cream & Fresh Spring Chives',
    shortDescription: 'Cool, herbaceous sour cream paired with sweet toasted onion and bright green chives on airy slow-roasted makhana.',
    tastingNotes: 'Silky tangy creaminess balanced with crisp chive aroma and savoury caramelised onion.',
    weightGrams: 80,
    weightLabel: '80g Jar',
    mrpInr: 300,
    offerPriceInr: 270,
    category: 'classic',
    categoryLabel: 'Classic & Creamy',
    spiceLevel: 1,
    crunchProfile: 'Crisp & Velvety',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jar)',
    ingredients: 'Popped Lotus Seeds (Makhana 76%), Cold-Pressed Olive Oil, Sour Cream Solids, Dehydrated Sweet Onion, Dried Chives, Parsley, Milk Solids, Himalayan Salt.',
    imageUrl: '/src/assets/images/jar_cream_onion_1797442823475.jpg',
    tagText: 'Crowd Pleaser',
    accentHex: '#4A6B3E',
    nutrition: [
      { label: 'Energy', per80gJar: '338 kcal', per30gServe: '127 kcal' },
      { label: 'Protein', per80gJar: '7.6 g', per30gServe: '2.9 g' },
      { label: 'Carbohydrates', per80gJar: '57.2 g', per30gServe: '21.5 g' },
      { label: 'Dietary Fibre', per80gJar: '6.5 g', per30gServe: '2.4 g' },
      { label: 'Total Fat', per80gJar: '8.4 g', per30gServe: '3.2 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'duo-spiced-heat',
    slug: 'duo-spiced-heat',
    name: 'Duo Pack: Peri Peri & Barbecue',
    subtitle: '2 × 80g Jars · Fiery Chili & Smoky Hickory',
    shortDescription: 'A bold pairing of our two liveliest spiced flavours—Peri Peri and smoky Barbecue—in two full-size 80g airtight jars.',
    tastingNotes: 'Zesty bird’s eye chili heat paired with sweet-smoky campfire barbecue notes.',
    weightGrams: 160,
    weightLabel: '2 x 80g Jars',
    mrpInr: 600,
    offerPriceInr: 500,
    category: 'combo',
    categoryLabel: '2-Jar Combo · Free Shipping',
    spiceLevel: 4,
    crunchProfile: '2 Full-Size Jars',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jars)',
    ingredients: 'Includes one 80g jar of Peri Peri and one 80g jar of Barbecue makhana. Slow-roasted in cold-pressed olive oil, Gluten Free, Zero Palm Oil.',
    imageUrl: '/src/assets/images/jar_peri_peri_1797442821315.jpg',
    comboImages: [
      '/src/assets/images/jar_peri_peri_1797442821315.jpg',
      '/src/assets/images/jar_barbecue_1797442823074.jpg',
    ],
    tagText: '2-Jar Offer · ₹500',
    accentHex: '#6B0F1A',
    nutrition: [
      { label: 'Pack Weight', per80gJar: '160 g total', per30gServe: '2 × 80g' },
      { label: 'Avg Energy', per80gJar: '334 kcal / jar', per30gServe: '125 kcal' },
      { label: 'Avg Protein', per80gJar: '7.4 g / jar', per30gServe: '2.8 g' },
      { label: 'Dietary Fibre', per80gJar: '6.7 g / jar', per30gServe: '2.5 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'duo-classic-crunch',
    slug: 'duo-classic-crunch',
    name: 'Duo Pack: Pink Salt & Cream & Onion',
    subtitle: '2 × 80g Jars · Himalayan Mineral & Herb Cream',
    shortDescription: 'Our two most versatile everyday favourites—Pink Salt & Pepper and Cream & Onion—bundled at a flat ₹500 offer.',
    tastingNotes: 'Crisp cracked-pepper mineral crunch alongside silky spring-chive sour cream.',
    weightGrams: 160,
    weightLabel: '2 x 80g Jars',
    mrpInr: 600,
    offerPriceInr: 500,
    category: 'combo',
    categoryLabel: '2-Jar Combo · Free Shipping',
    spiceLevel: 1,
    crunchProfile: '2 Full-Size Jars',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jars)',
    ingredients: 'Includes one 80g jar of Pink Salt & Pepper and one 80g jar of Cream & Onion makhana. Slow-roasted in olive oil, Gluten Free, No Preservatives.',
    imageUrl: '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
    comboImages: [
      '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
      '/src/assets/images/jar_cream_onion_1797442823475.jpg',
    ],
    tagText: '2-Jar Offer · ₹500',
    accentHex: '#6B0F1A',
    nutrition: [
      { label: 'Pack Weight', per80gJar: '160 g total', per30gServe: '2 × 80g' },
      { label: 'Avg Energy', per80gJar: '328 kcal / jar', per30gServe: '123 kcal' },
      { label: 'Avg Protein', per80gJar: '7.7 g / jar', per30gServe: '2.9 g' },
      { label: 'Dietary Fibre', per80gJar: '6.8 g / jar', per30gServe: '2.5 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'duo-mint-cheese',
    slug: 'duo-mint-cheese',
    name: 'Duo Pack: Pudina & Butter Cheese',
    subtitle: '2 × 80g Jars · Garden Mint & Aged Cheddar',
    shortDescription: 'Chai-time freshness meets rich golden cheddar in this crowd-pleasing two-jar combo pack at ₹500 with free shipping.',
    tastingNotes: 'Cooling garden mint & cumin paired with velvety cultured butter and cheddar.',
    weightGrams: 160,
    weightLabel: '2 x 80g Jars',
    mrpInr: 600,
    offerPriceInr: 500,
    category: 'combo',
    categoryLabel: '2-Jar Combo · Free Shipping',
    spiceLevel: 2,
    crunchProfile: '2 Full-Size Jars',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jars)',
    ingredients: 'Includes one 80g jar of Pudina and one 80g jar of Butter Cheese makhana. Slow-roasted in olive oil, Gluten Free, Zero Palm Oil.',
    imageUrl: '/src/assets/images/jar_pudina_1797442821449.jpg',
    comboImages: [
      '/src/assets/images/jar_pudina_1797442821449.jpg',
      '/src/assets/images/jar_butter_cheese_1797442821119.jpg',
    ],
    tagText: '2-Jar Offer · ₹500',
    accentHex: '#6B0F1A',
    nutrition: [
      { label: 'Pack Weight', per80gJar: '160 g total', per30gServe: '2 × 80g' },
      { label: 'Avg Energy', per80gJar: '334 kcal / jar', per30gServe: '125 kcal' },
      { label: 'Avg Protein', per80gJar: '7.8 g / jar', per30gServe: '2.9 g' },
      { label: 'Dietary Fibre', per80gJar: '6.6 g / jar', per30gServe: '2.5 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'tasting-quad-combo',
    slug: 'tasting-quad-combo',
    name: 'Signature 4-Flavour Tasting Box',
    subtitle: 'Peri Peri · Pink Salt & Pepper · Butter Cheese · Pudina',
    shortDescription: 'Curated quartet of four full-size 80g PET jars—ideal for weekly healthy snacking or housewarming gifts.',
    tastingNotes: 'Covers every mood: fiery spice, classic mineral crunch, creamy cheddar, and refreshing garden mint.',
    weightGrams: 320,
    weightLabel: '4 x 80g Jars',
    mrpInr: 1200,
    offerPriceInr: 999,
    category: 'combo',
    categoryLabel: 'Value Combos',
    spiceLevel: 3,
    crunchProfile: '4 Full-Size Jars',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jars)',
    ingredients: 'Includes four individual sealed 80g jars: Peri Peri, Pink Salt & Pepper, Butter Cheese, and Pudina. All Gluten Free, No Palm Oil, and Zero Preservatives.',
    imageUrl: '/src/assets/images/jar_peri_peri_1797442821315.jpg',
    comboImages: [
      '/src/assets/images/jar_peri_peri_1797442821315.jpg',
      '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
      '/src/assets/images/jar_butter_cheese_1797442821119.jpg',
      '/src/assets/images/jar_pudina_1797442821449.jpg',
    ],
    tagText: 'Free Shipping',
    accentHex: '#6B0F1A',
    nutrition: [
      { label: 'Pack Weight', per80gJar: '320 g total', per30gServe: '4 × 80g' },
      { label: 'Avg Energy', per80gJar: '329 kcal / jar', per30gServe: '123 kcal' },
      { label: 'Avg Protein', per80gJar: '7.7 g / jar', per30gServe: '2.9 g' },
      { label: 'Dietary Fibre', per80gJar: '6.8 g / jar', per30gServe: '2.5 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
  {
    id: 'royal-six-combo',
    slug: 'royal-six-combo',
    name: 'The Vedora Grand 6-Flavour Collection',
    subtitle: 'All 6 Signature 80g Jars · Complete Tasting Experience',
    shortDescription: 'Every single roasted flavour crafted by The Vedora in one luxury box—Peri Peri, Pink Salt & Pepper, Butter Cheese, Pudina, Barbecue & Cream & Onion.',
    tastingNotes: 'Our flagship gift & family pack offering maximum savings (₹301 off MRP) and free express shipping.',
    weightGrams: 480,
    weightLabel: '6 x 80g Jars',
    mrpInr: 1800,
    offerPriceInr: 1499,
    category: 'combo',
    categoryLabel: 'Value Combos',
    spiceLevel: 3,
    crunchProfile: '6 Full-Size Jars',
    roastingMethod: 'Slow-Roasted in Olive Oil',
    shelfLife: '6 Months (Airtight PET Jars)',
    ingredients: 'Includes all six individual sealed 80g jars: Peri Peri, Pink Salt & Pepper, Butter Cheese, Pudina, Barbecue, and Cream & Onion. 100% Vegetarian, Gluten Free, Zero Palm Oil.',
    imageUrl: '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
    comboImages: [
      '/src/assets/images/jar_peri_peri_1797442821315.jpg',
      '/src/assets/images/jar_pink_salt_pepper_1797442819554.jpg',
      '/src/assets/images/jar_butter_cheese_1797442821119.jpg',
      '/src/assets/images/jar_pudina_1797442821449.jpg',
      '/src/assets/images/jar_barbecue_1797442823074.jpg',
      '/src/assets/images/jar_cream_onion_1797442823475.jpg',
    ],
    tagText: 'Best Value · Save ₹301',
    accentHex: '#6B0F1A',
    nutrition: [
      { label: 'Pack Weight', per80gJar: '480 g total', per30gServe: '6 × 80g' },
      { label: 'Avg Energy', per80gJar: '332 kcal / jar', per30gServe: '124 kcal' },
      { label: 'Avg Protein', per80gJar: '7.6 g / jar', per30gServe: '2.8 g' },
      { label: 'Dietary Fibre', per80gJar: '6.7 g / jar', per30gServe: '2.5 g' },
      { label: 'Trans Fat', per80gJar: '0.0 g', per30gServe: '0.0 g' },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const VEDORA_FAQS: FaqItem[] = [
  {
    question: 'Are THE VEDORA makhanas fried or roasted?',
    answer:
      'Every batch is slow-roasted in small batches using cold-pressed olive oil—never deep-fried. We use zero palm oil and zero trans fats so the foxnuts stay light, airy, and crisp.',
  },
  {
    question: 'What is the net weight and shelf life of each jar?',
    answer:
      'Each single jar holds 80g of jumbo roasted lotus seeds sealed inside a reusable, airtight crystal-clear PET jar with a 6-month shelf life when stored in a cool, dry place.',
  },
  {
    question: 'How do your combo packs and shipping charges work?',
    answer:
      'Single 80g jars are available at our online launch offer of ₹270 (MRP ₹300). 2-Jar Duo Combos are ₹500, 4-Jar Tasting Boxes are ₹999, and 6-Jar Grand Collections are ₹1,499. Orders of ₹499 or more (any combo or 2+ single jars) ship free across India.',
  },
  {
    question: 'Are these flavours gluten-free and free from preservatives?',
    answer:
      'Yes. All six flavours—Peri Peri, Pink Salt & Pepper, Butter Cheese, Pudina, Barbecue, and Cream & Onion—are 100% vegetarian, gluten-free, protein-rich, and crafted without artificial preservatives.',
  },
  {
    question: 'Which payment methods are supported and how long does delivery take?',
    answer:
      'You can pay securely online via UPI (Google Pay, PhonePe, Paytm, BHIM), Credit or Debit Cards, Netbanking, or choose Cash on Delivery (COD). Orders dispatch from Jaipur, Rajasthan within 24–48 hours and arrive in 3–6 business days pan-India.',
  },
  {
    question: 'How can I track my order or contact THE VEDORA team?',
    answer:
      'Click "Track Order" in the top bar anytime using your Order ID (e.g., VED-123456) and phone number, or sign in with Google to view all saved orders. For bulk gifting or support, call +91 89555 79321 or write to thevedora18@gmail.com.',
  },
];

export const VEDORA_CONTACT = {
  phoneDisplay: '+91 89555 79321',
  phoneRaw: '8955579321',
  email: 'thevedora18@gmail.com',
  instagramHandle: '@the_vedora_',
  instagramUrl: 'https://www.instagram.com/the_vedora_/',
  location: 'Jaipur, Rajasthan',
} as const;

