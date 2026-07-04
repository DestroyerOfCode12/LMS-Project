import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Sparkles, Truck, Users } from 'lucide-react';
import { categories, products } from '../data/products';
import ProductCard from '../components/Product/ProductCard';

export default function Home() {
  const featured = products.filter((product) => product.isFeatured).slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-cream-50 to-white">
        <div className="container mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-primary-600 bg-primary-100 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" /> Made fresh, made with love
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-gray-900 leading-tight mb-6">
              Cakes worth <span className="text-primary-600 italic">celebrating.</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
              Malika's Cake Boutique bakes custom cakes, cupcakes, and treats for birthdays, weddings, and every
              sweet occasion in between.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-full transition-colors"
              >
                Order Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-white hover:bg-primary-50 text-primary-700 font-medium px-6 py-3 rounded-full border border-primary-200 transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2">
              <img
                src="https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg"
                alt="Custom celebration cake"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg px-5 py-4 -rotate-3">
              <p className="font-display text-2xl text-primary-600 font-semibold">500+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Cakes delivered</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-3 gap-6">
          <Feature icon={<Sparkles className="w-6 h-6" />} title="Fully Custom" desc="Every design tailored to your theme, colors, and flavors." />
          <Feature icon={<Truck className="w-6 h-6" />} title="Pickup & Delivery" desc="Choose local pickup or delivery for your special day." />
          <Feature icon={<Users className="w-6 h-6" />} title="For Every Occasion" desc="Birthdays, weddings, and everything worth celebrating." />
        </div>
      </section>

      <section className="bg-cream-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-gray-900">Shop by Category</h2>
              <p className="text-gray-500 mt-1">Find the perfect treat for your next celebration.</p>
            </div>
            <Link to="/shop" className="hidden sm:inline-flex items-center gap-1 text-primary-600 font-medium hover:text-primary-700">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm hover:shadow-lg transition-shadow"
              >
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute bottom-4 left-4 text-white font-display text-lg font-medium">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-semibold text-gray-900">Fan Favorites</h2>
            <p className="text-gray-500 mt-1">Our most-loved creations, baked fresh to order.</p>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1 text-primary-600 font-medium hover:text-primary-700">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-primary-700 text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <Instagram className="w-8 h-8 mx-auto mb-4 text-primary-200" />
          <h2 className="font-display text-3xl font-semibold mb-3">Follow the Fun on TikTok</h2>
          <p className="text-primary-100 max-w-xl mx-auto mb-6">
            See our latest cake designs, behind-the-scenes baking, and happy customers on{' '}
            <span className="font-semibold">@malikascakeboutique</span>.
          </p>
          <a
            href="https://www.tiktok.com/@malikascakeboutique"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-medium px-6 py-3 rounded-full hover:bg-primary-50 transition-colors"
          >
            Watch on TikTok <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-primary-50 shadow-sm">
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
