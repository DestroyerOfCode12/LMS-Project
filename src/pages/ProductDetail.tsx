import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { getProductBySlug } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = slug ? getProductBySlug(slug) : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedFlavor, setSelectedFlavor] = useState(product?.flavors[0] ?? '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <p className="text-gray-600 mb-4">We couldn't find that product.</p>
        <Link to="/shop" className="text-primary-600 font-medium">Back to shop</Link>
      </div>
    );
  }

  const size = selectedSize ?? product.sizes[0];
  const unitPrice = product.basePrice + size.priceModifier;

  const handleAddToCart = () => {
    addItem(product, size, selectedFlavor, quantity);
    toast.success(`${product.name} added to cart`);
    navigate('/cart');
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to menu
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-cream-100 mb-3">
            <img
              src={product.galleryUrls[activeImage] ?? product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.galleryUrls.length > 1 && (
            <div className="flex gap-3">
              {product.galleryUrls.map((url, index) => (
                <button
                  key={url}
                  onClick={() => setActiveImage(index)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    activeImage === index ? 'border-primary-500' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="font-display text-3xl font-semibold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-2xl text-primary-600 font-semibold mb-4">${unitPrice.toFixed(2)}</p>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-3">Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option.label}
                  onClick={() => setSelectedSize(option)}
                  className={`px-4 py-2 rounded-xl border text-sm transition-colors ${
                    size.label === option.label
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-600 hover:border-primary-300'
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                  <span className="block text-xs text-gray-400">{option.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-medium text-gray-900 mb-3">Flavor</h3>
            <div className="flex flex-wrap gap-2">
              {product.flavors.map((flavor) => (
                <button
                  key={flavor}
                  onClick={() => setSelectedFlavor(flavor)}
                  className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                    selectedFlavor === flavor
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-600 hover:border-primary-300'
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-medium text-gray-900 mb-3">Quantity</h3>
            <div className="inline-flex items-center gap-4 border border-gray-200 rounded-full px-4 py-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-gray-500 hover:text-primary-600"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="text-gray-500 hover:text-primary-600"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-3.5 rounded-full transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Cart · ${(unitPrice * quantity).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
