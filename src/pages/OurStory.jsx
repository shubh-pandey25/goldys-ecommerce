import React from 'react';
import { motion } from 'framer-motion';
import { History, Heart, ShieldCheck, Trophy, ArrowDown } from 'lucide-react';

const OurStory = () => {
    const timeline = [
        { year: '1960', event: 'The first shop opens in Bareilly, Uttar Pradesh, with a focus on traditionality.', icon: History },
        { year: '1995', event: 'Expanded into premium Namkeen and Savories, bringing artisan snacks to a wider audience.', icon: Trophy },
        { year: '2000', event: 'Legacy continues as the third generation joins, modernizing packaging while preserving recipes.', icon: Heart },
        { year: '2026', event: 'Launching GOLDYS Online – delivering heritage to every corner of India.', icon: ShieldCheck }
    ];

    return (
        <section className="bg-ivory pt-32 pb-24 overflow-hidden">
            <div className="container mx-auto px-8">
                {/* Hero Header */}
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
                    >
                        Our Legacy
                    </motion.span>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-charcoal mb-8 leading-tight"
                    >
                        Crafted with Tradition, Perfected Over Decades
                    </motion.h1>
                    <p className="text-gray-500 text-xl font-light leading-relaxed italic font-subheading">
                        At Goldys, our story is more than just about sweets; it's about a family’s passion for purity and heritage.
                    </p>
                </div>

                {/* Editorial Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-[600px] rounded-[40px] overflow-hidden shadow-2xl border border-gold/10"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1590005354167-6da97ce2311c?auto=format&fit=crop&q=80&w=1200" 
                            alt="The beginning" 
                            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gold/5 mix-blend-overlay" />
                    </motion.div>
                    <div className="space-y-8 max-w-lg">
                        <h2 className="text-4xl font-serif font-bold text-charcoal leading-tight">The Purest Beginnings</h2>
                        <div className="space-y-4 text-gray-500 font-light leading-relaxed text-lg">
                            <p>Founded in 1960 in the heart of Bareilly, Goldys was born out of a simple pursuit: to make namkeens that are as pure as the ingredients they contain. In an era of mass production, we chose the path of craftsmanship.</p>
                            <p>Our founder, Shri Shambhoo Pandey, spent years perfecting the ratios of ghee, sugar, and flour to ensure every bite felt like a royal celebration. This was the birth of 'the gold standard' of Indian namkeens.</p>
                        </div>
                        <div className="pt-8 border-l-4 border-gold bg-gold/5 rounded-r-2xl p-6 italic text-charcoal/80 font-subheading text-xl">
                            "Innovation should never come at the cost of tradition."
                        </div>
                    </div>
                </div>

                {/* Timeline */}
                <div className="relative py-24 mb-32">
                   <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gold/20 hidden md:block" />
                   <div className="space-y-24">
                       {timeline.map((item, idx) => (
                           <motion.div 
                               key={idx}
                               initial={{ opacity: 0, y: 30 }}
                               whileInView={{ opacity: 1, y: 0 }}
                               viewport={{ once: true }}
                               transition={{ delay: idx * 0.1 }}
                               className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse text-right'}`}
                           >
                               <div className="flex-1 space-y-4">
                                   <span className="text-5xl font-serif font-bold text-gold opacity-50">{item.year}</span>
                                   <p className="text-gray-600 font-light text-lg max-w-sm mx-auto md:mx-0">{item.event}</p>
                               </div>
                               <div className="relative z-10 w-16 h-16 bg-white border-2 border-gold/20 rounded-full flex items-center justify-center shadow-xl group">
                                   <item.icon className="text-gold group-hover:scale-110 transition-transform" />
                               </div>
                               <div className="flex-1 hidden md:block" />
                           </motion.div>
                       ))}
                   </div>
                </div>

                {/* Values Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Values that Define Us</h2>
                    <p className="text-gray-400 font-light italic font-subheading">Purity In Every Step</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-32">
                   {[
                       { title: 'Purity', desc: 'No compromises on ingredients. Only 100% pure desi ghee and fresh components.', icon: ShieldCheck },
                       { title: 'Tradition', desc: 'Preserving recipes passed down through generations with no shortcuts.', icon: History },
                       { title: 'Craftsmanship', desc: 'Every product is handmade with artistic attention to detail.', icon: Trophy },
                       { title: 'Love', desc: 'The most important ingredient in every box we ship across India.', icon: Heart }
                   ].map(v => (
                       <div key={v.title} className="bg-white p-8 rounded-3xl border border-gold/10 text-center space-y-4 hover:shadow-xl transition-all">
                           <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mx-auto text-gold">
                               <v.icon size={24} />
                           </div>
                           <h3 className="text-xl font-serif font-bold text-charcoal">{v.title}</h3>
                           <p className="text-gray-500 text-sm font-light leading-relaxed">{v.desc}</p>
                       </div>
                   ))}
                </div>
                
                {/* Last Segment */}
                <div className="text-center py-24 bg-white rounded-[40px] shadow-2xl border border-gold/10 relative overflow-hidden group">
                     <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')]" />
                     <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }} className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                         <span className="font-accent text-xl">G</span>
                     </motion.div>
                     <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">Our Future is Your Trust</h2>
                     <p className="text-gray-500 max-w-2xl mx-auto font-light leading-relaxed mb-12">
                         As we move forward, we carry our heritage with us. Thank you for making us a part of your celebrations and for trusting GOLDYS with your most precious moments.
                     </p>
                     <p className="text-gold font-bold tracking-[0.2em] uppercase text-[10px]">GOLDYS • SINCE 1960 • JAIPUR</p>
                </div>
            </div>
        </section>
    );
};

export default OurStory;
