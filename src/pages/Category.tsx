import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { cn } from '../lib/utils';

export function Category() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = CATEGORIES.find(c => c.slug === categoryId);
  
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Basic filtering and sorting
  const products = useMemo(() => {
    let filtered = PRODUCTS;
    if (categoryId && categoryId !== 'all') {
      if (categoryId === 'new-arrivals') {
        filtered = filtered.filter(p => p.newArrival);
      } else {
        filtered = filtered.filter(p => p.category === categoryId);
      }
    }
    
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'newest': return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        default: return 0;
      }
    });
  }, [categoryId, sortBy]);

  const title = category?.name || (categoryId === 'new-arrivals' ? 'New Arrivals' : 'All Products');

  return (
    <div className="bg-white min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-xs text-gray-500 font-medium uppercase tracking-widest mb-8">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{title}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              {title}
            </h1>
            <p className="text-gray-500 mt-4 font-light">{products.length} products found</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-6 md:mt-0">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden flex items-center px-4 py-3 border border-gray-200 text-sm font-bold uppercase tracking-wider rounded-sm"
            >
              <Filter size={16} className="mr-2" /> Filter
            </button>
            
            <div className="relative group">
              <button className="flex items-center px-4 py-3 border border-gray-200 text-sm font-bold uppercase tracking-wider rounded-sm min-w-[200px] justify-between">
                <span>Sort: {sortBy === 'featured' ? 'Featured' : sortBy === 'price-low' ? 'Price: Low to High' : sortBy === 'price-high' ? 'Price: High to Low' : 'Newest'}</span>
                <ChevronDown size={16} />
              </button>
              <div className="absolute right-0 top-full mt-1 w-full bg-white border border-gray-100 shadow-xl rounded-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                <div className="py-2 flex flex-col">
                  <button onClick={() => setSortBy('featured')} className={cn("px-4 py-2 text-left text-sm hover:bg-gray-50", sortBy === 'featured' && "font-bold")}>Featured</button>
                  <button onClick={() => setSortBy('price-low')} className={cn("px-4 py-2 text-left text-sm hover:bg-gray-50", sortBy === 'price-low' && "font-bold")}>Price: Low to High</button>
                  <button onClick={() => setSortBy('price-high')} className={cn("px-4 py-2 text-left text-sm hover:bg-gray-50", sortBy === 'price-high' && "font-bold")}>Price: High to Low</button>
                  <button onClick={() => setSortBy('newest')} className={cn("px-4 py-2 text-left text-sm hover:bg-gray-50", sortBy === 'newest' && "font-bold")}>Newest Arrivals</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className={cn(
            "w-full md:w-64 shrink-0 transition-all duration-300 overflow-hidden",
            isFilterOpen ? "block" : "hidden md:block"
          )}>
            <div className="sticky top-28 space-y-8">
              <div className="flex items-center pb-4 border-b border-gray-100">
                 <SlidersHorizontal size={18} className="mr-2" />
                 <h3 className="font-bold uppercase tracking-wider">Filters</h3>
              </div>
              
              {/* Filter sections would go here - Mocked for visual */}
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Categories</h4>
                <div className="space-y-3">
                  {CATEGORIES.map(c => (
                    <label key={c.id} className="flex items-center group cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded-sm border-gray-300 text-black focus:ring-black accent-black" defaultChecked={c.slug === categoryId} />
                      <span className="ml-3 text-sm text-gray-600 group-hover:text-black">{c.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-4">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                    <button key={size} className="w-10 h-10 border border-gray-200 text-sm flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-colors rounded-sm">
                      {size}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <h3 className="text-2xl font-bold mb-4">No products found</h3>
                <p className="text-gray-500 mb-8">We couldn't find any products matching your criteria.</p>
                <Link to="/" className="inline-flex justify-center items-center px-8 py-4 text-sm font-bold text-white bg-black hover:bg-gray-800 transition-colors uppercase tracking-widest rounded-sm">
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
