import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Gift, Package, ArrowRight, MessageCircle } from 'lucide-react';
import { mockProducts } from '../../data/products';

const Gifting = () => {
    const giftBoxes = mockProducts.filter(p => p.category === 'gift-boxes').slice(0, 3);

    return (
        <section className="py-24 bg-ivory relative overflow-hidden">
            {/* Subtle Mandala Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none origin-center scale-150">
                <svg viewBox="0 0 100 100" fill="var(--color-gold)">
                    <path d="M50 0 C60 20 80 20 100 50 C80 80 60 80 50 100 C40 80 20 80 0 50 C20 20 40 20 50 0" />
                </svg>
            </div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16 text-center lg:text-left">
                    <div className="max-w-2xl">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
                        >
                            Exquisite Gifting
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">
                            The Perfect Gift for Every Occasion
                        </h2>
                        <p className="text-gray-600 text-lg font-light leading-relaxed">
                            From royal weddings to festive celebrations, our luxury gift boxes are crafted to impress and curated with love.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center lg:justify-end gap-4 min-w-[300px]">
                        {['Diwali Hampers', 'Wedding Favors', 'Corporate Gifts', 'Festivals'].map(tag => (
                            <span key={tag} className="px-6 py-2 bg-white border border-gold/10 text-gold-deep text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {giftBoxes.map((box, idx) => (
                        <motion.div
                            key={box.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gold/5 group hover:shadow-2xl transition-all"
                        >
                            <div className="h-72 overflow-hidden">
                                <img 
                                    src={box.image} 
                                    alt={box.name} 
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8">
                                <span className="text-[10px] font-bold text-gold uppercase tracking-widest block mb-1">Premium Box</span>
                                <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">{box.name}</h3>
                                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{box.description}</p>
                                <div className="flex items-center justify-between pt-6 border-t border-gold/10">
                                    <span className="text-2xl font-bold text-charcoal">₹{box.weights[0].price}</span>
                                    <Link 
                                        to={`/product/${box.id}`}
                                        className="inline-flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-[10px] hover:text-charcoal transition-colors underline underline-offset-4"
                                    >
                                        Customize <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bulk Orders Block */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="bg-gold-deep/5 border border-gold/20 rounded-[40px] p-12 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12"
                >
                    <div className="space-y-4 text-center md:text-left z-10">
                        <div className="w-16 h-16 bg-gold text-white rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-lg shadow-gold/20">
                            <Package size={32} />
                        </div>
                        <h3 className="text-3xl md:text-4xl font-serif font-bold text-charcoal">Looking for Bulk Orders?</h3>
                        <p className="text-gray-600 max-w-md text-lg font-light">
                            We specialize in corporate gifting and luxury wedding favors tailored to your specific requirements.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 z-10 w-full md:w-auto">
                        <Link 
                            to="/gifting" 
                            className="btn-primary px-10 py-5 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-xl shadow-gold/20"
                        >
                            <Gift size={18} />
                            Customize Box
                        </Link>
                        <a 
                            href="https://wa.me/919876543210" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] text-white px-10 py-5 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center gap-3 transition-all hover:bg-[#208f48] shadow-xl shadow-[#25D366]/20"
                        >
                            <MessageCircle size={18} />
                            WhatsApp Us
                        </a>
                    </div>
                    
                    {/* Background Detail */}
                    <div className="absolute right-0 bottom-0 w-64 h-64 opacity-5 pointer-events-none translate-x-32 translate-y-32">
                        <svg viewBox="0 0 100 100" fill="currentColor">
                           <circle cx="50" cy="50" r="50" />
                        </svg>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Gifting;
