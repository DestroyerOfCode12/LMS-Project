import { Link } from 'react-router-dom';
import { Award, Heart, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary-50 to-cream-50">
        <div className="container mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-display text-4xl font-semibold text-gray-900 mb-4">Our Story</h1>
            <p className="text-gray-600 leading-relaxed mb-4">
              Malika's Cake Boutique started in a home kitchen with a passion for turning simple ingredients into
              memorable celebrations. What began as cakes for friends and family has grown into a boutique bakery
              trusted for birthdays, weddings, and everything in between.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every order is baked fresh, designed by hand, and made with the same care we'd want for our own
              celebrations. We believe every cake should be as unique as the occasion it's made for.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.pexels.com/photos/4109743/pexels-photo-4109743.jpeg"
              alt="Baker decorating a cake"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid sm:grid-cols-3 gap-6">
        <ValueCard icon={<Heart className="w-6 h-6" />} title="Made with Love" desc="Every cake is baked and decorated by hand, never mass-produced." />
        <ValueCard icon={<Sparkles className="w-6 h-6" />} title="Custom Designs" desc="From colors to flavors, every detail is tailored to you." />
        <ValueCard icon={<Award className="w-6 h-6" />} title="Quality First" desc="Fresh, high-quality ingredients in every single bake." />
      </section>

      <section className="bg-primary-700 text-white text-center">
        <div className="container mx-auto px-4 py-14">
          <h2 className="font-display text-3xl font-semibold mb-4">Ready to celebrate with us?</h2>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-medium px-6 py-3 rounded-full hover:bg-primary-50 transition-colors"
          >
            Browse the Menu
          </Link>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="text-center bg-white rounded-2xl p-8 border border-primary-50 shadow-sm">
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );
}
