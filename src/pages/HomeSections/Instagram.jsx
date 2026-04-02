import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';

const InstagramFeed = () => {
    const feedImages = [
        "https://images.unsplash.com/photo-1549463515-052c3c6f17e3?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1627964434685-613d964de1cb?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1621213143717-3fdd900b904d?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1589114402660-f21ee880a149?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1590005354167-6da97ce2311c?auto=format&fit=crop&q=80&w=800"
    ];

    return (
        <section className="py-24 bg-ivory">
            <div className="container mx-auto px-8">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16 text-center md:text-left gap-6">
                    <div>
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
                        >
                            Social Circle
                        </motion.span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-4">
                            Follow Us @goldys.official
                        </h2>
                        <p className="text-gray-500 font-light">Join our journey and get a peek into our kitchens.</p>
                    </div>
                    <a 
                        href="#" 
                        className="btn-primary px-10 py-4 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all transform active:scale-95 shadow-xl shadow-gold/10"
                    >
                        {/* Instagram icon removed due to missing export in lucide-react */}
                        Follow on Instagram
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {feedImages.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            viewport={{ once: true }}
                            className="relative group aspect-square overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                        >
                            <img 
                                src={img} 
                                alt={`Instagram post ${idx + 1}`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gold-deep/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                                <div className="flex flex-col items-center text-white">
                                    <Heart size={24} fill="white" />
                                    <span className="text-xs font-bold mt-2">1.2k</span>
                                </div>
                                <div className="flex flex-col items-center text-white">
                                    <MessageCircle size={24} fill="white" />
                                    <span className="text-xs font-bold mt-2">48</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
