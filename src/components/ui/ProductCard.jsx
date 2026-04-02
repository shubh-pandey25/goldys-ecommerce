import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
    const [selectedWeight, setSelectedWeight] = useState(product.weights[0]);
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const [isHovered, setIsHovered] = useState(false);

    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, selectedWeight, 1);
        toast.success(`Added ${product.name} (${selectedWeight.weight}) to cart!`);
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product.id);
        if (!isWishlisted) {
            toast.success(`Add ${product.name} to wishlist!`);
        } else {
            toast.error(`Removed from wishlist`);
        }
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gold/5 flex flex-col h-full ring-1 ring-gold/10"
        >
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden bg-ivory">
                <Link to={`/product/${product.id}`}>
                    <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </Link>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.tags.map(tag => (
                        <span key={tag} className="bg-gold-deep/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg backdrop-blur-sm">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Quick Actions Overlay */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center gap-3"
                        >
                            <Link 
                                to={`/product/${product.id}`}
                                className="bg-white p-3 rounded-full text-charcoal hover:bg-gold hover:text-white transition-all shadow-xl scale-90 hover:scale-100"
                            >
                                <Eye size={20} />
                            </Link>
                            <button 
                                onClick={handleWishlist}
                                className={`p-3 rounded-full shadow-xl transition-all scale-90 hover:scale-100 ${isWishlisted ? 'bg-burgundy text-white' : 'bg-white text-charcoal hover:bg-burgundy hover:text-white'}`}
                            >
                                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-gold-deep font-bold">{product.category}</span>
                    <div className="flex items-center gap-1 text-gold">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold text-charcoal">{product.rating}</span>
                    </div>
                </div>

                <Link to={`/product/${product.id}`} className="block">
                    <h3 className="text-lg font-serif font-bold text-charcoal leading-tight mb-2 group-hover:text-gold transition-colors line-clamp-1">
                        {product.name}
                    </h3>
                </Link>
                
                <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed h-8">
                    {product.description}
                </p>

                {/* Weight Selector */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {product.weights.map(w => (
                        <button 
                            key={w.weight}
                            onClick={() => setSelectedWeight(w)}
                            className={`px-3 py-1 text-[10px] font-bold border rounded-full transition-all ${selectedWeight.weight === w.weight ? 'bg-gold border-gold text-white shadow-md' : 'border-gray-200 text-gray-400 hover:border-gold hover:text-gold'}`}
                        >
                            {w.weight}
                        </button>
                    ))}
                </div>

                {/* Price & Add to Cart */}
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gold/10">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-medium">Price</span>
                        <span className="text-xl font-bold text-charcoal tracking-tight">₹{selectedWeight.price}</span>
                    </div>
                    
                    <button 
                        onClick={handleAddToCart}
                        className="btn-primary p-3 rounded-xl shadow-lg flex items-center justify-center transform active:scale-90 transition-transform"
                        aria-label="Add to cart"
                    >
                        <ShoppingBag size={20} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
