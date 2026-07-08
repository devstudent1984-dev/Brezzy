import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';
import { motion } from 'motion/react';

export function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart();
  const navigate = useNavigate();

  const tax = subtotal * 0.05; // 5% GST example
  const shipping = subtotal > 2000 ? 0 : 99;
  const total = subtotal + tax + shipping;

  const freeShippingThreshold = 2000;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-white">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8">
          <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Your cart is empty</h2>
        <p className="text-gray-500 mb-8 font-light text-center max-w-md">Looks like you haven't added anything to your cart yet. Let's get you started with some premium essentials.</p>
        <Link to="/category/new-arrivals" className="inline-flex justify-center items-center px-8 py-4 text-sm font-bold text-white bg-black hover:bg-gray-900 transition-colors uppercase tracking-widest rounded-sm shadow-lg hover:-translate-y-0.5">
          Shop New Arrivals
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
          Shopping Cart ({totalItems})
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3">
            {/* Free Shipping Progress */}
            <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold uppercase tracking-wider text-gray-900">
                  {subtotal >= freeShippingThreshold 
                    ? "You've unlocked free shipping!" 
                    : `Add ${formatPrice(freeShippingThreshold - subtotal)} more for free shipping`}
                </span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-black transition-all duration-500 ease-out"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {items.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex p-6 border-b border-gray-100 last:border-0"
                >
                  <Link to={`/product/${item.product.id}`} className="w-24 h-32 shrink-0 rounded-sm overflow-hidden bg-gray-100">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>
                  
                  <div className="ml-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{item.product.brand}</p>
                          <Link to={`/product/${item.product.id}`} className="text-lg font-medium text-gray-900 hover:text-gray-600 line-clamp-1">
                            {item.product.name}
                          </Link>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2 -mt-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      
                      <div className="mt-2 text-sm text-gray-500 flex items-center space-x-4">
                        <span>Size: <span className="font-bold text-black">{item.size}</span></span>
                        <span>Color: <span className="font-bold text-black">{item.color}</span></span>
                      </div>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <div className="flex border border-gray-200 rounded-sm h-10 w-28">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex-1 flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <div className="w-8 flex items-center justify-center font-bold text-sm">
                          {item.quantity}
                        </div>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex-1 flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-lg font-black">{formatPrice(item.product.price * item.quantity)}</span>
                        {item.product.mrp > item.product.price && (
                           <div className="text-xs text-green-600 font-bold uppercase tracking-wider mt-1">
                             Saved {formatPrice((item.product.mrp - item.product.price) * item.quantity)}
                           </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-8 rounded-2xl shadow-sm sticky top-28">
              <h2 className="text-xl font-black uppercase tracking-tight mb-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Order Summary</h2>
              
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
              
              <div className="flex justify-between items-end mb-8">
                <span className="text-base font-bold uppercase tracking-widest text-gray-900">Total</span>
                <span className="text-3xl font-black text-black">{formatPrice(total)}</span>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center h-14 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors rounded-sm shadow-[0_4px_14px_0_rgb(0,0,0,0.39)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.23)] hover:-translate-y-[1px] mb-4"
              >
                Proceed to Checkout <ArrowRight size={18} className="ml-2" />
              </button>
              
              <div className="flex items-center justify-center text-xs text-gray-500 mt-6">
                <ShieldCheck size={16} className="mr-2" /> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
