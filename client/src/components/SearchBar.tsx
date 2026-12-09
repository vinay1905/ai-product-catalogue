export default function SearchBar({ value, onChange, onSubmit }: { value: string; onChange: (v: string) => void; onSubmit: () => void }) {
  return <div className="inline-search"><input value={value} onChange={e => onChange(e.target.value)} onKeyDown={e => e.key === 'Enter' && onSubmit()} placeholder="Find something you love" aria-label="Search catalogue" /><button onClick={onSubmit}>Search catalogue</button></div>;
}
