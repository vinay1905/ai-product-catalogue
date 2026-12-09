import { useState } from 'react';
import { productService } from '../services/productService';
import type { Product } from '../types/product';
export default function EnquiryForm({ product }: { product: Product }) {
  const [form, setForm] = useState({ name: '', email: '', message: `I'm interested in ${product.title}. Please share more details.` });
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setStatus('sending');
    try { await productService.enquire({ ...form, productId: product.id }); setStatus('success'); }
    catch { setStatus('error'); }
  }
  if (status === 'success') return <div className="success" role="status"><strong>Thank you!</strong><p>Your enquiry has been received. Our sales team will follow up.</p></div>;
  return <form className="enquiry-form" onSubmit={submit}>
    <label>Your name<input required minLength={2} maxLength={80} value={form.name} onChange={e => setForm({...form,name:e.target.value})} /></label>
    <label>Email address<input required type="email" maxLength={254} value={form.email} onChange={e => setForm({...form,email:e.target.value})} /></label>
    <label>Message<textarea required minLength={10} maxLength={1000} rows={4} value={form.message} onChange={e => setForm({...form,message:e.target.value})} /></label>
    {status === 'error' && <p className="error" role="alert">We couldn't submit your enquiry. Please try again.</p>}
    <button disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
  </form>;
}
