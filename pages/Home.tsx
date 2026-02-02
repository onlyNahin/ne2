
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../App';
import StoreLayout from '../components/StoreLayout';

const Home: React.FC = () => {
  const { settings, products } = useApp();
  const [scrollIndex, setScrollIndex] = useState(0);

  // Auto-scroll logic for a "rolling" showcase if desired, or manual
  useEffect(() => {
    const timer = setInterval(() => {
      setScrollIndex(prev => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [products]);

  return (
    <StoreLayout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-60 scale-105"
            alt="Hero Background"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 border border-primary/30" style={{ color: settings.primaryColor, borderColor: settings.primaryColor }}>
            Luxury Awaits
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter">
            {settings.heroTitle}
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            {settings.heroSubtitle}
          </p>
          <Link to="/shop" className="inline-flex h-14 items-center justify-center px-10 rounded-lg text-lg font-bold transition-all hover:scale-105" style={{ backgroundColor: settings.primaryColor, color: '#000' }}>
            Explore Collection
          </Link>
        </div>
      </section>

      {/* Dynamic Product Showcase */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl font-bold text-white tracking-tight">Rolling Essence</h2>
              <p className="text-gray-500 mt-2">Discover our most requested signature oils.</p>
            </div>
            <Link to="/shop" className="text-primary font-bold hover:underline" style={{ color: settings.primaryColor }}>View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="group relative rounded-2xl bg-[#121212] border border-white/5 overflow-hidden transition-all duration-500 hover:border-primary/40 hover:translate-y-[-8px]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white">{product.name}</h3>
                    <div className="flex items-center gap-1 text-primary" style={{ color: settings.primaryColor }}>
                      <span className="material-symbols-outlined text-[16px] filled" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="text-sm font-bold">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-white">৳{product.price}</span>
                    <Link to="/checkout" className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 hover:bg-primary hover:text-black transition-colors" style={{ '--hover-bg': settings.primaryColor } as any}>
                      <span className="material-symbols-outlined">shopping_cart</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
