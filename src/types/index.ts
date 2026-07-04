export interface ProductSize {
  label: string;
  description: string;
  priceModifier: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  galleryUrls: string[];
  basePrice: number;
  sizes: ProductSize[];
  flavors: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productName: string;
  imageUrl: string;
  size: ProductSize;
  flavor: string;
  quantity: number;
  unitPrice: number;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export interface CheckoutDetails {
  customerName: string;
  email: string;
  phone: string;
  fulfillmentMethod: FulfillmentMethod;
  deliveryAddress?: string;
  fulfillmentDate: string;
  notes?: string;
}

export interface PlacedOrder extends CheckoutDetails {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  createdAt: string;
}
