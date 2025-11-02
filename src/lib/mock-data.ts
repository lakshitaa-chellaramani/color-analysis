export interface ColorSeason {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  celebrities: string[];
}

export interface ColorPalette {
  id: string;
  name: string;
  hex: string;
  rgb: string;
  pantone: string;
  category: 'neutral' | 'accent' | 'metallic' | 'white' | 'power' | 'caution';
  placement: string;
  season: string;
}

export interface AnalysisResult {
  season: string;
  subSeason: string;
  undertone: string;
  depth: string;
  clarity: string;
  contrast: string;
  confidence: number;
}

export interface WardrobeItem {
  id: string;
  name: string;
  color: string;
  hex: string;
  category: string;
  image: string;
  compatibility: 'perfect' | 'good' | 'avoid';
  stylingTips?: string;
}

export interface MakeupProduct {
  id: string;
  category: string;
  name: string;
  shade: string;
  hex: string;
  brand: string;
  image: string;
  description: string;
}

export interface OccasionOutfit {
  id: string;
  occasion: string;
  mood: string;
  colors: string[];
  description: string;
  accessories: string;
}

// Color Seasons Data
export const colorSeasons: ColorSeason[] = [
  {
    id: 'spring-light',
    name: 'Light Spring',
    description: 'Light, warm, and clear. Your coloring is delicate with a warm, golden undertone.',
    characteristics: [
      'Light to medium blonde or light brown hair',
      'Blue, green, or light brown eyes',
      'Warm, peachy skin tone',
      'Low to medium contrast'
    ],
    celebrities: ['Blake Lively', 'Gwyneth Paltrow', 'Taylor Swift']
  },
  {
    id: 'spring-warm',
    name: 'Warm Spring',
    description: 'Warm and vibrant with golden undertones throughout.',
    characteristics: [
      'Golden blonde to warm brown hair',
      'Warm eye colors with golden flecks',
      'Warm, golden skin undertones',
      'Medium contrast'
    ],
    celebrities: ['Amy Adams', 'Julianne Moore', 'Emma Stone']
  },
  {
    id: 'summer-light',
    name: 'Light Summer',
    description: 'Cool, soft, and light with delicate coloring.',
    characteristics: [
      'Ash blonde to light brown hair',
      'Blue, gray, or soft hazel eyes',
      'Cool, pink undertones',
      'Low contrast'
    ],
    celebrities: ['Naomi Watts', 'Cate Blanchett', 'Michelle Williams']
  },
  {
    id: 'autumn-soft',
    name: 'Soft Autumn',
    description: 'Muted and warm with soft, earthy coloring.',
    characteristics: [
      'Soft brown to auburn hair',
      'Hazel, green, or soft brown eyes',
      'Neutral to warm undertones',
      'Low to medium contrast'
    ],
    celebrities: ['Drew Barrymore', 'Jennifer Aniston', 'Gisele Bündchen']
  },
  {
    id: 'winter-deep',
    name: 'Deep Winter',
    description: 'Deep, cool, and high contrast with striking features.',
    characteristics: [
      'Dark brown to black hair',
      'Dark brown or black eyes',
      'Cool undertones',
      'High contrast'
    ],
    celebrities: ['Megan Fox', 'Sandra Bullock', 'Eva Longoria']
  }
]

