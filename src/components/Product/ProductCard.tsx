import { Link } from 'react-router-dom';
import { Product } from '../../types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-primary-50"
    >
      <div className="aspect-square overflow-hidden bg-cream-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg text-gray-900 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary-600 font-semibold">From ${product.basePrice.toFixed(2)}</span>
          <span className="text-xs uppercase tracking-wide text-primary-400 group-hover:text-primary-600 transition-colors">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
