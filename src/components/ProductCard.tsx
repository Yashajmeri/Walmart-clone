import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Button } from './Button';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const isRollback = !!product.originalPrice;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-lg overflow-hidden border border-transparent hover:border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full p-4"
    >
      {/* Image Container */}
      <div className="relative aspect-square mb-4">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        {/* Wishlist Button */}
        <button className="absolute top-0 right-0 p-2 text-slate-400 hover:text-red-500 transition-colors">
          <Heart className="w-5 h-5" />
        </button>

        {/* Add Button - Walmart Style Overlay */}
        <div className="absolute bottom-0 right-0 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Button 
            size="icon" 
            className="rounded-full w-10 h-10 bg-[#0071ce] text-white shadow-lg hover:bg-[#004f91]"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
          >
            <Plus className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        {/* Badge */}
        {isRollback && (
          <div className="mb-1">
            <span className="bg-[#e6f1fc] text-[#0071ce] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Rollback
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-xl font-bold text-[#000]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="block mb-2 flex-1">
          <h3 className="text-sm text-slate-700 line-clamp-2 hover:underline leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Rating & Delivery */}
        <div className="space-y-2 mt-auto">
          <div className="flex items-center gap-1">
            <div className="flex items-center text-[#ffc220]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("w-3 h-3 fill-current", i >= Math.floor(product.rating) && "text-slate-200")} />
              ))}
            </div>
            <span className="text-[10px] text-slate-500">{product.reviewsCount}</span>
          </div>
          
          <div className="text-[11px] font-bold text-slate-600">
            Free shipping, arrives by <span className="text-[#000]">Tomorrow</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
