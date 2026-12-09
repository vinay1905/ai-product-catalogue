import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { productService } from '../services/productService';

export default function Header() {
  const [term, setTerm] = useState('');
  const navigate = useNavigate();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (term.trim()) navigate(`/?search=${encodeURIComponent(term.trim())}`);
  }
  return <header className="header"><div className="header-inner">
    <Link className="brand" to="/">NORTHSTAR<span> / CATALOGUE</span></Link>
    <form className="search" onSubmit={submit}><input aria-label="Search products" value={term} onChange={e => setTerm(e.target.value)} placeholder="Search products..." /><button>Search</button></form>
    <nav><NavLink to="/">Home</NavLink></nav>
  </div></header>;
}
