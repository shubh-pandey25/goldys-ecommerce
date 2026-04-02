import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const words = "Where Every Bite Tells a Story".split(" ");

    return (
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-charcoal">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589114402660-f21ee880a149?auto=format&fit=crop&q=80&w=2000" 
                    alt="Premium Sweets"
                    className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-transparent to-charcoal/80" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')] opacity-20" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center"
                >
                    <span className="text-gold uppercase tracking-[0.3em] font-serif font-bold text-sm mb-6 block drop-shadow-lg">
                       Est. 1960 • TRADITIONAL • PREMIUM
                    </span>
                    
                    <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tight leading-tight">
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ 
                                    duration: 0.8, 
                                    delay: 0.2 + i * 0.1,
                                    ease: [0.22, 1, 0.36, 1] 
                                }}
                                className="inline-block mr-4 md:mr-6 last:mr-0 drop-shadow-2xl"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-ivory/80 text-lg md:text-xl max-w-2xl font-light mb-12 italic font-subheading"
                    >
                        Handcrafted Indian Sweets & Namkeen, Made with Generational Recipes. 
                        A taste of heritage delivered in every bite.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <Link 
                            to="/shop" 
                            className="btn-primary px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase flex items-center gap-3 group"
                        >
                            Shop Now
                            <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-2 transition-transform" />
                        </Link>
                        <Link 
                            to="/gifting" 
                            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/20 transition-all flex items-center gap-3 group"
                        >
                            <Gift size={18} className="text-gold" />
                            Explore Gifts
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/40 text-[10px] uppercase tracking-widest">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-gold"
                >
                    <ChevronDown size={24} />
                </motion.div>
            </motion.div>

            {/* Gold Rain Effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden origin-center">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-gold rounded-full opacity-30"
                        initial={{ 
                            x: Math.random() * window.innerWidth, 
                            y: -20, 
                            scale: Math.random() * 2 
                        }}
                        animate={{ 
                            y: window.innerHeight + 20, 
                            x: `calc(${Math.random() * 100}vw + ${Math.random() * 100 - 50}px)` 
                        }}
                        transition={{ 
                            duration: Math.random() * 5 + 3, 
                            repeat: Infinity, 
                            ease: "linear",
                            delay: Math.random() * 5
                        }}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;
