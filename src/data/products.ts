import { Category, Product } from '../types';

export const categories: Category[] = [
  {
    id: 'custom-cakes',
    name: 'Custom Cakes',
    slug: 'custom-cakes',
    imageUrl: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    slug: 'cupcakes',
    imageUrl: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg',
  },
  {
    id: 'treats',
    name: 'Cake Pops & Treats',
    slug: 'treats',
    imageUrl: 'https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg',
  },
  {
    id: 'wedding-cakes',
    name: 'Wedding Cakes',
    slug: 'wedding-cakes',
    imageUrl: 'https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg',
  },
];

export const products: Product[] = [
  {
    id: 'rose-garden-celebration-cake',
    categoryId: 'custom-cakes',
    name: 'Rose Garden Celebration Cake',
    slug: 'rose-garden-celebration-cake',
    description:
      'A romantic buttercream cake hand-piped with cascading roses, perfect for birthdays and anniversaries. Every cake is baked fresh to order and finished by hand.',
    imageUrl: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
    galleryUrls: [
      'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
      'https://images.pexels.com/photos/2072181/pexels-photo-2072181.jpeg',
    ],
    basePrice: 55,
    sizes: [
      { label: '6"', description: 'Serves 8-10', priceModifier: 0 },
      { label: '8"', description: 'Serves 14-16', priceModifier: 25 },
      { label: '10"', description: 'Serves 22-25', priceModifier: 50 },
    ],
    flavors: ['Vanilla Bean', 'Chocolate Fudge', 'Red Velvet', 'Lemon'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    id: 'golden-drip-chocolate-cake',
    categoryId: 'custom-cakes',
    name: 'Golden Drip Chocolate Cake',
    slug: 'golden-drip-chocolate-cake',
    description:
      'Rich chocolate layers with a glossy caramel drip and delicate gold leaf accents. A showstopper for any celebration.',
    imageUrl: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    basePrice: 60,
    sizes: [
      { label: '6"', description: 'Serves 8-10', priceModifier: 0 },
      { label: '8"', description: 'Serves 14-16', priceModifier: 25 },
      { label: '10"', description: 'Serves 22-25', priceModifier: 50 },
    ],
    flavors: ['Chocolate Fudge', 'Salted Caramel', 'Chocolate Hazelnut'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    id: 'ombre-watercolor-cake',
    categoryId: 'custom-cakes',
    name: 'Ombre Watercolor Cake',
    slug: 'ombre-watercolor-cake',
    description: 'A hand-painted watercolor buttercream finish blending soft pastel tones, topped with fresh florals.',
    imageUrl: 'https://images.pexels.com/photos/1470168/pexels-photo-1470168.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/1470168/pexels-photo-1470168.jpeg'],
    basePrice: 65,
    sizes: [
      { label: '6"', description: 'Serves 8-10', priceModifier: 0 },
      { label: '8"', description: 'Serves 14-16', priceModifier: 25 },
    ],
    flavors: ['Vanilla Bean', 'Strawberry', 'Lemon'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    id: 'rustic-naked-cake',
    categoryId: 'custom-cakes',
    name: 'Rustic Naked Cake',
    slug: 'rustic-naked-cake',
    description: 'Lightly frosted layers finished with fresh seasonal fruit and flowers for a natural, elegant look.',
    imageUrl: 'https://images.pexels.com/photos/1998636/pexels-photo-1998636.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/1998636/pexels-photo-1998636.jpeg'],
    basePrice: 50,
    sizes: [
      { label: '6"', description: 'Serves 8-10', priceModifier: 0 },
      { label: '8"', description: 'Serves 14-16', priceModifier: 20 },
    ],
    flavors: ['Vanilla Bean', 'Carrot', 'Lemon'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    id: 'classic-vanilla-cupcakes',
    categoryId: 'cupcakes',
    name: 'Classic Vanilla Cupcakes',
    slug: 'classic-vanilla-cupcakes',
    description: 'Fluffy vanilla bean cupcakes topped with swirled buttercream. Sold by the half dozen or dozen.',
    imageUrl: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg'],
    basePrice: 28,
    sizes: [
      { label: 'Half Dozen', description: '6 cupcakes', priceModifier: 0 },
      { label: 'Dozen', description: '12 cupcakes', priceModifier: 22 },
    ],
    flavors: ['Vanilla Bean', 'Red Velvet', 'Chocolate'],
    isFeatured: true,
    isAvailable: true,
  },
  {
    id: 'salted-caramel-cupcakes',
    categoryId: 'cupcakes',
    name: 'Salted Caramel Cupcakes',
    slug: 'salted-caramel-cupcakes',
    description: 'Brown butter cupcakes filled with salted caramel and topped with a buttercream swirl and drizzle.',
    imageUrl: 'https://images.pexels.com/photos/1998639/pexels-photo-1998639.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/1998639/pexels-photo-1998639.jpeg'],
    basePrice: 32,
    sizes: [
      { label: 'Half Dozen', description: '6 cupcakes', priceModifier: 0 },
      { label: 'Dozen', description: '12 cupcakes', priceModifier: 26 },
    ],
    flavors: ['Salted Caramel'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    id: 'assorted-cake-pops',
    categoryId: 'treats',
    name: 'Assorted Cake Pops',
    slug: 'assorted-cake-pops',
    description: 'Bite-sized cake pops dipped in chocolate and decorated to match any theme or color palette.',
    imageUrl: 'https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg'],
    basePrice: 24,
    sizes: [
      { label: 'Dozen', description: '12 pops', priceModifier: 0 },
      { label: '2 Dozen', description: '24 pops', priceModifier: 22 },
    ],
    flavors: ['Chocolate', 'Vanilla', 'Red Velvet'],
    isFeatured: false,
    isAvailable: true,
  },
  {
    id: 'elegant-tiered-wedding-cake',
    categoryId: 'wedding-cakes',
    name: 'Elegant Tiered Wedding Cake',
    slug: 'elegant-tiered-wedding-cake',
    description:
      'A three-tier centerpiece cake finished with delicate sugar florals, fully customizable to your wedding colors and theme.',
    imageUrl: 'https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg',
    galleryUrls: ['https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg'],
    basePrice: 250,
    sizes: [
      { label: '3-Tier', description: 'Serves 40-50', priceModifier: 0 },
      { label: '4-Tier', description: 'Serves 70-80', priceModifier: 150 },
    ],
    flavors: ['Vanilla Bean', 'Chocolate Fudge', 'Red Velvet', 'Lemon'],
    isFeatured: true,
    isAvailable: true,
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug);

export const getCategoryBySlug = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug);
