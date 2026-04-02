import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown, SlidersHorizontal, Search } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { mockProducts } from '../data/products';

const Shop = () => {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';

    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [priceRange, setPriceRange] = useState([0, 2000]);
    const [activeWeights, setActiveWeights] = useState([]);
    const [sortBy, setSortBy] = useState('popular');
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const categories = ['all', 'sweets', 'namkeen', 'gift-boxes', 'seasonal'];
    const weights = ['100g', '250g', '500g', '1kg'];

    // Filtering Logic
    const filteredProducts = useMemo(() => {
        let result = [...mockProducts];

        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchQuery) {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        result = result.filter(p => {
            const minPrice = Math.min(...p.weights.map(w => w.price));
            return minPrice >= priceRange[0] && minPrice <= priceRange[1];
        });

        if (activeWeights.length > 0) {
            result = result.filter(p => p.weights.some(w => activeWeights.includes(w.weight)));
        }

        if (sortBy === 'price-low') {
            result.sort((a, b) => Math.min(...a.weights.map(w => w.price)) - Math.min(...b.weights.map(w => w.price)));
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => Math.min(...b.weights.map(w => w.price)) - Math.min(...a.weights.map(w => w.price)));
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [activeCategory, priceRange, activeWeights, sortBy, searchQuery]);

    useEffect(() => {
      setActiveCategory(initialCategory);
    }, [initialCategory]);

    const toggleWeight = (w) => {
        setActiveWeights(prev => 
            prev.includes(w) ? prev.filter(item => item !== w) : [...prev, w]
        );
    };

    return (
        <section className="bg-ivory min-h-screen pt-32 pb-24">
            <div className="container mx-auto px-8">
                {/* Hero Header */}
                <div className="text-center mb-16">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif font-bold text-charcoal mb-4"
                    >
                        Explore Our Collection
                    </motion.h1>
                    <div className="flex items-center justify-center gap-2 text-gold font-bold uppercase tracking-widest text-[10px]">
                        <span>HOME</span>
                        <span>/</span>
                        <span className="text-charcoal opacity-40 uppercase tracking-widest">SHOP</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 py-6 border-y border-gold/10">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <button 
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="bg-white border border-gold/20 px-6 py-3 rounded-full flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-charcoal hover:shadow-lg transition-all"
                        >
                            <SlidersHorizontal size={16} className="text-gold" />
                            Filters
                            {isFilterOpen ? <X size={14} /> : <ChevronDown size={14} />}
                        </button>
                        
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search products..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-white border border-gold/10 pl-12 pr-6 py-3 rounded-full text-sm focus:outline-none focus:border-gold transition-colors w-[250px]"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sort By</span>
                        <select 
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white border border-gold/10 px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest text-charcoal focus:outline-none focus:border-gold transition-colors cursor-pointer"
                        >
                            <option value="popular">Popularity</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                        </select>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-4 hidden md:block">
                            {filteredProducts.length} Products
                        </span>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar Drawer Animation */}
                    <AnimatePresence>
                        {isFilterOpen && (
                            <motion.aside 
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: 300, opacity: 1 }}
                                exit={{ width: 0, opacity: 0 }}
                                className="hidden lg:block space-y-10 border-r border-gold/10 pr-10 overflow-hidden"
                            >
                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal flex items-center justify-between">
                                        Category
                                        <Filter size={14} className="text-gold" />
                                    </h4>
                                    <div className="flex flex-col gap-2">
                                        {categories.map(cat => (
                                            <button 
                                                key={cat}
                                                onClick={() => setActiveCategory(cat)}
                                                className={`text-left py-2 text-sm font-medium transition-colors hover:text-gold capitalize ${activeCategory === cat ? 'text-gold' : 'text-gray-500'}`}
                                            >
                                                {cat.replace('-', ' ')}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal">Price Range</h4>
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="2000" 
                                        step="100"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                        className="w-full accent-gold h-1 bg-gold/20 rounded-full"
                                    />
                                    <div className="flex justify-between text-[10px] font-bold text-gray-400">
                                        <span>₹0</span>
                                        <span>₹{priceRange[1]}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-charcoal">Weight</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {weights.map(w => (
                                            <button 
                                                key={w}
                                                onClick={() => toggleWeight(w)}
                                                className={`px-4 py-2 text-[10px] font-bold border rounded-full transition-all ${activeWeights.includes(w) ? 'bg-gold border-gold text-white shadow-md' : 'bg-white border-gold/20 text-gray-400 hover:border-gold hover:text-gold'}`}
                                            >
                                                {w}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <button 
                                  onClick={() => {setActiveCategory('all'); setPriceRange([0, 2000]); setActiveWeights([]);}}
                                  className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-burgundy hover:underline mt-12"
                                >
                                  Clear Filters
                                </button>
                            </motion.aside>
                        )}
                    </AnimatePresence>

                    {/* Mobile Filters Drawer would go here (omitted for brevity, assume grid handles layout) */}

                    {/* Product Grid */}
                    <div className="flex-1">
                        {filteredProducts.length === 0 ? (
                            <div className="h-[400px] flex flex-col items-center justify-center text-center">
                                <motion.div 
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="w-24 h-24 bg-gold/5 rounded-full flex items-center justify-center mb-6"
                                >
                                    <X className="text-gold" size={40} />
                                </motion.div>
                                <h3 className="text-2xl font-serif font-bold text-charcoal mb-2">No Products Found</h3>
                                <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
                                <button 
                                    onClick={() => {setActiveCategory('all'); setPriceRange([0, 2000]); setActiveWeights([]); setSearchQuery("")}}
                                    className="btn-primary mt-8 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        ) : (
                            <motion.div 
                                layout
                                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
                            >
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Shop;
