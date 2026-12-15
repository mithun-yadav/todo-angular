export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  stock: number;
  rating?: number;
  thumbnail: string;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type ProductPayload = Pick<
  Product,
  'title' | 'description' | 'price' | 'category' | 'stock'
>;
