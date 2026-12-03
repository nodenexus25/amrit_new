export type ProductCategory = 'sugar' | 'jaggery' | 'ghee' | 'pulses';

export interface Benefit {
  id: string;
  label: string;
  icon: 'leaf' | 'shield' | 'droplet' | 'zap' | 'heart' | 'flame' | 'seedling' | 'sparkles' | 'sun';
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  packSizes: string[];
  benefits: Benefit[];
  image: string;
}

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  description: string;
  tint: string;
  accent: string;
  image: string;
  href: string;
}

export const categories: CategoryInfo[] = [
  {
    id: 'sugar',
    name: 'Sugar — Crystal · Gold · Super Fine',
    description: 'Crystal sugar, Gold Sulphurless, and Super Fine caster sugar.',
    tint: 'bg-teal-light',
    accent: 'text-teal-deep',
    image: '/A sugar.webp',
    href: '/products?category=sugar',
  },
  {
    id: 'jaggery',
    name: 'Jaggery · Gud Cubes · Brown Sugar',
    description: 'Traditional gud lumps (500/900gm), gud cubes 500gm, and soft Brown Sugar.',
    tint: 'bg-jaggery-light',
    accent: 'text-jaggery',
    image: '/A gud.webp',
    href: '/products?category=jaggery',
  },
  {
    id: 'pulses',
    name: 'Amrut Farms — Pulses 500gm',
    description: 'Chana, Toor, Moong dal — 500gm packs from select farms.',
    tint: 'bg-jaggery-light',
    accent: 'text-jaggery',
    image: '/A pulses.webp',
    href: '/products?category=pulses',
  },
  {
    id: 'ghee',
    name: 'Desi Cow Ghee — 500gm · 1kg',
    description: 'Pure, golden ghee from grass-fed desi cows — 500gm and 1kg packs.',
    tint: 'bg-gold-light',
    accent: 'text-gold',
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Golden%20pure%20desi%20cow%20ghee%20in%20traditional%20brass%20pot%20with%20cream%20background%20studio%20photography&image_size=square_hd',
    href: '/products?category=ghee',
  },
];

export const trustBadges: Benefit[] = [
  { id: 'natural', label: '100% Natural', icon: 'leaf' },
  { id: 'no-preservatives', label: 'No Preservatives', icon: 'shield' },
  { id: 'no-colours', label: 'No Added Colours', icon: 'sparkles' },
  { id: 'hygienic', label: 'Hygienically Packed', icon: 'heart' },
];

