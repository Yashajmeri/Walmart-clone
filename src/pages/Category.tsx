import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal, Grid, List } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';
import { motion } from 'motion/react';

export const Category = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const category = CATEGORIES.find(c => c.id === id);
  
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    
    if (id) {
      result = result.filter(p => p.category === category?.name);
    }
    
    if (query) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [id, query, sortBy, category]);

  return (
    <div className="bg-[#f0f2f5] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-[#000]">
            {query ? `Search results for "${query}"` : category?.name || 'All Departments'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {filteredProducts.length} items
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-6">
            <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-[#000] mb-4 flex items-center gap-2">
                Filters
              </h3>
              
              <div className="space-y-6">
                {/* Price Filter */}
                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-700">Price</p>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder="Min" className="w-full bg-white border border-slate-300 rounded-full px-3 py-1.5 text-sm outline-none focus:border-[#0071ce]" />
                    <span className="text-slate-400">to</span>
                    <input type="number" placeholder="Max" className="w-full bg-white border border-slate-300 rounded-full px-3 py-1.5 text-sm outline-none focus:border-[#0071ce]" />
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="space-y-2">
                  <p className="text-sm font-bold text-slate-700">Customer Rating</p>
                  {[4, 3, 2].map(rating => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0071ce] focus:ring-[#0071ce]" />
                      <span className="text-sm text-slate-600 group-hover:underline">{rating} & Up</span>
                    </label>
                  ))}
                </div>

                {/* Availability */}
                <div className="space-y-2">
                  <p className="text-sm font-bold text-slate-700">Speed</p>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0071ce] focus:ring-[#0071ce]" />
                    <span className="text-sm text-slate-600 group-hover:underline">Today</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#0071ce] focus:ring-[#0071ce]" />
                    <span className="text-sm text-slate-600 group-hover:underline">Tomorrow</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="lg:hidden flex items-center gap-2 border border-slate-300 rounded-full">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">Sort by |</span>
                <select 
                  className="bg-transparent text-sm font-bold text-[#000] focus:outline-none cursor-pointer"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Best Match</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Best Rating</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center space-y-4 bg-white rounded-lg border border-slate-200">
                <h3 className="text-xl font-bold">No items found</h3>
                <p className="text-slate-500">Try removing some filters or search for something else.</p>
                <Button variant="outline" className="rounded-full" onClick={() => { setSortBy('featured'); }}>Clear all</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
