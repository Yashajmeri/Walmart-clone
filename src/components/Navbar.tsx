import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, Bell, MapPin, LayoutGrid } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from './Button';
import { CATEGORIES } from '../constants';
import { cn, formatCurrency } from '../lib/utils';

export const Navbar = () => {
  const { totalItems, totalPrice } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0071ce] text-white">
      <nav className="max-w-[1440px] mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="flex items-center">
              <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Walmart
              </span>
              <div className="ml-1 text-[#ffc220] group-hover:rotate-12 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L14.5 9H21.5L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2.5 9H9.5L12 2Z" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Departments & Services - Desktop */}
          <div className="hidden lg:flex items-center gap-2 ml-4">
            <div className="relative group">
              <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full flex items-center gap-2 px-4">
                <Menu className="w-5 h-5" />
                <span className="font-bold">Departments</span>
              </Button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-200 py-4 hidden group-hover:block z-50">
                {CATEGORIES.map(cat => (
                  <Link 
                    key={cat.id} 
                    to={`/category/${cat.id}`}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium"
                  >
                    <span className="text-sm">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full flex items-center gap-2 px-4">
              <div className="w-5 h-5 border-2 border-white rounded-sm flex items-center justify-center text-[10px] font-bold">S</div>
              <span className="font-bold">Services</span>
            </Button>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 relative max-w-3xl">
            <input
              type="text"
              placeholder="Search everything at Walmart online and in store"
              className="w-full bg-white text-slate-900 rounded-full py-2.5 pl-5 pr-12 text-sm focus:outline-none shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div 
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#ffc220] p-2 rounded-full text-[#000] cursor-pointer hover:bg-yellow-400 transition-colors" 
              onClick={handleSearch}
            >
              <Search className="w-5 h-5" />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1 md:gap-4">
            <Link to="/reorder" className="hidden xl:flex flex-col items-start hover:bg-white/10 px-3 py-2 rounded-full transition-colors">
              <span className="text-[10px] leading-none opacity-80">Reorder</span>
              <span className="text-sm font-bold">My Items</span>
            </Link>
            
            <Link to="/account" className="flex flex-col items-start hover:bg-white/10 px-3 py-2 rounded-full transition-colors">
              <span className="text-[10px] leading-none opacity-80">Sign In</span>
              <span className="text-sm font-bold flex items-center gap-1">Account <ChevronDown className="w-3 h-3" /></span>
            </Link>

            <Link to="/cart" className="relative flex flex-col items-center hover:bg-white/10 px-3 py-2 rounded-full transition-colors min-w-[64px]">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#ffc220] text-[#000] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0071ce]">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold mt-1">{formatCurrency(totalPrice)}</span>
            </Link>
          </div>
        </div>

        {/* Sub Nav */}
        <div className="flex items-center gap-6 py-2 text-xs font-bold overflow-x-auto no-scrollbar border-t border-white/10">
          <div className="flex items-center gap-2 whitespace-nowrap bg-white/10 px-4 py-1.5 rounded-full cursor-pointer hover:bg-white/20 transition-colors">
            <MapPin className="w-4 h-4" />
            How do you want your items? | Sacramento, 95829
          </div>
          <div className="h-4 w-[1px] bg-white/20 shrink-0" />
          <Link to="/category/deals" className="hover:underline whitespace-nowrap">Deals</Link>
          <Link to="/category/grocery" className="hover:underline whitespace-nowrap">Grocery</Link>
          <Link to="/category/electronics" className="hover:underline whitespace-nowrap">Electronics</Link>
          <Link to="/category/home" className="hover:underline whitespace-nowrap">Home</Link>
          <Link to="/category/fashion" className="hover:underline whitespace-nowrap">Fashion</Link>
          <Link to="/category/auto" className="hover:underline whitespace-nowrap">Auto</Link>
          <Link to="/category/registry" className="hover:underline whitespace-nowrap">Registry</Link>
          <Link to="/one" className="text-[#ffc220] hover:underline whitespace-nowrap flex items-center gap-1">
            <div className="w-3 h-3 bg-[#ffc220] rounded-full text-[#000] flex items-center justify-center text-[8px] font-bold">+</div>
            Walmart+
          </Link>
        </div>
      </nav>
    </header>
  );
};
