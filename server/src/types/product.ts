export interface Rating { rate: number; count: number }
export interface Product {
  id: number; title: string; price: number; description: string;
  category: string; image: string; rating?: Rating; featured?: boolean;
}
export interface ProductProvider {
  getAll(): Promise<Product[]>;
  getById(id: number): Promise<Product | null>;
  getCategories(): Promise<string[]>;
}
