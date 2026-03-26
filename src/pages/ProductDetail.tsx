import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { formatCurrency, cn } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${product.category.toLowerCase()}`} className="hover:underline">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 font-bold truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-[#f0f2f5] border border-slate-100 p-8">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-lg border border-slate-200 p-2 cursor-pointer hover:border-[#0071ce] transition-colors">
                  <img src={product.image} alt="" className="w-full h-full object-contain mix-blend-multiply opacity-60 hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[#0071ce] font-bold text-sm hover:underline cursor-pointer">Visit the Store</span>
                <span className="text-slate-300">|</span>
                <div className="flex items-center gap-1">
                  <div className="flex items-center text-[#ffc220]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("w-3 h-3 fill-current", i >= Math.floor(product.rating) && "text-slate-200")} />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">({product.reviewsCount} reviews)</span>
                </div>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#000] leading-tight">{product.name}</h1>
            </div>

            <div className="py-4 border-y border-slate-100">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-[#000]">{formatCurrency(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
                )}
              </div>
              <p className="text-sm text-slate-600">Price when purchased online</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-slate-300 rounded-full px-4 py-2">
                  <button 
                    className="p-1 hover:text-[#0071ce] disabled:opacity-30"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    className="p-1 hover:text-[#0071ce]"
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <Button 
                  size="lg" 
                  className="flex-1 rounded-full h-12 bg-[#0071ce] hover:bg-[#004f91] font-bold"
                  onClick={() => addToCart({ ...product, quantity })}
                >
                  Add to cart
                </Button>
              </div>

              <div className="bg-[#f0f2f5] rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-[#0071ce] mt-0.5" />
                  <div>
                    <p className="font-bold text-sm">Free shipping</p>
                    <p className="text-xs text-slate-500">Arrives by <span className="text-[#000] font-bold">Tomorrow</span></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RotateCcw className="w-5 h-5 text-[#0071ce] mt-0.5" />
                  <div>
                    <p className="font-bold text-sm">Free 90-day returns</p>
                    <p className="text-xs text-slate-500">Details</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <h3 className="font-bold text-lg">About this item</h3>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm">
                <li>High-quality materials for durability</li>
                <li>Modern design fits any style</li>
                <li>Easy to use and maintain</li>
                <li>1-year limited warranty included</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">Similar items you might like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {PRODUCTS.slice(0, 6).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
