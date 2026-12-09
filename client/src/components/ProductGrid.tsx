import type { Product } from '../types/product';
import ProductCard from './ProductCard';
export default function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return <div className="empty">No products found. Try another search or category.</div>;
  return <div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p} />)}</div>;
}
