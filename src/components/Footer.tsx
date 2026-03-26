import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0071ce] text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12 text-sm">
          {/* Walmart Services */}
          <div>
            <h4 className="font-bold mb-4">Walmart Services</h4>
            <ul className="space-y-2 opacity-80">
              <li><Link to="/grocery" className="hover:underline">Grocery Pickup & Delivery</Link></li>
              <li><Link to="/moneycenter" className="hover:underline">MoneyCenter</Link></li>
              <li><Link to="/pharmacy" className="hover:underline">Walmart Pharmacy</Link></li>
              <li><Link to="/photo" className="hover:underline">Walmart Photo Center</Link></li>
              <li><Link to="/registry" className="hover:underline">Registry</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-bold mb-4">Help</h4>
            <ul className="space-y-2 opacity-80">
              <li><Link to="/help" className="hover:underline">Help Center</Link></li>
              <li><Link to="/returns" className="hover:underline">Returns</Link></li>
              <li><Link to="/track" className="hover:underline">Track Order</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
              <li><Link to="/feedback" className="hover:underline">Feedback</Link></li>
            </ul>
          </div>

          {/* About Walmart */}
          <div>
            <h4 className="font-bold mb-4">About Walmart</h4>
            <ul className="space-y-2 opacity-80">
              <li><Link to="/about" className="hover:underline">Our Story</Link></li>
              <li><Link to="/careers" className="hover:underline">Careers</Link></li>
              <li><Link to="/investors" className="hover:underline">Investors</Link></li>
              <li><Link to="/suppliers" className="hover:underline">Suppliers</Link></li>
              <li><Link to="/news" className="hover:underline">Newsroom</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-70 transition-opacity"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:opacity-70 transition-opacity"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] opacity-80">
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/all-departments" className="hover:underline">All Departments</Link>
            <Link to="/store-directory" className="hover:underline">Store Directory</Link>
            <Link to="/careers" className="hover:underline">Careers</Link>
            <Link to="/our-company" className="hover:underline">Our Company</Link>
            <Link to="/sell-on-walmart" className="hover:underline">Sell on Walmart.com</Link>
            <Link to="/help" className="hover:underline">Help</Link>
            <Link to="/terms" className="hover:underline">Terms of Use</Link>
            <Link to="/privacy" className="hover:underline">Privacy & Security</Link>
            <Link to="/ca-privacy" className="hover:underline">CA Privacy Rights</Link>
            <Link to="/ads" className="hover:underline">California Supply Chain Act</Link>
          </div>
          <p>© 2026 Walmart. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
