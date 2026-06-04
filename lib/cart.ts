export type CartItem = {
  id: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  stock: number;
  quantity: number;
};

export const CART_KEY = 'perf-shop-cart';
