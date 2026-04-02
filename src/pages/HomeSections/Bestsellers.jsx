import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../../components/ui/ProductCard';
import { mockProducts } from '../../data/products';

const Bestsellers = () => {
    // Show only Besan Sev, Mugarra, and Dalmoth
    const bestsellers = mockProducts.filter(p => [
        'namkeen-besan-sev-plain',
        'namkeen-mugarre',
        'namkeen-special-dalmoth',
        'sweets-gulab-jamun'
    ].includes(p.id));

    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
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
                        className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-charcoal hover:text-gold transition-colors"
                    >
                        View All Products <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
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

export default Bestsellers;
