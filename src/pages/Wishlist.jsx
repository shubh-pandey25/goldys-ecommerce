import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { mockProducts } from '../data/products';
import ProductCard from '../components/ui/ProductCard';

const Wishlist = () => {
    const { wishlist } = useStore();
    const wishlistedProducts = mockProducts.filter(p => wishlist.includes(p.id));

    return (
        <section className="bg-ivory min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-8">
                <div className="text-center mb-16">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif font-bold text-charcoal mb-4"
                    >
                        Your Curated Collection
                    </motion.h1>
                    <p className="text-gray-500 font-light text-lg italic font-subheading">A gold selection of your favorites.</p>
                </div>

                {wishlistedProducts.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-[40px] border border-gold/10 shadow-xl"
                    >
                        <div className="w-24 h-24 bg-ivory rounded-full flex items-center justify-center mb-8 relative">
                           <Heart className="text-gold/20" size={48} />
                           <motion.div 
                             animate={{ scale: [1, 1.2, 1] }} 
                             transition={{ duration: 2, repeat: Infinity }}
                             className="absolute"
                           >
                             <Heart className="text-gold" size={24} fill="currentColor" />
                           </motion.div>
                        </div>
                        <h2 className="text-3xl font-serif font-bold text-charcoal mb-4">No saved items yet</h2>
                        <p className="text-gray-500 max-w-sm mb-10 leading-relaxed font-light">
                            Start exploring our world of tradition and purity to create your own curated list of favorites.
                        </p>
                        <Link 
                            to="/shop" 
                            className="btn-primary px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-3 group"
                        >
                            Explore Shop
                            <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                        <AnimatePresence>
                            {wishlistedProducts.map(product => (
                                <motion.div 
                                    key={product.id}
                                    layout
                                    exit={{ opacity: 0, scale: 0.8 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {/* Promotional Banner */}
                {wishlistedProducts.length > 0 && (
                    <div className="mt-24 p-12 bg-charcoal rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')]" />
                        <div className="space-y-4 text-center md:text-left z-10">
                            <h3 className="text-3xl font-serif font-bold text-white">Ready to take home the gold?</h3>
                            <p className="text-gray-400 font-light">Add your favorites to the cart and experience tradition.</p>
                        </div>
                        <div className="flex gap-4 z-10 w-full md:w-auto">
                            <Link 
                                to="/shop" 
                                className="btn-primary px-10 py-5 rounded-full text-xs font-bold uppercase tracking-widest flex-1 flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={18} />
                                Shop More
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Wishlist;