// Color Palettes
export const colorPalettes: Record<string, ColorPalette[]> = {
  'spring-warm': [
    { id: '1', name: 'Coral Pink', hex: '#FF6F61', rgb: '255, 111, 97', pantone: 'Living Coral', category: 'accent', placement: 'Close to face', season: 'spring-warm' },
    { id: '2', name: 'Peach', hex: '#FFDAB9', rgb: '255, 218, 185', pantone: 'Peach Pink', category: 'neutral', placement: 'Anywhere', season: 'spring-warm' },
    { id: '3', name: 'Warm Camel', hex: '#C19A6B', rgb: '193, 154, 107', pantone: 'Warm Taupe', category: 'neutral', placement: 'Anywhere', season: 'spring-warm' },
    { id: '4', name: 'Golden Yellow', hex: '#FFD700', rgb: '255, 215, 0', pantone: 'Lemon Chrome', category: 'accent', placement: 'Close to face', season: 'spring-warm' },
    { id: '5', name: 'Turquoise', hex: '#40E0D0', rgb: '64, 224, 208', pantone: 'Turquoise', category: 'accent', placement: 'Close to face', season: 'spring-warm' },
    { id: '6', name: 'Warm Red', hex: '#DC143C', rgb: '220, 20, 60', pantone: 'True Red', category: 'power', placement: 'Close to face', season: 'spring-warm' },
    { id: '7', name: 'Gold', hex: '#FFD700', rgb: '255, 215, 0', pantone: 'Gold', category: 'metallic', placement: 'Jewelry', season: 'spring-warm' },
    { id: '8', name: 'Ivory', hex: '#FFFFF0', rgb: '255, 255, 240', pantone: 'Cream', category: 'white', placement: 'Anywhere', season: 'spring-warm' }
  ],
  'winter-deep': [
    { id: '9', name: 'True Red', hex: '#FF0000', rgb: '255, 0, 0', pantone: 'True Red', category: 'power', placement: 'Close to face', season: 'winter-deep' },
    { id: '10', name: 'Icy Blue', hex: '#B0E0E6', rgb: '176, 224, 230', pantone: 'Crystal Blue', category: 'accent', placement: 'Close to face', season: 'winter-deep' },
    { id: '11', name: 'Charcoal', hex: '#36454F', rgb: '54, 69, 79', pantone: 'Dark Shadow', category: 'neutral', placement: 'Anywhere', season: 'winter-deep' },
    { id: '12', name: 'Emerald Green', hex: '#50C878', rgb: '80, 200, 120', pantone: 'Emerald', category: 'accent', placement: 'Close to face', season: 'winter-deep' },
    { id: '13', name: 'Royal Purple', hex: '#7851A9', rgb: '120, 81, 169', pantone: 'Royal Purple', category: 'power', placement: 'Close to face', season: 'winter-deep' },
    { id: '14', name: 'Hot Pink', hex: '#FF69B4', rgb: '255, 105, 180', pantone: 'Hot Pink', category: 'accent', placement: 'Close to face', season: 'winter-deep' },
    { id: '15', name: 'Silver', hex: '#C0C0C0', rgb: '192, 192, 192', pantone: 'Silver', category: 'metallic', placement: 'Jewelry', season: 'winter-deep' },
    { id: '16', name: 'Pure White', hex: '#FFFFFF', rgb: '255, 255, 255', pantone: 'Bright White', category: 'white', placement: 'Anywhere', season: 'winter-deep' }
  ]
}

// Mock Analysis Result
export const mockAnalysisResult: AnalysisResult = {
  season: 'Warm Spring',
  subSeason: 'Light Spring',
  undertone: 'Warm (Golden/Yellow)',
  depth: 'Light to Medium',
  clarity: 'Clear and Bright',
  contrast: 'Medium',
  confidence: 94
}

// Wardrobe Items
export const wardrobeItems: WardrobeItem[] = [
  {
    id: '1',
    name: 'Coral Blouse',
    color: 'Coral Pink',
    hex: '#FF6F61',
    category: 'tops',
    image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?w=400',
    compatibility: 'perfect'
  },
  {
    id: '2',
    name: 'Navy Blazer',
    color: 'Navy Blue',
    hex: '#000080',
    category: 'outerwear',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
    compatibility: 'avoid',
    stylingTips: 'Too cool and dark. Try a warm camel blazer instead.'
  },
  {
    id: '3',
    name: 'Peach Sundress',
    color: 'Peach',
    hex: '#FFDAB9',
    category: 'dresses',
    image: 'https://images.unsplash.com/photo-1612166261145-a9be68b8b76c?w=400',
    compatibility: 'perfect'
  },
  {
    id: '4',
    name: 'Black Pants',
    color: 'Black',
    hex: '#000000',
    category: 'bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
    compatibility: 'good',
    stylingTips: 'Wear away from face. Pair with a warm-toned top.'
  }
]

