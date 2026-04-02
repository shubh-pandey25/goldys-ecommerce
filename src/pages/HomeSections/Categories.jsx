import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
    const categories = [
        {
            title: "Indian Sweets",
            subtitle: "Mithai",
            image: "/gulab-jamun.png",
            link: "/shop?category=sweets"
        },
        {
            title: "Namkeen & Savories",
            subtitle: "Crispy Snacks",
            image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800",
            link: "/shop?category=namkeen"
        },
        {
            title: "Gift Boxes",
            subtitle: "Hampers",
            image: "/gift-box.png",
            link: "/gifting"
        }
    ];

    return (
        <section id="categories" className="py-24 bg-ivory relative overflow-hidden">
            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-96 h-96 opacity-5 pointer-events-none">
                <svg viewBox="0 0 200 200" fill="var(--color-gold)">
                    <path d="M40,-62.1C53.3,-55.1,66.3,-46,74.2,-33.7C82.2,-21.3,85,-5.7,82.4,9.2C79.8,24,71.8,38.1,61.1,49.2C50.4,60.3,37.1,68.4,22.8,72.6C8.5,76.8,-6.8,77,-21.8,73.1C-36.8,69.2,-51.5,61.1,-62.8,49.7C-74.1,38.3,-82,23.6,-84.4,8.1C-86.8,-7.4,-83.7,-23.7,-74.6,-36.8C-65.5,-49.9,-50.4,-59.8,-35.6,-66.1C-20.8,-72.4,-10.4,-75,2.4,-78.7C15.2,-82.4,30.3,-87.3,40,-62.1Z" transform="translate(100 100)" />
                </svg>
            </div>

            <div className="container mx-auto px-8">
                <div className="text-center mb-16">
                    <motion.h4 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4"
                    >
                        Our Collections
                    </motion.h4>
                    <motion.h2 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-charcoal"
                    >
                        Explore Our World
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative h-[450px] group overflow-hidden rounded-2xl shadow-lg border border-gold/10"
                        >
                            <img 
                                src={cat.image} 
                                alt={cat.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                            
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                <span className="text-gold-light text-[10px] font-bold uppercase tracking-widest mb-2 block">{cat.subtitle}</span>
                                <h3 className="text-2xl font-serif font-bold text-white mb-6 leading-tight">{cat.title}</h3>
                                <Link 
                                    to={cat.link}
                                    className="inline-flex items-center gap-2 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:text-gold transition-colors"
                                >
                                    Explore <ArrowRight size={14} />
                                </Link>
                                
                                {/* Hover border glow */}
                                <div className="absolute inset-x-0 bottom-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