export const products: Product[] = [
  // ===== SUGAR =====
  {
    id: 'amrut-sugar-1kg',
    name: 'Amrut Crystal Sugar 1kg',
    category: 'sugar',
    tagline: 'Classic everyday sugar pack',
    description: 'The iconic light-green 1kg pack of Amrut Pure Hygienic Crystal Sugar — double-refined, uniformly grained, quick-dissolving. Perfect for chai, coffee, and daily cooking.',
    packSizes: ['1 kg'],
    benefits: [
      { id: 'dr', label: 'Double Refined', icon: 'sparkles' },
      { id: 'qd', label: 'Quick Dissolve', icon: 'zap' },
      { id: 'nat', label: '100% Natural', icon: 'leaf' },
    ],
    image: '/sugar 1 kg.webp',
  },
  {
    id: 'amrut-sugar-2kg',
    name: 'Amrut Crystal Sugar 2kg',
    category: 'sugar',
    tagline: 'Premium dark-green 2kg pouch',
    description: 'Our bestselling dark-green 2kg pouch — Khaas Waali Mithaas printed on every pack. Contains the same pure, hygienic sugar crystals families have loved for decades.',
    packSizes: ['2 kg'],
    benefits: [
      { id: 'dr', label: 'Hygienically Sealed', icon: 'shield' },
      { id: 'sf', label: 'Sulphur-Free', icon: 'sparkles' },
      { id: 'qd', label: 'Premium Grade', icon: 'heart' },
    ],
    image: '/sugar 2 kg.webp',
  },
  {
    id: 'amrut-sugar-5kg',
    name: 'Amrut Crystal Sugar 5kg',
    category: 'sugar',
    tagline: 'Family pack — bulk value',
    description: 'The 5kg family-value pack. Large enough to last a month of chai, mithai, and all your sweet cooking needs. Same trusted Amrut purity in every crystal.',
    packSizes: ['5 kg'],
    benefits: [
      { id: 'hp', label: 'Hygienically Packed', icon: 'shield' },
      { id: 'dr', label: 'Double Refined', icon: 'sparkles' },
      { id: 'bp', label: 'Bulk Value', icon: 'seedling' },
    ],
    image: '/sugar 5 kg.webp',
  },
  {
    id: 'amrut-sugar-family',
    name: 'Amrut Sugar — Family Range',
    category: 'sugar',
    tagline: '1kg · 2kg · 5kg — for every household',
    description: 'The complete Amrut Sugar family — 1, 2 and 5kg pouches. Whatever your kitchen size, there\u2019s an Amrut Sugar pack that fits perfectly.',
    packSizes: ['1 kg', '2 kg', '5 kg', '25 kg', '50 kg'],
    benefits: [
      { id: 'uni', label: 'Uniform Grains', icon: 'sparkles' },
      { id: 'cry', label: 'Crystal Clear', icon: 'droplet' },
      { id: 'tru', label: '64 Years Trusted', icon: 'heart' },
    ],
    image: '/b sugar.webp',
  },
  {
    id: 'amrut-sugar-lifestyle',
    name: 'Amrut Sugar — Sugarcane Fresh',
    category: 'sugar',
    tagline: 'From select sugarcane to your kitchen',
    description: 'Made from the finest Maharashtra sugarcane, slow-crystallised with care. This 1kg pack shows the journey — fresh sugarcane stalks, wooden scoop, pure white crystals.',
    packSizes: ['1 kg', '2 kg'],
    benefits: [
      { id: 'sel', label: 'Select Sugarcane', icon: 'leaf' },
      { id: 'slo', label: 'Slow Crystallised', icon: 'flame' },
      { id: 'nat', label: '100% Pure', icon: 'shield' },
    ],
    image: '/Product.webp',
  },
  {
    id: 'amrut-sugar-premium',
    name: 'Amrut Premium Sugar 3-Pack',
    category: 'sugar',
    tagline: 'Dark-green premium pouches, 1/2/5 kg',
    description: 'Our refreshed dark-green premium range. The signature crystal \u201Ca\u201D monogram on every pack stands for the clarity and purity of sugar inside.',
    packSizes: ['1 kg', '2 kg', '5 kg'],
    benefits: [
      { id: 'pr', label: 'Premium Range', icon: 'sparkles' },
      { id: 're', label: 'Sealable Pouch', icon: 'zap' },
      { id: 'lo', label: 'Longer Shelf-Life', icon: 'shield' },
    ],
    image: '/Amrut Packet Sugar .webp',
  },
  {
    id: 'amrut-sugar-solo',
    name: 'Amrut Sugar 2kg Classic',
    category: 'sugar',
    tagline: 'The classic light-green 2kg pack',
    description: 'The everyday 2kg pack — the sugar you grew up with. Clean, hygienic, and ready for chai, laddoos, halwa, or any sweet memory you want to make.',
    packSizes: ['2 kg'],
    benefits: [
      { id: 'cl', label: 'Classic Pack', icon: 'heart' },
      { id: 'pu', label: 'Pure Crystals', icon: 'droplet' },
      { id: 'hy', label: 'Hygienic', icon: 'shield' },
    ],
    image: '/SOLO AMRUT.webp',
  },
  {
    id: 'amrut-gold-sugar-1kg',
    name: 'Amrut Gold Sulphurless Sugar 1kg',
    category: 'sugar',
    tagline: 'Premium sulphur-free — the golden standard',
    description: 'Amrut Gold — our signature sulphurless sugar. Made without any sulphur dioxide treatment for the cleanest, most natural taste. Perfect for mithai, baking, and everyday chai.',
    packSizes: ['1 kg'],
    benefits: [
      { id: 'ns', label: 'Sulphur-Free', icon: 'shield' },
      { id: 'pr', label: 'Premium Grade', icon: 'sparkles' },
      { id: 'nt', label: 'Natural Taste', icon: 'leaf' },
    ],
    image: '/sugar 1 kg.webp',
  },
  {
    id: 'amrut-gold-sugar-2kg',
    name: 'Amrut Gold Sulphurless Sugar 2kg',
    category: 'sugar',
    tagline: 'Family pack — gold standard sweetness',
    description: 'The 2kg family pack of Amrut Gold Sulphurless Sugar. No sulphur, no additives — just pure, golden crystals from the heart of Maharashtra sugarcane.',
    packSizes: ['2 kg'],
    benefits: [
      { id: 'ns', label: '100% Sulphur-Free', icon: 'shield' },
      { id: 'hp', label: 'Hygienically Packed', icon: 'heart' },
      { id: 'uni', label: 'Uniform Grains', icon: 'sparkles' },
    ],
    image: '/sugar 2 kg.webp',
  },
  {
    id: 'amrut-gold-sugar-5kg',
    name: 'Amrut Gold Sulphurless Sugar 5kg',
    category: 'sugar',
    tagline: 'Bulk value pack — pure sulphurless gold',
    description: 'Our 5kg value pack of Amrut Gold. Large families and sweet lovers rejoice — the same sulphur-free, premium sugar in a bigger pack. Khaas Wali Mithaas, in every crystal.',
    packSizes: ['5 kg'],
    benefits: [
      { id: 'bv', label: 'Bulk Value', icon: 'seedling' },
      { id: 'ns', label: 'Zero Sulphur', icon: 'shield' },
      { id: 'tr', label: 'Trusted Purity', icon: 'heart' },
    ],
    image: '/sugar 5 kg.webp',
  },
  {
    id: 'amrut-gold-sugar-family',
    name: 'Amrut Gold — Sulphurless Range',
    category: 'sugar',
    tagline: '1kg · 2kg · 5kg — the gold family',
    description: 'The complete Amrut Gold Sulphurless range. For households that never compromise on purity — no sulphur, no shortcuts, only the cleanest sweetness.',
    packSizes: ['1 kg', '2 kg', '5 kg'],
    benefits: [
      { id: 'ns', label: 'Sulphur-Free Process', icon: 'shield' },
      { id: 'pr', label: 'Premium Quality', icon: 'sparkles' },
      { id: 'gd', label: 'Gold Standard', icon: 'sun' },
    ],
    image: '/b sugar.webp',
  },
  {
    id: 'amrut-superfine-sugar-1kg',
    name: 'Amrut Super Fine Sugar 1kg',
    category: 'sugar',
    tagline: 'Caster sugar for bakers & baristas',
    description: 'Amrut Super Fine Sugar — fine-grained caster sugar that dissolves instantly. Ideal for cakes, meringues, mousse, cold beverages, and barista-style coffee. Professional-grade at home.',
    packSizes: ['1 kg'],
    benefits: [
      { id: 'iqd', label: 'Instant Dissolve', icon: 'zap' },
      { id: 'bk', label: 'Baker Grade', icon: 'sparkles' },
      { id: 'fg', label: 'Fine Uniform Grains', icon: 'droplet' },
    ],
    image: '/sugar 1 kg.webp',
  },
  {
    id: 'amrut-superfine-sugar-2kg',
    name: 'Amrut Super Fine Sugar 2kg',
    category: 'sugar',
    tagline: 'Baker\u2019s favourite — super fine caster',
    description: 'The 2kg pack of Amrut Super Fine Caster Sugar. Home bakers and mithai-makers swear by it for the lightest sponges, smoothest icings, and quickest syrups.',
    packSizes: ['2 kg'],
    benefits: [
      { id: 'bf', label: 'Baker Friendly', icon: 'sparkles' },
      { id: 'qd', label: 'Quick Dissolve', icon: 'zap' },
      { id: 'hp', label: 'Hygienically Sealed', icon: 'shield' },
    ],
    image: '/sugar 2 kg.webp',
  },
  {
    id: 'amrut-superfine-sugar-5kg',
    name: 'Amrut Super Fine Sugar 5kg',
    category: 'sugar',
    tagline: 'Bulk caster sugar for commercial kitchens',
    description: 'The 5kg bulk pack of Amrut Super Fine Sugar. Perfect for caterers, bakeries, and commercial kitchens that demand consistent, fine-grained sugar every single day.',
    packSizes: ['5 kg'],
    benefits: [
      { id: 'bv', label: 'Bulk Value', icon: 'seedling' },
      { id: 'cn', label: 'Commercial Grade', icon: 'sparkles' },
      { id: 'cons', label: 'Consistent Grain', icon: 'droplet' },
    ],
    image: '/sugar 5 kg.webp',
  },
  {
    id: 'amrut-superfine-family',
    name: 'Amrut Super Fine — Caster Range',
    category: 'sugar',
    tagline: '1kg · 2kg · 5kg — the baker\u2019s shelf',
    description: 'The full Super Fine caster sugar range. From the home baker to the professional kitchen — dissolves fast, bakes evenly, and gives the lightest texture every time.',
    packSizes: ['1 kg', '2 kg', '5 kg'],
    benefits: [
      { id: 'iqd', label: 'Instant Dissolve', icon: 'zap' },
      { id: 'bk', label: 'Baker Approved', icon: 'sparkles' },
      { id: 'fg', label: 'Super Fine Grains', icon: 'droplet' },
    ],
    image: '/Amrut Packet Sugar .webp',
  },

  // ===== JAGGERY =====
  {
    id: 'amrut-gud-950gm',
    name: 'Amrut Gud — 950gm Block',
    category: 'jaggery',
    tagline: 'Original orange jaggery block, Chemical Free',
    description: 'The iconic 950gm Amrut Gud block with its OK-hand label. Chemical Free · 100% Natural · 950 gm. The deep, caramel sweetness of the first sugarcane boil.',
    packSizes: ['950 gm'],
    benefits: [
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
      { id: 'mi', label: 'Mineral Rich', icon: 'heart' },
    ],
    image: '/gud.webp',
  },
  {
    id: 'amrut-gud-dark-950gm',
    name: 'Amrut Gud Dark — 950gm',
    category: 'jaggery',
    tagline: 'Darker, richer 950gm jaggery block',
    description: 'A darker, slower-boiled jaggery block for deeper jaggery flavour. Perfect for your bajra rotlas, til laddoos, and warm winter preparations.',
    packSizes: ['950 gm'],
    benefits: [
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'sb', label: 'Slow Boiled', icon: 'flame' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
    ],
    image: '/950.webp',
  },
  {
    id: 'amrut-gud-450gm',
    name: 'Amrut Gud — 450gm Block',
    category: 'jaggery',
    tagline: 'Compact 450gm single-use jaggery',
    description: 'Our smaller 450gm jaggery block — ideal for smaller households, quick purchases, and trying Amrut Gud for the first time.',
    packSizes: ['450 gm'],
    benefits: [
      { id: 'co', label: 'Compact Size', icon: 'zap' },
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
    ],
    image: '/450.webp',
  },
  {
    id: 'amrut-gud-combo',
    name: 'Amrut Gud — Family Combo',
    category: 'jaggery',
    tagline: '950gm + 450gm blocks together',
    description: 'Both sizes of Amrut Gud in one shot — the 950gm for regular use at home, the 450gm to take to the office or give to loved ones.',
    packSizes: ['450 gm', '950 gm'],
    benefits: [
      { id: 'va', label: 'Value Combo', icon: 'seedling' },
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
    ],
    image: '/two guds.webp',
  },
  {
    id: 'amrut-gud-lifestyle-orange',
    name: 'Amrut Gud — Orange Jaggery Pieces',
    category: 'jaggery',
    tagline: 'Orange jaggery with bowl of cone pieces',
    description: 'Beautiful orange-tinted jaggery — the first boil gives it this warm colour. Serve the cone pieces with chai, or use the block for your dal, sabzi, and sweets.',
    packSizes: ['950 gm block', 'Cone pieces 250gm'],
    benefits: [
      { id: 'fb', label: 'First Boil', icon: 'flame' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
      { id: 'sw', label: 'Sweet & Rich', icon: 'heart' },
    ],
    image: '/gud product1.webp',
  },
  {
    id: 'amrut-gud-lifestyle-dark',
    name: 'Amrut Gud — Dark Jaggery Pieces',
    category: 'jaggery',
    tagline: 'Dark jaggery with cone pieces in bowl',
    description: 'Darker, more caramelised jaggery — the flavour your grandmother used. Crumbled into moong dal, melted into gud-wal chai, or rolled into til laddoos.',
    packSizes: ['950 gm block', 'Cone pieces 250gm'],
    benefits: [
      { id: 'dc', label: 'Deep Caramel', icon: 'flame' },
      { id: 'cf', label: 'No Chemicals', icon: 'shield' },
      { id: 'mi', label: 'Mineral Rich', icon: 'seedling' },
    ],
    image: '/gud product2.webp',
  },
  {
    id: 'amrut-gud-lump-500gm',
    name: 'Amrut Gud Lump — 500gm',
    category: 'jaggery',
    tagline: 'Perfect 500gm single-block jaggery',
    description: 'The 500gm Amrut Gud Lump. Half-kilo of pure, chemical-free traditional jaggery — the right size for a month of dal, chai, and sweet treats.',
    packSizes: ['500 gm'],
    benefits: [
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'na', label: '100% Natural', icon: 'leaf' },
      { id: 'ps', label: 'Perfect Size', icon: 'zap' },
    ],
    image: '/gud.webp',
  },
  {
    id: 'amrut-gud-lump-900gm',
    name: 'Amrut Gud Lump — 900gm',
    category: 'jaggery',
    tagline: 'Family-size 900gm traditional gud block',
    description: 'The 900gm family pack of Amrut Gud Lump. Traditional, first-boil jaggery block for households that need that extra bit of natural sweetness every day.',
    packSizes: ['900 gm'],
    benefits: [
      { id: 'cf', label: 'Zero Chemicals', icon: 'shield' },
      { id: 'fm', label: 'Family Pack', icon: 'heart' },
      { id: 'na', label: '100% Pure Gud', icon: 'leaf' },
    ],
    image: '/950.webp',
  },
  {
    id: 'amrut-jaggery-cubes',
    name: 'Amrut Gud Cubes — 500gm',
    category: 'jaggery',
    tagline: 'Premium cube jaggery in reusable jar',
    description: 'Easy-to-store 500gm jar of Amrut Gud Cubes. Pop a cube into your chai, drop into dal, or snack them straight — a 21st-century upgrade to traditional gud.',
    packSizes: ['500 gm'],
    benefits: [
      { id: 'cf', label: 'Chemical Free', icon: 'shield' },
      { id: 'ib', label: 'Immunity Booster', icon: 'heart' },
      { id: 'ej', label: 'Easy Jar Pack', icon: 'zap' },
    ],
    image: '/MYC(3).webp',
  },
  {
    id: 'amrut-brown-sugar-1kg',
    name: 'Amrut Brown Sugar 1kg',
    category: 'jaggery',
    tagline: 'Soft brown sugar — caramel sweetness',
    description: 'Amrut Brown Sugar — soft, moist, caramelised sugar for baking, desserts, and warm beverages. Adds that rich golden-brown taste to your cakes, cookies, and masala chai.',
    packSizes: ['1 kg'],
    benefits: [
      { id: 'cs', label: 'Caramel Sweetness', icon: 'flame' },
      { id: 'mo', label: 'Moist & Soft', icon: 'droplet' },
      { id: 'bm', label: 'Baker\u2019s Must', icon: 'sparkles' },
    ],
    image: '/sugar 1 kg.webp',
  },

  // ===== PULSES (new) =====
  {
    id: 'amrut-toor-dal',
    name: 'Amrut Farms Toor Dal',
    category: 'pulses',
    tagline: 'Red toor dal — select farm source',
    description: 'Premium red toor dal (toor daal) from Amrut Farms. No artificial colours, no preservatives. The dal your Sunday aratik needs.',
    packSizes: ['500 gm', '1 kg', '2 kg', '5 kg'],
    benefits: [
      { id: 'sf', label: 'From Select Farms', icon: 'leaf' },
      { id: 'nc', label: 'No Artificial Colours', icon: 'sparkles' },
      { id: 'np', label: 'No Preservatives', icon: 'shield' },
    ],
    image: '/toor dal.webp',
  },
  {
    id: 'amrut-chana-dal',
    name: 'Amrut Farms Chana Dal',
    category: 'pulses',
    tagline: 'Bright yellow chana dal',
    description: 'Sun-yellow chana dal (chana daal) — perfect for dal, pakoras, chana dal halwa, and your everyday tadka. Cleanly milled and uniformly split.',
    packSizes: ['500 gm', '1 kg', '2 kg', '5 kg'],
    benefits: [
      { id: 'hp', label: 'High Protein', icon: 'seedling' },
      { id: 'nc', label: 'No Artificial Colours', icon: 'sparkles' },
      { id: 'np', label: 'No Preservatives', icon: 'shield' },
    ],
    image: '/CHANA.webp',
  },
  {
    id: 'amrut-moong-dal',
    name: 'Amrut Farms Moong Dal',
    category: 'pulses',
    tagline: 'Green-chhilka moong dal — healthy & light',
    description: 'Moong dal (moong daal, green chilka) with its green skin intact — the lightest, most digestible dal. Great for khichadi, dal dhokli, and post-fast meals.',
    packSizes: ['500 gm', '1 kg', '2 kg'],
    benefits: [
      { id: 'li', label: 'Light & Easy', icon: 'droplet' },
      { id: 'hp', label: 'High Protein', icon: 'seedling' },
      { id: 'fs', label: 'Farm Sourced', icon: 'leaf' },
    ],
    image: '/MOONG.webp',
  },
  {
    id: 'amrut-urad-dal',
    name: 'Amrut Farms Urad Dal',
    category: 'pulses',
    tagline: 'White split urad — for idli, dosa, vada',
    description: 'Clean, white split urad dal (urad daal) — your idli/dosa batter starts here. Soaks and grinds smoothly every single time.',
    packSizes: ['1 kg', '2 kg'],
    benefits: [
      { id: 'cr', label: 'Clean & White', icon: 'sparkles' },
      { id: 'sm', label: 'Smooth Grinding', icon: 'zap' },
      { id: 'sf', label: 'Select Farms', icon: 'leaf' },
    ],
    image: '/URAD.webp',
  },
  {
    id: 'amrut-pulses-family',
    name: 'Amrut Farms — Pulses Range',
    category: 'pulses',
    tagline: 'Toor · Moong · Urad · Chana — dal for every day',
    description: 'All four Amrut Farms dals in one beautiful range. Because a Maharashtrian home runs on dal — and Amrut Farms brings you clean, select-sourced every day.',
    packSizes: ['1 kg each', 'Combo packs'],
    benefits: [
      { id: 'np', label: 'No Preservatives', icon: 'shield' },
      { id: 'nc', label: 'No Artificial Colours', icon: 'sparkles' },
      { id: 'fs', label: 'From Select Farms', icon: 'leaf' },
    ],
    image: '/A pulses.webp',
  },

  // ===== GHEE =====
  {
    id: 'amrut-desi-ghee-500gm',
    name: 'Amrut Desi Cow Ghee — 500gm',
    category: 'ghee',
    tagline: '500gm pure ghee from grass-fed desi cows',
    description: 'Traditional, slow-cultured ghee churned from the milk of grass-fed desi cows. The 500gm pack — aromatic, golden, and rich. The taste of tradition in every spoonful.',
    packSizes: ['500 gm'],
    benefits: [
      { id: 'gc', label: 'Grass-Fed Cows', icon: 'leaf' },
      { id: 'tra', label: 'Traditional Churned', icon: 'flame' },
      { id: 'add', label: 'No Additives', icon: 'shield' },
    ],
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Golden%20pure%20ghee%20pouring%20into%20traditional%20copper%20bowl%20with%20diya%20lamp%20and%20mango%20leaves%20warm%20festive%20lighting%20studio%20photography&image_size=square_hd',
  },
  {
    id: 'amrut-desi-ghee-1kg',
    name: 'Amrut Desi Cow Ghee — 1kg',
    category: 'ghee',
    tagline: '1kg family pack — pure golden ghee',
    description: 'The 1kg family pack of Amrut Desi Cow Ghee. Slow-cultured, traditionally churned ghee from grass-fed desi cows. For parathas, dal tadkas, mithai, and prasad — the taste your family loves.',
    packSizes: ['1 kg'],
    benefits: [
      { id: 'gc', label: 'Grass-Fed Desi Cows', icon: 'leaf' },
      { id: 'tra', label: 'Traditional Bilona Churned', icon: 'flame' },
      { id: 'add', label: 'Zero Additives', icon: 'shield' },
    ],
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Golden%20pure%20ghee%20pouring%20into%20traditional%20copper%20bowl%20with%20diya%20lamp%20and%20mango%20leaves%20warm%20festive%20lighting%20studio%20photography&image_size=square_hd',
  },
  {
    id: 'amrut-ghee-family',
    name: 'Amrut Desi Cow Ghee — Range',
    category: 'ghee',
    tagline: '500gm · 1kg — the golden shelf',
    description: 'The complete Amrut Desi Cow Ghee range. 500gm for singles and small households, 1kg for families who cook with love every day. Pure, golden, traditional ghee.',
    packSizes: ['500 gm', '1 kg'],
    benefits: [
      { id: 'gc', label: 'Grass-Fed Cows', icon: 'leaf' },
      { id: 'tra', label: 'Traditional Churned', icon: 'flame' },
      { id: 'add', label: 'Pure & Unsalted', icon: 'shield' },
    ],
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Clear%20glass%20jar%20of%20pure%20ghee%20with%20brass%20lid%20on%20stone%20surface%20with%20rotis%20and%20curry%20bowl%20soft%20lighting%20studio%20shot&image_size=square_hd',
  },

];

export function getProductsByCategory(category: ProductCategory | 'all'): Product[] {
  if (category === 'all') return products;
  return products.filter((p) => p.category === category);
}

export function getCategoryInfo(id: ProductCategory): CategoryInfo | undefined {
  return categories.find((c) => c.id === id);
}
