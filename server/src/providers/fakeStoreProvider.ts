import type { Product, ProductProvider } from '../types/product.js';
import { config } from '../config.js';

export class FakeStoreProvider implements ProductProvider {
  private async request<T>(path: string): Promise<T> {
    const response = await fetch(`${config.fakeStoreBaseUrl}${path}`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Product source returned ${response.status}`);
    return response.json() as Promise<T>;
  }
  getAll() { return this.request<Product[]>('/products'); }
  getById(id: number) { return this.request<Product | null>(`/products/${id}`); }
  getCategories() { return this.request<string[]>('/products/categories'); }
}
