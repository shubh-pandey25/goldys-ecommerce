import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Star, Minus, Plus, Truck, ShieldCheck, RefreshCw, Box } from 'lucide-react';
import { useStore } from '../store/useStore';
import { mockProducts } from '../data/products';
import toast from 'react-hot-toast';
import ProductCard from '../components/ui/ProductCard';

const ProductDetail = () => {
    const { id } = useParams();
    const product = mockProducts.find(p => p.id === id);
    const { addToCart, toggleWishlist, isInWishlist } = useStore();

    const [selectedWeight, setSelectedWeight] = useState(product?.weights[0]);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        if (product) {
            setSelectedWeight(product.weights[0]);
            setQuantity(1);
        }
    }, [id, product]);

    if (!product) {
        return (
            <div className="h-screen flex flex-col items-center justify-center text-center">
                <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Product Not Found</h2>
                <Link to="/shop" className="btn-primary px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                    Back to Shop
                </Link>
            </div>
        );
    }

    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = () => {
        addToCart(product, selectedWeight, quantity);
        toast.success(`Added ${quantity} x ${product.name} to cart!`);
    };

    const handleWishlist = () => {
        toggleWishlist(product.id);
        if (!isWishlisted) {
            toast.success(`Add to wishlist!`);
        } else {
            toast.error(`Removed from wishlist`);
        }
    };

    const relatedProducts = mockProducts
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);

    return (
        <section className="bg-ivory pt-32 pb-24">
            <div className="container mx-auto px-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-12">
                   <Link to="/" className="hover:text-gold">Home</Link>
                   <span>/</span>
                   <Link to="/shop" className="hover:text-gold">Shop</Link>
                   <span>/</span>
                   <span className="text-charcoal">{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
                    {/* Left: Gallery */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        <div className="aspect-square rounded-[40px] overflow-hidden bg-white shadow-2xl border border-gold/10">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(idx => (
                                <div key={idx} className="aspect-square rounded-2xl overflow-hidden cursor-pointer border-2 border-gold/10 hover:border-gold transition-colors">
                                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-deep bg-gold/5 px-4 py-1 rounded-full border border-gold/10">
                                    {product.category}
                                </span>
                                <div className="flex items-center gap-1 text-gold">
                                    <Star size={18} fill="currentColor" />
                                    <span className="text-sm font-bold text-charcoal">{product.rating}</span>
                                    <span className="text-xs text-gray-400 ml-1">({product.reviews} Reviews)</span>
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-tight">
                                {product.name}
                            </h1>
                            <p className="text-gray-500 text-lg font-light leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-4 border-b border-gold/10 pb-6">
                            <span className="text-4xl font-bold text-charcoal tracking-tight">₹{selectedWeight.price}</span>
                            <span className="text-gray-400 text-sm font-medium line-through">₹{selectedWeight.price + 50}</span>
                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded">SAVE 15%</span>
                        </div>

                        {/* Weight Selector */}
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Select Weight</h4>
                            <div className="flex flex-wrap gap-3">
                                {product.weights.map(w => (
                                    <button 
                                        key={w.weight}
                                        onClick={() => setSelectedWeight(w)}
                                        className={`px-8 py-3 text-xs font-bold border rounded-2xl transition-all ${selectedWeight.weight === w.weight ? 'bg-gold border-gold text-white shadow-xl translate-y-[-2px]' : 'bg-white border-gold/20 text-gray-400 hover:border-gold hover:text-gold'}`}
                                    >
                                        {w.weight}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity & Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <div className="flex items-center bg-white border border-gold/10 rounded-2xl px-6 py-4 shadow-sm">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="text-gray-400 hover:text-gold transition-colors"
                                >
                                    <Minus size={20} />
                                </button>
                                <span className="w-12 text-center text-lg font-bold text-charcoal">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="text-gray-400 hover:text-gold transition-colors"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 btn-primary py-4 rounded-2xl font-bold tracking-widest uppercase shadow-2xl flex items-center justify-center gap-4 transition-all transform active:scale-95"
                            >
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>
                            <button 
                                onClick={handleWishlist}
                                className={`p-5 rounded-2xl shadow-xl transition-all border flex items-center justify-center transform active:scale-90 ${isWishlisted ? 'bg-burgundy border-burgundy text-white' : 'bg-white border-gold/20 text-charcoal hover:bg-ivory'}`}
                            >
                                <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 uppercase tracking-widest font-bold text-[8px] text-gray-500">
                             <div className="flex flex-col items-center gap-2 text-center group">
                                <Truck size={24} className="text-gold group-hover:scale-110 transition-transform" />
                                <span>Express Delivery</span>
                             </div>
                             <div className="flex flex-col items-center gap-2 text-center group">
                                <ShieldCheck size={24} className="text-gold group-hover:scale-110 transition-transform" />
                                <span>100% Pure</span>
                             </div>
                             <div className="flex flex-col items-center gap-2 text-center group">
                                <RefreshCw size={24} className="text-gold group-hover:scale-110 transition-transform" />
                                <span>Fresh Daily</span>
                             </div>
                             <div className="flex flex-col items-center gap-2 text-center group">
                                <Box size={24} className="text-gold group-hover:scale-110 transition-transform" />
                                <span>Gifting Grade</span>
                             </div>
                        </div>
                    </motion.div>
                </div>

                {/* Tabs Area */}
                <div className="border-t border-gold/10 pt-16">
                    <div className="flex gap-12 border-b border-gold/5 mb-12 overflow-x-auto no-scrollbar pb-1">
                        {['description', 'ingredients', 'storage', 'reviews'].map(tab => (
                            <button 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-xs font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-gold' : 'text-gray-400 hover:text-charcoal'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[200px]">
                        <AnimatePresence mode="wait">
                            {activeTab === 'description' && (
                                <motion.div 
                                    key="desc"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="max-w-3xl text-gray-600 font-light text-lg leading-relaxed space-y-4"
                                >
                                    <p>{product.description}</p>
                                    <p>Made using traditional methods refined over decades, our products bring the authentic taste of Jaipur culture right to your home. We use no artificial preservatives, only pure ingredients sourced directly from farmers.</p>
                                </motion.div>
                            )}
                            {activeTab === 'reviews' && (
                                <motion.div 
                                    key="reviews"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-8"
                                >
                                    <div className="flex flex-col md:flex-row gap-12 items-center bg-white p-12 rounded-[40px] border border-gold/5 shadow-xl">
                                        <div className="text-center md:text-left space-y-2">
                                            <span className="text-6xl font-serif font-bold text-charcoal">{product.rating}</span>
                                            <div className="flex gap-1 text-gold justify-center md:justify-start">
                                                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                                            </div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Based on {product.reviews} Reviews</p>
                                        </div>
                                        <div className="flex-1 space-y-3 w-full">
                                            {[5, 4, 3, 2, 1].map(stars => (
                                                <div key={stars} className="flex items-center gap-4">
                                                    <span className="text-[10px] font-bold text-gray-400 w-4">{stars}</span>
                                                    <div className="flex-1 h-1.5 bg-ivory rounded-full overflow-hidden">
                                                        <div className="h-full bg-gold" style={{ width: stars === 5 ? '85%' : stars === 4 ? '10%' : '5%' }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button className="btn-primary px-10 py-5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                                            Write a Review
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                  <div className="mt-32">
                    <h2 className="text-4xl font-serif font-bold text-charcoal mb-12">You May Also Like</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                  </div>
                )}
            </div>
        </section>
    );
};

export default ProductDetail;
