import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types/product';
import { productService } from '../services/productService';
import ProductGrid from '../components/ProductGrid';
export default function CategoryPage() {
  const { category = '' } = useParams();
  const [products,setProducts] = useState<Product[]>([]);
  const [featured,setFeatured] = useState<Product[]>([]);
  const [error,setError] = useState('');
  useEffect(()=>{ Promise.all([productService.byCategory(category),productService.featured()]).then(([p,f])=>{setProducts(p);setFeatured(f.filter(x=>x.category===category));}).catch(()=>setError('Unable to load this category.')); },[category]);
  return <main className="container section"><Link className="back" to="/">← Back to catalogue</Link><p className="eyebrow">CATEGORY</p><h1 className="page-title">{category}</h1>{error && <p className="error">{error}</p>}
    {featured.length>0 && <><h2 className="subheading">Top rated picks</h2><ProductGrid products={featured}/></>}
    <h2 className="subheading">More in {category}</h2><ProductGrid products={products.filter(p=>!featured.some(f=>f.id===p.id))}/></main>;
}
