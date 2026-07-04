import { Link } from 'react-router-dom';
import { CakeSlice, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-50">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CakeSlice className="w-7 h-7" strokeWidth={1.5} />
            <span className="font-display text-xl font-semibold">Malika's Cake Boutique</span>
          </div>
          <p className="text-primary-200 text-sm leading-relaxed">
            Custom cakes, cupcakes, and sweet treats baked fresh for every celebration, big or small.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg mb-3">Shop</h3>
          <ul className="space-y-2 text-sm text-primary-200">
            <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/shop?category=custom-cakes" className="hover:text-white transition-colors">Custom Cakes</Link></li>
            <li><Link to="/shop?category=wedding-cakes" className="hover:text-white transition-colors">Wedding Cakes</Link></li>
            <li><Link to="/shop?category=cupcakes" className="hover:text-white transition-colors">Cupcakes</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-3">Company</h3>
          <ul className="space-y-2 text-sm text-primary-200">
            <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-3">Get in Touch</h3>
          <ul className="space-y-3 text-sm text-primary-200">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" /> (555) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" /> hello@malikascakeboutique.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" /> Serving the greater metro area
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a
              href="https://www.tiktok.com/@malikascakeboutique"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-800 hover:bg-primary-700 transition-colors"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-800 hover:bg-primary-700 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-800 hover:bg-primary-700 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-800 py-4 text-center text-xs text-primary-300">
        © {new Date().getFullYear()} Malika's Cake Boutique. All rights reserved.
      </div>
    </footer>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6c0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64c0 3.33 2.76 5.7 5.69 5.7c3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.49 1.52V7.44s-2.44.15-3.53-1.62z" />
    </svg>
  );
}
