import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/mockData';

export function Home() {
  const featuredProducts = PRODUCTS.filter(p => p.bestseller || p.trending).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.newArrival || p.discount > 40).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-black overflow-hidden">
        <div className="absolute inset-0 z-0">
           {/* Using image_1 as a background element with overlay */}
           <img src="/assets/image_1.jpg" alt="Brezzy Fits Store" className="w-full h-full object-cover opacity-40 grayscale" />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">Premium Men's Fashion</h2>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter mb-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                REDEFINE<br/>YOUR STYLE.
              </h1>
              <p className="text-lg text-gray-300 mb-10 max-w-lg font-light leading-relaxed">
                Discover our latest collection of luxury essentials. Crafted with precision for the modern man.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/category/new-arrivals" className="inline-flex justify-center items-center px-8 py-4 text-sm font-bold text-black bg-white hover:bg-gray-100 transition-colors uppercase tracking-widest rounded-sm">
                  Shop New Arrivals
                </Link>
                <Link to="/category/shirts" className="inline-flex justify-center items-center px-8 py-4 text-sm font-bold text-white bg-transparent border border-white/30 hover:bg-white/10 transition-colors uppercase tracking-widest rounded-sm">
                  Explore Collection
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#0a0a0a] flex items-center justify-center p-8 shadow-2xl">
                <span 
                  className="text-7xl md:text-8xl lg:text-9xl tracking-wide rotate-[-5deg] select-none" 
                  style={{ 
                    fontFamily: '"Pacifico", cursive', 
                    color: '#f9a8d4', // pink-300
                    textShadow: '0 4px 24px rgba(249, 168, 212, 0.3)'
                  }}
                >
                  Brezzy
                </span>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gray-50 rounded-2xl -z-10 hidden lg:block"></div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                The Brezzy Signature
              </h2>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed font-light">
                Founded in Deoghar, Jharkhand, Brezzy Fits brings premium quality menswear to your wardrobe. We believe in crafting pieces that not only look exceptional but feel incredible to wear.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-10">
                 <div>
                    <h4 className="text-3xl font-black mb-2">4.8</h4>
                    <div className="flex text-yellow-400 mb-2">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </div>
                    <p className="text-sm text-gray-500">From 1250+ Reviews</p>
                 </div>
                 <div>
                    <h4 className="text-3xl font-black mb-2">10k+</h4>
                    <p className="text-sm text-gray-500 font-medium mt-6 uppercase tracking-wider">Happy Customers</p>
                 </div>
              </div>
              
              <Link to="/about" className="inline-flex items-center text-sm font-bold uppercase tracking-widest hover:text-gray-500 transition-colors group">
                Read Our Story <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Shop by Category</h2>
            </div>
            <Link to="/categories" className="hidden sm:inline-flex items-center text-sm font-bold uppercase tracking-widest hover:text-gray-500 transition-colors group">
              View All <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {CATEGORIES.map((category, index) => (
              <motion.div 
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/category/${category.slug}`} className="group block text-center">
                  <div className="relative aspect-square rounded-full overflow-hidden mb-4 bg-gray-200">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">{category.name}</h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Featured Collection</h2>
              <p className="text-gray-500 mt-2 font-light">Handpicked favorites for the season.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Two Column Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/category/sneakers" className="relative h-[60vh] rounded-2xl overflow-hidden group">
              <img src="/assets/image_3.jpg" alt="Sneakers Collection" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 lg:p-12">
                <p className="text-white/80 text-sm font-bold tracking-widest uppercase mb-2">Premium Footwear</p>
                <h3 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter mb-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Sneaker<br/>Collection</h3>
                <span className="inline-flex items-center text-sm font-bold text-white uppercase tracking-widest group-hover:underline underline-offset-4">
                  Shop Now <ArrowRight size={16} className="ml-2" />
                </span>
              </div>
            </Link>
            
            <Link to="/category/shirts" className="relative h-[60vh] rounded-2xl overflow-hidden group">
              <img src="/assets/image_2.jpg" alt="Shirts Collection" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 lg:p-12">
                <p className="text-white/80 text-sm font-bold tracking-widest uppercase mb-2">Everyday Essentials</p>
                <h3 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter mb-6" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Signature<br/>Shirts</h3>
                <span className="inline-flex items-center text-sm font-bold text-white uppercase tracking-widest group-hover:underline underline-offset-4">
                  Shop Now <ArrowRight size={16} className="ml-2" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <ShieldCheck size={28} className="text-black" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-wider mb-2">Premium Quality</h4>
              <p className="text-gray-500 font-light text-sm max-w-xs mx-auto">Crafted with the finest materials for longevity and comfort.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <Truck size={28} className="text-black" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-wider mb-2">Fast Delivery</h4>
              <p className="text-gray-500 font-light text-sm max-w-xs mx-auto">Express shipping available across all major cities in India.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                <RefreshCw size={28} className="text-black" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-wider mb-2">Easy Returns</h4>
              <p className="text-gray-500 font-light text-sm max-w-xs mx-auto">Hassle-free 7-day return policy on all eligible items.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
