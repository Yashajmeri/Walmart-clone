import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { formatCurrency, cn } from '../lib/utils';

export const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const shipping = totalPrice > 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      clearCart();
    }, 2000);
  };

  if (step === 3) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-display font-bold text-brand-primary">Order Confirmed!</h1>
          <p className="text-slate-500 text-lg">Thank you for your purchase. Your order #VM-98234 is being processed and will be shipped shortly.</p>
        </div>
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl text-left space-y-4">
          <h3 className="font-bold text-lg">Order Details</h3>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Estimated Delivery</span>
            <span className="font-bold text-brand-accent">Thursday, March 30</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Shipping Address</span>
            <span className="font-bold">123 Main St, New York, NY 10001</span>
          </div>
        </div>
        <Button size="lg" className="rounded-full px-12" onClick={() => navigate('/')}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-[#f0f2f5] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-[#000]">Checkout</h1>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Lock className="w-4 h-4" />
            Secure checkout
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {/* Shipping Section */}
            <div className={cn("bg-white rounded-lg p-8 border border-slate-200 shadow-sm transition-all", step === 1 ? "ring-2 ring-[#0071ce]" : "opacity-60")}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-8 bg-[#0071ce] rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                <h2 className="text-xl font-bold">Shipping address</h2>
              </div>
              
              {step === 1 ? (
                <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">First name</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Last name</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-sm font-bold text-slate-700">Street address</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">City</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-slate-700">Zip code</label>
                    <input required type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <Button type="submit" size="lg" className="w-full rounded-full bg-[#0071ce] hover:bg-[#004f91]">Save and continue</Button>
                  </div>
                </form>
              ) : (
                <div className="flex justify-between items-center">
                  <p className="text-slate-600 text-sm">John Doe, 123 Main St, New York, NY 10001</p>
                  <button className="text-[#0071ce] font-bold text-sm hover:underline" onClick={() => setStep(1)}>Edit</button>
                </div>
              )}
            </div>

            {/* Payment Section */}
            <div className={cn("bg-white rounded-lg p-8 border border-slate-200 shadow-sm transition-all", step === 2 ? "ring-2 ring-[#0071ce]" : "opacity-60")}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-8 bg-[#0071ce] rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                <h2 className="text-xl font-bold">Payment method</h2>
              </div>

              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="border-2 border-[#0071ce] bg-blue-50 px-6 py-3 rounded-md flex items-center gap-3 cursor-pointer">
                      <CreditCard className="w-5 h-5 text-[#0071ce]" />
                      <span className="font-bold text-sm">Credit card</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-sm font-bold text-slate-700">Card number</label>
                      <input type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-700">Expiration date</label>
                        <input type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-bold text-slate-700">CVV</label>
                        <input type="text" className="w-full bg-white border border-slate-300 rounded-md px-4 py-2 outline-none focus:border-[#0071ce]" placeholder="000" />
                      </div>
                    </div>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full rounded-full h-12 text-base font-bold bg-[#0071ce] hover:bg-[#004f91]"
                    isLoading={isProcessing}
                    onClick={handlePlaceOrder}
                  >
                    Review your order
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-8 border border-slate-200 shadow-sm sticky top-32">
              <h2 className="text-xl font-bold mb-6">Order summary</h2>
              
              <div className="space-y-3 pb-6 border-b border-slate-200">
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Items ({cart.length})</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className="text-green-700 font-bold">{shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Taxes</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold pt-4">
                <span>Total</span>
                <span className="text-[#000]">{formatCurrency(finalTotal)}</span>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-[#0071ce]" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


