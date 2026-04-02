import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Package, ArrowRight, MessageCircle, Heart, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { mockProducts } from '../data/products';
import ProductCard from '../components/ui/ProductCard';

const Gifting = () => {
    const [activeTab, setActiveTab] = useState('Diwali');
    const giftBoxes = mockProducts.filter(p => p.category === 'gift-boxes');
    
    const occasions = ['Diwali', 'Weddings', 'Corporate', 'Eid', 'Birthdays'];

    const steps = [
        { title: 'Choose Box', icon: Gift, desc: 'Select from our luxury gift box collection.' },
        { title: 'Choose Items', icon: Package, desc: 'Curate your own combination of sweets and namkeen.' },
        { title: 'Personalize', icon: Heart, desc: 'Add a handwritten note and beautiful wrapping.' }
    ];

    return (
        <section className="bg-ivory pt-32 pb-24">
            <div className="container mx-auto px-8">
                {/* Hero */}
                <div className="max-w-4xl mx-auto text-center mb-24 relative">
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-gold/10 rounded-full blur-[80px] -z-10" />
                    <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block"
                    >
                        The Art of Giving
                    </motion.span>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-charcoal mb-8 leading-tight"
                    >
                        Give the Gift of Taste
                    </motion.h1>
                    <p className="text-gray-400 text-xl font-light leading-relaxed italic font-subheading mx-auto max-w-2xl">
                        Exquisite, handcrafted, and purely tradition – make every occasion unforgettable with GOLDYS luxury gift boxes.
                    </p>
                </div>

                {/* Gift Box Builder UI Mockup */}
                <div className="bg-white rounded-[60px] p-12 md:p-20 shadow-2xl border border-gold/10 mb-32 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 opacity-5 pointer-events-none translate-x-32 -translate-y-32">
                        <Sparkles className="text-gold w-full h-full" />
                    </div>
                    
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold text-charcoal mb-6">Create Your Custom Box</h2>
                        <p className="text-gray-400 font-light">Experience the joy of curating a gift exactly as you like it.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="absolute top-12 left-0 right-0 h-px bg-gold/20 hidden md:block" />
                        
                        {steps.map((step, idx) => (
                            <div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-6 group">
                                <div className="w-24 h-24 bg-ivory rounded-[32px] flex items-center justify-center text-gold border-2 border-gold/10 group-hover:border-gold transition-all duration-500 shadow-xl shadow-gold/5 group-hover:shadow-gold/20">
                                    <step.icon size={32} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-serif font-bold text-charcoal">{step.title}</h3>
                                    <p className="text-gray-400 text-sm font-light leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
                                </div>
                                <div className="w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
                                    0{idx + 1}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                         <button className="btn-primary px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center mx-auto gap-4 transition-all transform active:scale-95 shadow-2xl">
                             Start Building Now
                             <ArrowRight size={18} />
                         </button>
                    </div>
                </div>

                {/* Occasion Tabs */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-charcoal mb-4">Unforgettable Moments</h2>
                    <p className="text-gray-400 font-light italic font-subheading mb-12">Luxury for Every Milestone</p>
                    
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
                        {occasions.map(occ => (
                            <button 
                                key={occ}
                                onClick={() => setActiveTab(occ)}
                                className={`px-10 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${activeTab === occ ? 'bg-gold border-gold text-white shadow-xl translate-y-[-2px]' : 'bg-white border-gold/10 text-gray-400 hover:border-gold hover:text-gold'}`}
                            >
                                {occ}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
                    {giftBoxes.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>

                {/* Corporate / Bulk Inquiries Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <span className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] block">Corporate & Bulk</span>
                        <h2 className="text-5xl font-serif font-bold text-charcoal leading-tight">Elevate Your Corporate Gifting Game</h2>
                        <div className="space-y-4 text-gray-500 font-light leading-relaxed text-lg">
                            <p>From client appreciation to festive gifts for employees, our corporate gifting solutions are designed for those who appreciate pure quality and tradition. We offer custom branding, logistics management, and pan-India delivery.</p>
                            <ul className="space-y-3 pt-4">
                                {['Custom Branding & Personalization', 'Premium Eco-Friendly Packaging', 'Pan-India Delivery Logistics', 'Dedicated Account Support'].map(fe => (
                                    <li key={fe} className="flex items-center gap-3 text-charcoal/80 font-bold text-xs uppercase tracking-widest">
                                        <CheckCircle2 size={16} className="text-gold" />
                                        {fe}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="pt-8">
                            <a 
                                href="https://wa.me/919876543210" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] text-white px-12 py-5 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center w-full sm:w-auto gap-4 transition-all hover:bg-[#208f48] shadow-2xl"
                            >
                                <MessageCircle size={20} />
                                Inquire via WhatsApp
                            </a>
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative rounded-[40px] overflow-hidden shadow-2xl h-[600px] border border-gold/10"
                    >
                        <img 
                            src="https://images.unsplash.com/photo-1549463515-052c3c6f17e3?auto=format&fit=crop&q=80&w=1200" 
                            alt="Corporate Gift Box" 
                            className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gold/5 mix-blend-overlay" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Gifting;
