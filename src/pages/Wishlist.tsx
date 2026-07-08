import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/ProductCard';
import { Heart } from 'lucide-react';

export function Wishlist() {
  const { items } = useWishlist();

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-8" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
          My Wishlist
        </h1>

        {items.length === 0 ? (
          <div className="min-h-[50vh] flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm p-8">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Heart size={32} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8 font-light text-center max-w-md">Save items you love to your wishlist to review them later and easily add them to your cart.</p>
            <Link to="/category/new-arrivals" className="inline-flex justify-center items-center px-8 py-4 text-sm font-bold text-white bg-black hover:bg-gray-900 transition-colors uppercase tracking-widest rounded-sm shadow-lg hover:-translate-y-0.5">
              Discover Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {items.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
