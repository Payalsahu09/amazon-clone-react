import type { Product } from './types'

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/600`

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'EchoWave Smart Speaker (2nd Gen) with Alexa',
    price: 49.99,
    rating: 4.6,
    ratingCount: 48321,
    category: 'Electronics',
    imageUrl: img('echowave'),
    description:
      'Room-filling sound with a compact design. Stream music, control smart home devices, and get help hands-free with Alexa.',
  },
  {
    id: 'p2',
    title: 'AeroFit Wireless Noise-Canceling Headphones',
    price: 129.0,
    rating: 4.4,
    ratingCount: 15902,
    category: 'Electronics',
    imageUrl: img('aerofit'),
    description:
      'Active noise cancellation, 40-hour battery, and crystal-clear calls. Comfortable for all-day wear.',
  },
  {
    id: 'p3',
    title: 'Everyday Essentials Cotton T-Shirt (Pack of 3)',
    price: 24.99,
    rating: 4.2,
    ratingCount: 9981,
    category: 'Fashion',
    imageUrl: img('cottontee'),
    description:
      'Soft, breathable cotton tees built for daily comfort. Classic fit with reinforced stitching.',
  },
  {
    id: 'p4',
    title: 'Stainless Steel Insulated Water Bottle, 1L',
    price: 19.95,
    rating: 4.7,
    ratingCount: 27443,
    category: 'Home',
    imageUrl: img('bottle1l'),
    description:
      'Double-wall insulation keeps drinks cold for 24 hours or hot for 12. Leakproof cap and easy-carry handle.',
  },
  {
    id: 'p5',
    title: 'The Pragmatic Programmer (20th Anniversary Edition)',
    price: 32.5,
    rating: 4.9,
    ratingCount: 32110,
    category: 'Books',
    imageUrl: img('pragprog'),
    description:
      'A modern classic on becoming a better developer. Practical strategies for coding, testing, and long-term growth.',
  },
  {
    id: 'p6',
    title: 'GlowUp Vitamin C Serum (30ml)',
    price: 18.75,
    rating: 4.3,
    ratingCount: 6123,
    category: 'Beauty',
    imageUrl: img('vitcserum'),
    description:
      'Brightens and evens skin tone with stabilized Vitamin C. Lightweight, fast-absorbing formula for daily use.',
  },
  {
    id: 'p7',
    title: 'Deal Day: 4K Streaming Stick with Voice Remote',
    price: 29.99,
    rating: 4.5,
    ratingCount: 41005,
    category: "Today's Deals",
    imageUrl: img('streamstick'),
    description:
      'Stream your favorites in crisp 4K. Quick setup, fast menus, and voice search for easy discovery.',
  },
  {
    id: 'p8',
    title: 'Modern Desk Lamp with 3 Color Modes',
    price: 22.0,
    rating: 4.1,
    ratingCount: 4510,
    category: 'Home',
    imageUrl: img('desklamp'),
    description:
      'Adjustable brightness and 3 color temperatures. Eye-care LED light with touch controls and USB power.',
  },
]


