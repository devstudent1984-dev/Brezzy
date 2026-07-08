import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { motion } from 'motion/react';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 ease-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black rounded-sm shadow-sm">
            {product.discount}% OFF
          </div>
        )}
        {(product.newArrival || product.trending) && (
          <div className="absolute top-3 right-3 z-10 bg-black text-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-sm">
            {product.newArrival ? 'NEW' : 'TRENDING'}
          </div>
        )}
        
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out",
              isHovered && product.images[1] ? "opacity-0" : "opacity-100"
            )}
          />
          {product.images[1] && (
            <img 
              src={product.images[1]} 
              alt={`${product.name} alternate`} 
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out scale-105",
                isHovered ? "opacity-100 scale-100" : "opacity-0"
              )}
            />
          )}
        </Link>

        {/* Quick actions overlay */}
        <div className={cn(
          "absolute bottom-0 left-0 w-full p-4 flex gap-2 translate-y-full opacity-0 transition-all duration-300 ease-out z-20",
          isHovered && "translate-y-0 opacity-100"
        )}>
          <Link 
            to={`/product/${product.id}`}
            className="flex-1 bg-white text-black text-xs font-semibold py-3 text-center uppercase tracking-wider hover:bg-black hover:text-white transition-colors rounded-sm shadow-lg"
          >
            Quick View
          </Link>
          <button 
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className="bg-white p-3 flex items-center justify-center hover:bg-gray-50 transition-colors rounded-sm shadow-lg group/btn"
          >
            <Heart size={18} className={cn("transition-colors", isWishlisted ? "fill-black text-black" : "text-gray-900 group-hover/btn:text-black")} />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{product.brand}</p>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-gray-700">{product.rating}</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`} className="group-hover:text-gray-600 transition-colors">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-1 mb-2">{product.name}</h3>
        </Link>
        
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-base font-bold text-gray-900">{formatPrice(product.price)}</span>
              {product.mrp > product.price && (
                <span className="text-xs text-gray-400 line-through">{formatPrice(product.mrp)}</span>
              )}
            </div>
          </div>
          {/* Color swatches preview */}
          <div className="flex -space-x-1">
             {product.colors.slice(0, 3).map((color, i) => (
                <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: color.toLowerCase().split('/')[0] === 'white' ? '#f3f4f6' : color.toLowerCase().split('/')[0] }} title={color} />
             ))}
             {product.colors.length > 3 && (
               <div className="w-4 h-4 rounded-full border border-white bg-gray-100 flex items-center justify-center text-[8px] text-gray-600">
                 +
               </div>
             )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
