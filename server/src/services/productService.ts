import type { Product, ProductProvider } from '../types/product.js';
import { config } from '../config.js';

export class ProductService {
  constructor(private provider: ProductProvider) {}
  async all(options: { search?: string; category?: string } = {}): Promise<Product[]> {
    let products = await this.provider.getAll();
    if (options.category) products = products.filter(p => p.category.toLowerCase() === options.category!.toLowerCase());
    if (options.search) {
      const term = options.search.toLowerCase().trim();
      products = products.filter(p => [p.title,p.description,p.category].some(v => v.toLowerCase().includes(term)));
    }
    return products;
  }
  async featured(): Promise<Product[]> {
    const all = await this.provider.getAll();
    const selected = config.featuredProductIds.length
      ? config.featuredProductIds.map(id => all.find(p => p.id === id)).filter((p): p is Product => Boolean(p))
      : all.slice(0,5);
    return selected.slice(0,5).map(p => ({...p, featured:true}));
  }
  async byId(id: number) { return this.provider.getById(id); }
  categories() { return this.provider.getCategories(); }
}
