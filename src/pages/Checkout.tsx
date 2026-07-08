import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';
import { ShieldCheck, ChevronLeft, CreditCard, Banknote } from 'lucide-react';

export function Checkout() {
  const { items, subtotal, totalItems, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const tax = subtotal * 0.05;
  const shipping = subtotal > 2000 ? 0 : 99;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Simulate order placement
      alert("Order placed successfully! In a real app, this would process payment.");
      clearCart();
      navigate('/'); // Or navigate to an order success page
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
           <Link to="/cart" className="flex items-center text-sm font-bold uppercase tracking-wider hover:text-gray-500 transition-colors">
             <ChevronLeft size={16} className="mr-1" /> Back to Cart
           </Link>
           <div className="flex items-center text-sm font-bold text-gray-500">
             <ShieldCheck size={18} className="mr-2 text-green-600" /> Secure Checkout
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Checkout Area */}
          <div className="w-full lg:w-3/5">
            <form onSubmit={handlePlaceOrder}>
              
              {/* Step 1: Shipping */}
              {step === 1 && (
                <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <h2 className="text-2xl font-black uppercase tracking-tight mb-8" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Shipping Details</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">First Name</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="john@example.com" />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="+91 9876543210" />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Street Address</label>
                    <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="123 Main St, Apartment 4B" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">City</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="Deoghar" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">PIN Code</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="815353" />
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full h-14 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors rounded-sm flex items-center justify-center">
                    Continue to Payment
                  </button>
                </div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <h2 className="text-2xl font-black uppercase tracking-tight mb-8" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Payment Method</h2>
                  
                  <div className="space-y-4 mb-8">
                    <label className={`flex items-center p-4 border rounded-sm cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-4 h-4 text-black focus:ring-black border-gray-300" />
                      <CreditCard size={20} className="ml-4 mr-3 text-gray-600" />
                      <span className="font-bold text-sm uppercase tracking-wider">Credit / Debit Card</span>
                    </label>
                    <label className={`flex items-center p-4 border rounded-sm cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-black bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="w-4 h-4 text-black focus:ring-black border-gray-300" />
                      <span className="ml-4 mr-3 font-bold text-gray-600">UPI</span>
                      <span className="font-bold text-sm uppercase tracking-wider">Google Pay / PhonePe / Paytm</span>
                    </label>
                    <label className={`flex items-center p-4 border rounded-sm cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-black bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="w-4 h-4 text-black focus:ring-black border-gray-300" />
                      <Banknote size={20} className="ml-4 mr-3 text-gray-600" />
                      <span className="font-bold text-sm uppercase tracking-wider">Cash on Delivery</span>
                    </label>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="bg-gray-50 p-6 rounded-sm mb-8 border border-gray-100">
                      <div className="mb-4">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Card Number</label>
                        <input type="text" className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="0000 0000 0000 0000" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Expiry Date</label>
                          <input type="text" className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">CVV</label>
                          <input type="text" className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-sm focus:ring-black focus:border-black block px-4 py-3 outline-none" placeholder="123" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setStep(1)} className="flex-1 h-14 bg-white border border-black text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-50 transition-colors rounded-sm flex items-center justify-center">
                      Back
                    </button>
                    <button type="submit" className="flex-1 h-14 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors rounded-sm flex items-center justify-center">
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-2/5">
            <div className="bg-white p-8 rounded-2xl shadow-sm sticky top-28">
              <h2 className="text-xl font-black uppercase tracking-tight mb-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>In Your Bag</h2>
              
              <div className="space-y-4 mb-6 border-b border-gray-100 pb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-100 rounded-sm overflow-hidden shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Size: {item.size} | Color: {item.color}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs font-bold text-gray-500">Qty: {item.quantity}</span>
                        <span className="text-sm font-bold">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm mb-6 border-b border-gray-100 pb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-black">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax</span>
                  <span className="font-medium text-black">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-black">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-end">
                <span className="text-base font-bold uppercase tracking-widest text-gray-900">Total</span>
                <span className="text-3xl font-black text-black">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