// Makeup Products
export const makeupProducts: MakeupProduct[] = [
  {
    id: '1',
    category: 'Foundation',
    name: 'Luminous Foundation',
    shade: 'Golden Beige',
    hex: '#F5DEB3',
    brand: 'ColorMatch Pro',
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=300',
    description: 'Perfect golden undertone match for warm spring skin'
  },
  {
    id: '2',
    category: 'Lipstick',
    name: 'Coral Kiss',
    shade: 'Warm Coral',
    hex: '#FF7F50',
    brand: 'LipLuxe',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300',
    description: 'Your power color for maximum impact'
  },
  {
    id: '3',
    category: 'Eyeshadow',
    name: 'Golden Hour Palette',
    shade: 'Warm Browns & Golds',
    hex: '#D4AF37',
    brand: 'EyeArt',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300',
    description: 'Enhances eye color with warm, flattering tones'
  },
  {
    id: '4',
    category: 'Blush',
    name: 'Peachy Glow',
    shade: 'Warm Peach',
    hex: '#FFDAB9',
    brand: 'BlushBar',
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=300',
    description: 'Natural flush that complements warm undertones'
  }
]

// Occasion Outfits
export const occasionOutfits: OccasionOutfit[] = [
  {
    id: '1',
    occasion: 'Job Interview',
    mood: 'Confident & Professional',
    colors: ['#C19A6B', '#FFFFFF', '#FFD700'],
    description: 'Warm camel blazer with ivory blouse and gold accessories. Projects authority while staying true to your warm palette.',
    accessories: 'Gold jewelry, nude heels, structured bag'
  },
  {
    id: '2',
    occasion: 'First Date',
    mood: 'Romantic & Approachable',
    colors: ['#FF6F61', '#FFDAB9', '#FFD700'],
    description: 'Coral dress with peach accessories. Warm and inviting colors that bring out your natural glow.',
    accessories: 'Gold jewelry, nude sandals, small clutch'
  },
  {
    id: '3',
    occasion: 'Wedding Guest',
    mood: 'Elegant & Festive',
    colors: ['#40E0D0', '#FFD700', '#FFFFFF'],
    description: 'Turquoise gown with gold accessories. Show-stopping yet elegant within your color palette.',
    accessories: 'Statement gold jewelry, metallic heels'
  },
  {
    id: '4',
    occasion: 'Casual Brunch',
    mood: 'Relaxed & Chic',
    colors: ['#FFDAB9', '#C19A6B', '#FFFFFF'],
    description: 'Peach top with warm camel pants and ivory sneakers. Effortlessly stylish in your best neutrals.',
    accessories: 'Minimal gold jewelry, crossbody bag'
  },
  {
    id: '5',
    occasion: 'Business Presentation',
    mood: 'Authoritative & Polished',
    colors: ['#DC143C', '#36454F', '#FFD700'],
    description: 'Warm red blazer over neutral base. Commands attention while maintaining professionalism.',
    accessories: 'Gold watch, classic pumps, leather portfolio'
  }
]

