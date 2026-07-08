import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-900 p-2 hover:bg-gray-100 rounded-md"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center lg:justify-start flex-1 lg:flex-none">
              <Link to="/" className="text-3xl font-black tracking-tighter text-black uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                BREZZY
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:justify-center flex-1 space-x-8">
              <Link to="/category/new-arrivals" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors uppercase tracking-wider">New Arrivals</Link>
              <Link to="/category/shirts" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors uppercase tracking-wider">Shirts</Link>
              <Link to="/category/tshirts" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors uppercase tracking-wider">T-Shirts</Link>
              <Link to="/category/jeans" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors uppercase tracking-wider">Jeans</Link>
              <Link to="/category/sneakers" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors uppercase tracking-wider">Sneakers</Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center justify-end space-x-4 lg:space-x-6">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-gray-900 hover:text-gray-500 transition-colors p-2"
              >
                <Search size={22} strokeWidth={1.5} />
              </button>
              <Link to="/account" className="hidden lg:block text-gray-900 hover:text-gray-500 transition-colors p-2">
                <User size={22} strokeWidth={1.5} />
              </Link>
              <Link to="/wishlist" className="hidden lg:block text-gray-900 hover:text-gray-500 transition-colors p-2">
                <Heart size={22} strokeWidth={1.5} />
              </Link>
              <Link to="/cart" className="text-gray-900 hover:text-gray-500 transition-colors p-2 relative group">
                <ShoppingCart size={22} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-black rounded-full shadow-sm">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar Overlay */}
        <div className={cn(
          "absolute top-full left-0 w-full bg-white border-b border-gray-100 overflow-hidden transition-all duration-300 ease-in-out",
          isSearchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="max-w-3xl mx-auto px-4 py-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search for products, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-full focus:ring-black focus:border-black block px-5 py-3 pr-12 transition-all outline-none"
                autoFocus={isSearchOpen}
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-black transition-colors">
                <Search size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "lg:hidden fixed inset-0 z-40 bg-white transition-transform duration-300 ease-in-out",
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        )} style={{ top: '80px' }}>
          <div className="px-4 py-6 space-y-6 overflow-y-auto h-full pb-24">
            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</p>
              <Link onClick={() => setIsMenuOpen(false)} to="/category/new-arrivals" className="block text-xl font-medium text-gray-900">New Arrivals</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/category/shirts" className="block text-xl font-medium text-gray-900">Shirts</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/category/tshirts" className="block text-xl font-medium text-gray-900">T-Shirts</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/category/jeans" className="block text-xl font-medium text-gray-900">Jeans</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/category/sneakers" className="block text-xl font-medium text-gray-900">Sneakers</Link>
            </div>
            <div className="pt-6 border-t border-gray-100 space-y-4">
               <Link onClick={() => setIsMenuOpen(false)} to="/account" className="flex items-center text-lg font-medium text-gray-900"><User className="mr-3" size={20} /> My Account</Link>
               <Link onClick={() => setIsMenuOpen(false)} to="/wishlist" className="flex items-center text-lg font-medium text-gray-900"><Heart className="mr-3" size={20} /> Wishlist</Link>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer to prevent content from jumping under fixed navbar */}
      <div className="h-[1px] w-full invisible"></div>
    </>
  );
}
