import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CakeSlice, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-primary-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 text-primary-700" onClick={() => setIsOpen(false)}>
            <CakeSlice className="w-8 h-8" strokeWidth={1.5} />
            <span className="font-display text-2xl font-semibold leading-none">
              Malika's <span className="block text-sm tracking-[0.3em] uppercase text-primary-500">Cake Boutique</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `font-medium transition-colors ${
                    isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative flex items-center justify-center w-11 h-11 rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors"
              aria-label="View cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-primary-600 text-white text-xs font-semibold">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-full text-primary-700"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <nav className="md:hidden border-t border-primary-100 bg-white px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `font-medium ${isActive ? 'text-primary-600' : 'text-gray-600'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
