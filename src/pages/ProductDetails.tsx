import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, Share2, Truck, ShieldCheck, Ruler, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data/mockData';
import { formatPrice, cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/ProductCard';

export function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === productId);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc'|'details'|'shipping'>('desc');

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center text-2xl font-bold uppercase">Product not found</div>;
  }

  const isWishlisted = isInWishlist(product.id);

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select size and color");
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    // Could show a toast here instead
  };

  const handleBuyNow = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select size and color");
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  return (
    <div className="bg-white pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-xs text-gray-500 font-medium uppercase tracking-widest mb-8">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/category/${product.category}`} className="hover:text-black transition-colors">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-black line-clamp-1">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Image Gallery */}
          <div className="w-full lg:w-[55%] flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible no-scrollbar w-full md:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    "relative aspect-[4/5] w-20 md:w-full overflow-hidden rounded-sm border-2 transition-colors shrink-0",
                    selectedImage === idx ? "border-black" : "border-transparent hover:border-gray-300"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="relative aspect-[4/5] w-full bg-gray-100 rounded-sm overflow-hidden">
               <motion.img 
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[selectedImage]} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
               />
               {product.discount > 0 && (
                  <div className="absolute top-4 left-4 z-10 bg-black text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm">
                    {product.discount}% OFF
                  </div>
                )}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-[45%] flex flex-col">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-2" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              {product.name}
            </h1>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">{product.brand}</p>
            
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-100">
               <div className="flex items-center text-black">
                  <Star size={18} className="fill-yellow-400 text-yellow-400" />
                  <Star size={18} className="fill-yellow-400 text-yellow-400" />
                  <Star size={18} className="fill-yellow-400 text-yellow-400" />
                  <Star size={18} className="fill-yellow-400 text-yellow-400" />
                  <Star size={18} className="fill-yellow-400 text-yellow-400" />
                  <span className="ml-2 font-bold text-lg">{product.rating}</span>
               </div>
               <span className="text-gray-300">|</span>
               <a href="#reviews" className="text-sm text-gray-500 hover:text-black underline-offset-4 hover:underline">
                 {product.reviewsCount} Reviews
               </a>
            </div>

            <div className="mb-8">
              <div className="flex items-end space-x-4 mb-2">
                <span className="text-3xl font-black">{formatPrice(product.price)}</span>
                {product.mrp > product.price && (
                  <>
                    <span className="text-lg text-gray-400 line-through mb-1">{formatPrice(product.mrp)}</span>
                    <span className="text-sm font-bold text-green-600 mb-1.5 uppercase tracking-wide">Save {formatPrice(product.mrp - product.price)}</span>
                  </>
                )}
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Inclusive of all taxes</p>
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold uppercase tracking-wider">Color: {selectedColor || 'Select'}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "group relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all shadow-sm",
                      selectedColor === color ? "border-black scale-110" : "border-gray-200 hover:border-gray-400"
                    )}
                    title={color}
                  >
                    <span className="absolute inset-0.5 rounded-full" style={{ backgroundColor: color.toLowerCase().split('/')[0] === 'white' ? '#f3f4f6' : color.toLowerCase().split('/')[0] }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold uppercase tracking-wider">Size: {selectedSize || 'Select'}</span>
                <button className="flex items-center text-xs font-bold text-gray-500 hover:text-black uppercase tracking-wider underline-offset-4 hover:underline">
                  <Ruler size={14} className="mr-1" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "h-12 min-w-[3rem] px-4 flex items-center justify-center border font-bold text-sm transition-all rounded-sm",
                      selectedSize === size 
                        ? "border-black bg-black text-white" 
                        : "border-gray-200 text-gray-900 hover:border-gray-900"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex border border-gray-200 rounded-sm h-14 w-full sm:w-32 shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex-1 flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                >
                  <Minus size={18} />
                </button>
                <div className="w-10 flex items-center justify-center font-bold">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex-1 flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 h-14 bg-white border border-black text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-50 transition-colors rounded-sm flex items-center justify-center"
              >
                Add to Cart
              </button>
              
              <button 
                onClick={handleBuyNow}
                className="flex-1 h-14 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-900 transition-colors rounded-sm shadow-[0_4px_14px_0_rgb(0,0,0,0.39)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.23)] hover:-translate-y-[1px] flex items-center justify-center"
              >
                Buy Now
              </button>
            </div>

            <div className="flex items-center space-x-6 py-6 border-y border-gray-100 mb-8">
               <button 
                 onClick={() => toggleWishlist(product)}
                 className="flex items-center text-sm font-bold text-gray-500 hover:text-black uppercase tracking-wider group"
               >
                 <Heart size={18} className={cn("mr-2 group-hover:scale-110 transition-all", isWishlisted ? "fill-black text-black" : "")} /> 
                 {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
               </button>
               <button className="flex items-center text-sm font-bold text-gray-500 hover:text-black uppercase tracking-wider group">
                 <Share2 size={18} className="mr-2 group-hover:scale-110 transition-transform" /> Share
               </button>
            </div>

            {/* Value Props */}
            <div className="space-y-4 text-sm mb-12">
               <div className="flex items-center text-gray-600">
                  <Truck size={20} className="mr-4 text-black" />
                  <span>Free shipping on orders over ₹2000</span>
               </div>
               <div className="flex items-center text-gray-600">
                  <ShieldCheck size={20} className="mr-4 text-black" />
                  <span>7 days easy returns and exchange</span>
               </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex space-x-8 mb-6 border-b border-gray-100">
                <button 
                  onClick={() => setActiveTab('desc')}
                  className={cn("pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative", activeTab === 'desc' ? "text-black" : "text-gray-400 hover:text-gray-600")}
                >
                  Description
                  {activeTab === 'desc' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />}
                </button>
                <button 
                  onClick={() => setActiveTab('details')}
                  className={cn("pb-4 text-sm font-bold uppercase tracking-widest transition-colors relative", activeTab === 'details' ? "text-black" : "text-gray-400 hover:text-gray-600")}
                >
                  Details
                  {activeTab === 'details' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />}
                </button>
              </div>
              
              <div className="text-gray-600 font-light leading-relaxed">
                {activeTab === 'desc' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {product.description}
                  </motion.div>
                )}
                {activeTab === 'details' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                    <p><strong>Material:</strong> {product.material}</p>
                    <p><strong>Care:</strong> Machine wash cold. Do not tumble dry.</p>
                    <p><strong>Fit:</strong> True to size.</p>
                  </motion.div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 border-t border-gray-100 pt-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black uppercase tracking-tight mb-8" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              Complete the Look
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
