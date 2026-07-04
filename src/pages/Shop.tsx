import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { categories, products } from '../data/products';
import ProductCard from '../components/Product/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') ?? 'all';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.categoryId === activeCategory;
      const matchesQuery =
        query.trim() === '' || product.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery && product.isAvailable;
    });
  }, [activeCategory, query]);

  const setCategory = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="font-display text-4xl font-semibold text-gray-900 mb-3">Our Menu</h1>
        <p className="text-gray-500">Browse our full lineup of custom cakes, cupcakes, and treats.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          <CategoryPill label="All" active={activeCategory === 'all'} onClick={() => setCategory('all')} />
          {categories.map((category) => (
            <CategoryPill
              key={category.id}
              label={category.name}
              active={activeCategory === category.slug}
              onClick={() => setCategory(category.slug)}
            />
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-300"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-16">No products match your search. Try a different filter.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function CategoryPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active ? 'bg-primary-600 text-white' : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
      }`}
    >
      {label}
    </button>
  );
}
