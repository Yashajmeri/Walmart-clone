import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, Truck, RotateCcw, TrendingUp, Gift } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Home = () => {
  const trendingProducts = PRODUCTS.filter(p => p.isTrending);
  const bestDeals = PRODUCTS.filter(p => p.isBestDeal);

  return (
    <div className="space-y-8 pb-20 bg-[#f2f8fd]">
      {/* Hero Section - Walmart Style Grid */}
      <section className="max-w-[1440px] mx-auto px-4 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Main Banner */}
          <div className="lg:col-span-8 relative rounded-lg overflow-hidden h-[300px] md:h-[450px] bg-[#0071ce]">
            <img 
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000" 
              alt="Hero" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-12 text-white">
              <span className="bg-[#ffc220] text-[#000] text-xs font-bold px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
                Big Savings Event
              </span>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                Save big on <br /> everything you need
              </h1>
              <p className="text-lg mb-8 opacity-90 max-w-md">Up to 40% off electronics, home & more. Plus, free shipping on orders $35+.</p>
              <div className="flex gap-4">
                <Button size="lg" className="rounded-full px-8 bg-white text-[#0071ce] hover:bg-slate-100 font-bold border-none">
                  Shop all deals
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 border-white text-white hover:bg-white/10 font-bold">
                  View rollback
                </Button>
              </div>
            </div>
          </div>

          {/* Side Banners */}
          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            <div className="bg-[#e6f1fc] rounded-lg p-6 flex flex-col justify-between border border-blue-100">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#0071ce] rounded-full flex items-center justify-center text-white">
                    <Gift className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0071ce]">Walmart+</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">Free shipping with no order minimum. Try it free for 30 days.</p>
              </div>
              <Button variant="outline" className="w-full rounded-full border-[#0071ce] text-[#0071ce] font-bold mt-6 hover:bg-[#0071ce] hover:text-white">
                Join Walmart+
              </Button>
            </div>
            <div className="bg-[#fff9e6] rounded-lg p-6 flex flex-col justify-between border border-yellow-100">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#ffc220] rounded-full flex items-center justify-center text-[#000]">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold text-[#8a6d00]">Weekly Deals</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">New rollbacks added every week. Save more on your favorites.</p>
              </div>
              <Button variant="outline" className="w-full rounded-full border-[#8a6d00] text-[#8a6d00] font-bold mt-6 hover:bg-[#ffc220] hover:text-[#000]">
                Shop rollbacks
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category - Circles */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-white rounded-lg p-8 border border-slate-200">
          <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {CATEGORIES.map(cat => (
              <Link 
                key={cat.id} 
                to={`/category/${cat.id}`}
                className="group flex flex-col items-center gap-3"
              >
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden bg-[#f0f2f5] border border-slate-100 group-hover:shadow-md transition-all duration-300">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-xs font-bold text-center group-hover:text-[#0071ce] transition-colors">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rollback Section */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-white rounded-lg p-8 border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">Rollbacks</h2>
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">New low prices</span>
            </div>
            <Link to="/category/all" className="text-sm font-bold text-[#0071ce] hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {PRODUCTS.filter(p => p.originalPrice).slice(0, 5).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-white rounded-lg p-8 border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Trending now</h2>
            <Link to="/category/all" className="text-sm font-bold text-[#0071ce] hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {trendingProducts.slice(0, 5).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-[#0071ce] rounded-lg p-10 text-white flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
          
          <div className="flex-1 space-y-6 relative z-10">
            <div className="flex items-center gap-3 text-[#ffc220] font-bold text-lg">
              <Zap className="w-6 h-6 fill-current" />
              FLASH DEAL
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Save up to 60% on <br />Home Essentials</h2>
            <p className="text-white/80 text-lg">Limited time offer. While supplies last. Don't miss out!</p>
            
            <div className="flex gap-6">
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-md rounded-xl w-16 h-16 flex items-center justify-center font-bold text-2xl mb-1">08</div>
                <div className="text-[10px] uppercase font-bold text-white/60">Hours</div>
              </div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-md rounded-xl w-16 h-16 flex items-center justify-center font-bold text-2xl mb-1">42</div>
                <div className="text-[10px] uppercase font-bold text-white/60">Mins</div>
              </div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur-md rounded-xl w-16 h-16 flex items-center justify-center font-bold text-2xl mb-1">15</div>
                <div className="text-[10px] uppercase font-bold text-white/60">Secs</div>
              </div>
            </div>
          </div>
          <Button size="lg" className="rounded-full px-16 h-14 text-lg bg-[#ffc220] text-[#000] hover:bg-yellow-400 font-bold relative z-10 border-none">
            Shop the sale
          </Button>
        </div>
      </section>

      {/* Best Deals */}
      <section className="max-w-[1440px] mx-auto px-4">
        <div className="bg-white rounded-lg p-8 border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Best deals of the week</h2>
            <Link to="/category/all" className="text-sm font-bold text-[#0071ce] hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {bestDeals.slice(0, 5).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