// Hair Color Recommendations
export const hairColorRecommendations = {
  current: 'Medium Brown',
  recommendations: [
    {
      name: 'Golden Blonde',
      hex: '#F4E4C1',
      description: 'Adds warmth and brightness. Perfect for spring types.',
      maintenance: 'Medium - requires regular toning'
    },
    {
      name: 'Honey Highlights',
      hex: '#E6B85C',
      description: 'Subtle dimension that enhances your natural warmth.',
      maintenance: 'Low - grows out naturally'
    },
    {
      name: 'Warm Auburn',
      hex: '#A52A2A',
      description: 'Rich, warm tones that complement your undertones.',
      maintenance: 'High - fades quickly'
    },
    {
      name: 'Caramel Balayage',
      hex: '#C68E52',
      description: 'Sun-kissed warmth with natural-looking dimension.',
      maintenance: 'Low - very natural grow-out'
    }
  ],
  avoid: [
    {
      name: 'Ash Blonde',
      reason: 'Too cool-toned, will clash with warm undertones'
    },
    {
      name: 'Jet Black',
      reason: 'Too harsh, creates unflattering contrast'
    },
    {
      name: 'Cool Burgundy',
      reason: 'Cool red tones will make you look washed out'
    }
  ]
}

// Shopping Items
export const shoppingItems = [
  {
    id: '1',
    name: 'Coral Summer Dress',
    brand: 'StyleCo',
    price: 89.99,
    color: 'Coral',
    hex: '#FF6F61',
    rating: 'perfect',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    alternativeColors: ['Peach', 'Golden Yellow']
  },
  {
    id: '2',
    name: 'Classic White Shirt',
    brand: 'Essentials',
    price: 59.99,
    color: 'Ivory',
    hex: '#FFFFF0',
    rating: 'perfect',
    image: 'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400',
    alternativeColors: ['Cream', 'Off-White']
  }
]

// Virtual Draping Colors
export const drapingColors = {
  harmonious: [
    { name: 'Coral', hex: '#FF6F61', effect: 'Brightens complexion, brings out natural glow' },
    { name: 'Peach', hex: '#FFDAB9', effect: 'Softens features, creates warmth' },
    { name: 'Golden Yellow', hex: '#FFD700', effect: 'Illuminates face, enhances warmth' },
    { name: 'Warm Camel', hex: '#C19A6B', effect: 'Creates harmony, very flattering' }
  ],
  discordant: [
    { name: 'Cool Pink', hex: '#FFC0CB', effect: 'Makes you look washed out, competes with undertones' },
    { name: 'Icy Blue', hex: '#B0E0E6', effect: 'Creates harsh contrast, too cool' },
    { name: 'Black', hex: '#000000', effect: 'Too severe, drains color from face' },
    { name: 'Silver Gray', hex: '#C0C0C0', effect: 'Makes skin look sallow' }
  ]
}

// Fabric Recommendations
export const fabricRecommendations = {
  bestTextures: [
    { name: 'Crisp Cotton', description: 'Perfect for your clear coloring' },
    { name: 'Silk Charmeuse', description: 'Adds elegant sheen without overwhelming' },
    { name: 'Lightweight Wool', description: 'Structured yet soft' },
    { name: 'Linen', description: 'Casual and naturally warm-toned' }
  ],
  avoid: [
    { name: 'Heavy Velvet', reason: 'Too muted for clear coloring' },
    { name: 'Overly Distressed Fabrics', reason: 'Conflicts with bright, clear aesthetic' }
  ],
  patterns: {
    recommended: ['Bold florals', 'Geometric prints', 'Color blocking', 'Medium-scale patterns'],
    avoid: ['Muddy prints', 'Overly muted patterns', 'Too-tiny prints']
  }
}

// Education Content
export const educationModules = [
  {
    id: '1',
    title: 'Understanding Undertones',
    duration: '5 min',
    topics: ['Vein test', 'Jewelry test', 'White fabric test', 'How undertones affect color choices']
  },
  {
    id: '2',
    title: 'Color Theory Basics',
    duration: '8 min',
    topics: ['Color wheel', 'Warm vs cool colors', 'Complementary colors', 'Color harmony']
  },
  {
    id: '3',
    title: 'Mastering Contrast',
    duration: '6 min',
    topics: ['High vs low contrast', 'Matching makeup intensity', 'Pattern scale', 'Color blocking']
  }
]
