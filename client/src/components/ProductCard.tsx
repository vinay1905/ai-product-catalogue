import { Link } from 'react-router-dom';
import type { Product } from '../types/product';
export default function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link to={`/products/${product.id}`} className="product-image"><img src={product.image} alt={product.title} loading="lazy" /></Link>
    <div className="product-info"><p className="eyebrow">{product.category}</p><h3><Link to={`/products/${product.id}`}>{product.title}</Link></h3>
      {product.rating && <p className="rating">★ {product.rating.rate.toFixed(1)} <span>({product.rating.count} reviews)</span></p>}
      <div className="card-bottom"><strong>${product.price.toFixed(2)}</strong><Link className="text-link" to={`/products/${product.id}`}>View details →</Link></div>
    </div>
  </article>;
}
