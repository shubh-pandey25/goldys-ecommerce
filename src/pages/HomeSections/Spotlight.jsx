import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/useStore';
import toast from 'react-hot-toast';
import { mockProducts } from '../../data/products';

const Spotlight = () => {
    const { addToCart } = useStore();
    
    const namkeenProducts = mockProducts.filter(p => p.category === 'namkeen').slice(0, 4);

    const handleAddToCart = (product) => {
        addToCart(product, product.weights[0], 1);
        toast.success(`Added ${product.name} to cart!`);
    };

    return (
        <section className="py-24 bg-charcoal relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')]" />
            
            <div className="container mx-auto px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
                    >
                        Crunchy Classics
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                        The Art of Namkeen
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto font-light">
                        Discover our signature range of crispy, spiced savories made with pure gram flour and hand-picked spices.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {namkeenProducts.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col md:flex-row gap-8 group hover:border-gold/30 transition-all hover:bg-white/[0.07]"
                        >
                            <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex-1 flex flex-col justify-center">
                                <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-gold transition-colors">
                                    {product.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                    {product.description}
                                </p>
                                <div className="mt-auto flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Starts from</span>
                                        <span className="text-2xl font-bold text-white">₹{product.weights[0].price}</span>
                                    </div>
                                    <button 
                                        onClick={() => handleAddToCart(product)}
                                        className="bg-gold hover:bg-gold-deep text-white p-4 rounded-2xl shadow-lg transition-all transform active:scale-90 flex items-center gap-3"
                                    >
                                        <ShoppingBag size={20} />
                                        <span className="text-xs font-bold uppercase tracking-widest hidden sm:block">Add to Cart</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link 
                        to="/shop?category=namkeen"
                        className="inline-flex items-center gap-3 text-gold text-sm font-bold uppercase tracking-[0.2em] border-b border-gold/30 pb-2 hover:text-white hover:border-white transition-all"
                    >
                        Explore All Namkeen <ShoppingBag size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Spotlight;
