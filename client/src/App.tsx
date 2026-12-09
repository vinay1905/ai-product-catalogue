import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
export default function App() {
  return <BrowserRouter><Header/><Routes><Route path="/" element={<HomePage/>}/><Route path="/categories/:category" element={<CategoryPage/>}/><Route path="/products/:id" element={<ProductDetailsPage/>}/><Route path="*" element={<main className="container section"><h1>Page not found</h1></main>}/></Routes><footer className="footer">NORTHSTAR CATALOGUE · A product discovery experience</footer></BrowserRouter>;
}
