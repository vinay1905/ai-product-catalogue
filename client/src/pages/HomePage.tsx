import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import type { Product } from '../types/product';
import { productService } from '../services/productService';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [results, setResults] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get('search') || '');
  const search = params.get('search') || '';
  useEffect(() => {
    Promise.all([productService.featured(), productService.categories()])
      .then(([f,c]) => { setFeatured(f); setCategories(c); })
      .catch(() => setError('Unable to load catalogue. Please check that the backend is running.'))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (search) productService.products({search}).then(setResults).catch(() => setError('Search failed.'));
  }, [search]);
  function doSearch() { setParams(term.trim() ? {search:term.trim()} : {}); }
  if (loading) return <main className="container"><p>Loading catalogue…</p></main>;
  return <main className="container">
    <section className="hero"><p className="eyebrow light">CURATED FOR EVERYDAY</p><h1>Find your next<br/>favourite thing.</h1><p>Thoughtful finds, all in one place.</p><SearchBar value={term} onChange={setTerm} onSubmit={doSearch}/></section>
    {error && <p className="error">{error}</p>}
    <section className="section"><div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>{search ? `Search results for “${search}”` : 'Featured products'}</h2></div>{search && <button className="secondary" onClick={()=>{setTerm('');setParams({});}}>Clear search</button>}</div>
      <ProductGrid products={search ? results : featured}/></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>Shop by category</h2></div></div><div className="category-list">{categories.map(c=><Link key={c} to={`/categories/${encodeURIComponent(c)}`}>{c}<span>↗</span></Link>)}</div></section>
  </main>;
}
