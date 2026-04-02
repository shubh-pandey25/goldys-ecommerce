import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Trophy, Users, ShieldCheck } from 'lucide-react';
import ProductCard from '../../components/ui/ProductCard';
import { mockProducts } from '../../data/products';

export const Bestsellers = () => {
    // Filter top 4-8 products for bestsellers
    const bestsellers = mockProducts.filter(p => p.tags.includes('Bestseller')).slice(0, 8);

    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-4 block"
                        >
                            Most Loved
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal flex items-center gap-4">
                            Our Bestsellers
                            <div className="h-[2px] w-24 bg-gold hidden md:block" />
                        </h2>
                    </div>
                    <Link 
                        to="/shop" 
                        className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-charcoal hover:text-gold transition-colors"
                    >
                        View All Products <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {bestsellers.map((product, idx) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export const BrandStory = () => {
    const stats = [
        { label: 'Years of Legacy', value: 38, icon: Clock, suffix: '+' },
        { label: 'Varieties', value: 50, icon: Trophy, suffix: '+' },
        { label: 'Happy Customers', value: 1, icon: Users, suffix: ' Lakh+' },
        { label: 'Pure Ingredients', value: 100, icon: ShieldCheck, suffix: '%' },
    ];

    return (
        <section className="py-24 bg-ivory overflow-hidden">
            <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Column */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        <div className="absolute -inset-4 border-2 border-gold/20 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-0 duration-700" />
                        <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                            <img 
                                src="/heritage.png" 
                                alt="Our Heritage" 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gold/10 mix-blend-overlay" />
                        </div>
                        {/* Decorative floating badge */}
                        <motion.div 
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl border border-gold/10 hidden md:block"
                        >
                            <span className="block text-4xl font-serif font-bold text-gold mb-1">1960</span>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-charcoal opacity-60">The Journey Began</span>
                        </motion.div>
                    </motion.div>

                    {/* Text Column */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Our Heritage</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6 leading-tight">
                                Rooted in Tradition, Perfected Over Decades
                            </h2>
                            <div className="space-y-4 text-gray-600 leading-relaxed text-lg font-light">
                                <p>
                                    At Goldys, we believe that the soul of Indian cuisine lies in its authenticity. What started as a small family kitchen in 1985 has grown into a legacy of taste and quality.
                                </p>
                                <p>
                                    Every piece of Kaju Katli, every strand of Besan Sev, and every handmade Mungodi carries with it the warmth of generational recipes and the goodness of 100% pure ingredients.
                                </p>
                            </div>
                        </motion.div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-8 pt-8">
                            {stats.map((stat, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex flex-col gap-2"
                                >
                                    <div className="flex items-center gap-3">
                                        <stat.icon className="text-gold" size={24} />
                                        <span className="text-3xl font-serif font-bold text-charcoal">
                                           {stat.value}{stat.suffix}
                                        </span>
                                    </div>
                                    <span className="text-xs uppercase tracking-widest font-bold text-gray-400">{stat.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8 px-4 border-l-4 border-gold bg-gold/5 rounded-r-2xl italic text-charcoal/70 font-subheading text-xl">
                            "Delivering gold isn't just a tagline, it's our promise of purity in every bite."
                        </div>

                        <div className="pt-6">
                            <Link 
                                to="/story" 
                                className="inline-flex items-center gap-4 text-sm font-bold uppercase tracking-[0.2em] text-charcoal hover:text-gold transition-colors group"
                            >
                                Read Our Full Story
                                <span className="h-[2px] w-12 bg-gold group-hover:w-20 transition-all" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
