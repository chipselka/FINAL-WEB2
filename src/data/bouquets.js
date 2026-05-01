// Full bouquet compositions — Unsplash free-to-use photography (no people, flowers only)
export const BOUQUETS = [
  {
    id: 1,
    name: 'The Lali Classic',
    mood: 'Timeless',
    occasion: 'Love',
    price: 85,
    description: 'Our signature arrangement — deep burgundy roses, soft ivory blooms, and trailing eucalyptus. A composition that speaks before words do.',
    flowers: ['Rose', 'Eucalyptus', "Baby's Breath"],
    // deep red roses with eucalyptus close-up — no people
    img: 'https://images.pexels.com/photos/15126815/pexels-photo-15126815.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
    filters: ['romantic', 'burgundy', 'gift'],
  },
  {
    id: 2,
    name: 'Burgundy Muse',
    mood: 'Passionate',
    occasion: 'Love',
    price: 95,
    description: 'Deep, dramatic, unforgettable. Anemones and dark roses arranged in a statement composition for moments that deserve to be remembered.',
    flowers: ['Anemone', 'Rose', 'Ranunculus'],
    // anemones and dark flowers on black background — dramatic, no people
    img: 'https://images.pexels.com/photos/17498111/pexels-photo-17498111.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
    filters: ['romantic', 'burgundy', 'bold'],
  },
  {
    id: 3,
    name: 'Soft Ceremony',
    mood: 'Gentle',
    occasion: 'Celebration',
    price: 75,
    description: "Blush peonies, white ranunculus, and delicate baby's breath. A gentle celebration in bloom.",
    flowers: ['Peony', 'Ranunculus', "Baby's Breath"],
    // pink peonies and baby's breath arrangement — no people
    img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&h=800',
    filters: ['minimal', 'cream', 'celebration'],
  },
  {
    id: 4,
    name: 'Morning Atelier',
    mood: 'Fresh',
    occasion: 'Just Because',
    price: 65,
    description: 'Soft tulips and eucalyptus in morning light. Effortless, seasonal, and crafted to brighten any space.',
    flowers: ['Tulip', 'Eucalyptus', 'Lily'],
    // assorted color tulip bouquet — no people
    img: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=600&h=800',
    filters: ['minimal', 'seasonal', 'home-decor'],
  },
  {
    id: 5,
    name: 'Velvet Garden',
    mood: 'Opulent',
    occasion: 'Birthday',
    price: 110,
    description: 'A lush arrangement of hydrangeas, orchids, and garden roses. Rich, full, and unapologetically opulent.',
    flowers: ['Hydrangea', 'Orchid', 'Rose'],
    // vibrant colorful floral arrangement — no people
    img: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=600&h=800',
    filters: ['bold', 'gift', 'celebration'],
  },
  {
    id: 6,
    name: 'Ivory Bloom',
    mood: 'Pure',
    occasion: 'Minimal',
    price: 70,
    description: 'All-white lily, ivory ranunculus, and silver eucalyptus. A clean, editorial composition for minimalist spaces.',
    flowers: ['Lily', 'Ranunculus', 'Eucalyptus'],
    // all-white flower bouquet — ivory, minimal, no people
    img: 'https://images.pexels.com/photos/8986709/pexels-photo-8986709.jpeg?auto=compress&cs=tinysrgb&w=600&h=800',
    filters: ['minimal', 'cream', 'home-decor'],
  },
];

export const OCCASIONS = [
  {
    id: 'birthday',
    name: 'Birthday',
    description: 'A composition as special as they are.',
    // pink peonies in ceramic vase — no people
    img: 'https://images.pexels.com/photos/17557218/pexels-photo-17557218.jpeg?auto=compress&cs=tinysrgb&w=500&h=600',
    filter: 'celebration',
  },
  {
    id: 'love',
    name: 'Love',
    description: 'Say it without saying it.',
    // red roses bouquet — romantic, no people
    img: 'https://images.unsplash.com/photo-1548094878-84ced0f6896d?auto=format&fit=crop&w=500&h=600',
    filter: 'romantic',
  },
  {
    id: 'justbecause',
    name: 'Just Because',
    description: 'Flowers need no occasion.',
    // tulips in a vase — fresh, no people
    img: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=500&h=600',
    filter: 'minimal',
  },
  {
    id: 'celebration',
    name: 'Celebration',
    description: 'Mark the moment beautifully.',
    // lush floral arrangement — no people
    img: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=500&h=600',
    filter: 'celebration',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Less, but perfectly composed.',
    // white roses with eucalyptus — minimal, no people
    img: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=500&h=600',
    filter: 'minimal',
  },
  {
    id: 'statement',
    name: 'Statement',
    description: 'For when you want to be remembered.',
    // dramatic dark rose arrangement — no people
    img: 'https://images.unsplash.com/photo-1524638431109-93d95c968f03?auto=format&fit=crop&w=500&h=600',
    filter: 'bold',
  },
];
