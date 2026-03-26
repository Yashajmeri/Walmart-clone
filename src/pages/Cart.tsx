import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();
  const shipping = totalPrice > 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-display font-bold text-brand-primary">Your cart is empty</h2>
        <p className="text-slate-500 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Explore our latest deals and find something you love!</p>
        <Link to="/">
          <Button size="lg" className="rounded-full px-12">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f0f2f5] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-bold text-[#000] mb-8">Your cart ({totalItems} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm flex gap-6"
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-white border border-slate-100 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" referrerPolicy="no-referrer" />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <Link to={`/product/${item.id}`} className="hover:underline">
                        <h3 className="font-bold text-[#000] leading-tight">{item.name}</h3>
                      </Link>
                      <span className="font-bold text-lg text-[#000]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-slate-500 mb-4">{item.category}</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-slate-300 rounded-full bg-white">
                          <button 
                            className="p-2 hover:bg-slate-50 rounded-l-full transition-colors"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                          <button 
                            className="p-2 hover:bg-slate-50 rounded-r-full transition-colors"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-slate-500 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm sticky top-32">
              <Button 
                size="lg" 
                className="w-full rounded-full h-12 text-base font-bold bg-[#0071ce] hover:bg-[#004f91] mb-6"
                onClick={() => navigate('/checkout')}
              >
                Continue to checkout
              </Button>

              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-700 font-bold" : ""}>
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-lg font-bold">Estimated total</span>
                  <span className="text-xl font-bold text-[#000]">
                    {formatCurrency(totalPrice + shipping)}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-[#0071ce]" />
                  <span>Walmart Purchase Protection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
