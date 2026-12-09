import axios from 'axios';
import type { EnquiryInput, Product } from '../types/product';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api', timeout: 10000 });
export const productService = {
  async featured(): Promise<Product[]> { return (await api.get<Product[]>('/products/featured')).data; },
  async products(params?: { category?: string; search?: string }): Promise<Product[]> { return (await api.get<Product[]>('/products', { params })).data; },
  async categories(): Promise<string[]> { return (await api.get<string[]>('/products/categories')).data; },
  async byCategory(category: string): Promise<Product[]> { return (await api.get<Product[]>(`/products/categories/${encodeURIComponent(category)}`)).data; },
  async byId(id: number): Promise<Product> { return (await api.get<Product>(`/products/${id}`)).data; },
  async enquire(input: EnquiryInput): Promise<{ message: string }> { return (await api.post('/enquiries', input)).data; }
};
