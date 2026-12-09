import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types/product';
import { productService } from '../services/productService';
import EnquiryForm from '../components/EnquiryForm';
export default function ProductDetailsPage() {
  const { id = '' } = useParams();
  const [product,setProduct] = useState<Product|null>(null);
  const [error,setError] = useState('');
  useEffect(()=>{productService.byId(Number(id)).then(setProduct).catch(()=>setError('Product not found or unavailable.'));},[id]);
  if(error) return <main className="container section"><p className="error">{error}</p><Link to="/">Return home</Link></main>;
  if(!product) return <main className="container section">Loading product…</main>;
  return <main className="container section"><Link className="back" to="/">← Back to catalogue</Link><div className="detail-layout">
    <div className="detail-image"><img src={product.image} alt={product.title}/></div>
    <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.title}</h1>{product.rating && <p className="rating">★ {product.rating.rate} <span>({product.rating.count} reviews)</span></p>}<p className="detail-price">${product.price.toFixed(2)}</p><p className="description">{product.description}</p>
      <div className="enquiry-panel"><h2>Interested in this product?</h2><p>Leave your details and our team will get in touch.</p><EnquiryForm product={product}/></div>
    </div></div></main>;
}
