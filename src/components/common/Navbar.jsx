import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { getCartItemCount, toggleCart, wishlist } = useStore();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Our Story', path: '/story' },
        { name: 'Gifting', path: '/gifting' },
        { name: 'Contact', path: '/contact' },
    ];

    const itemCount = getCartItemCount();

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'top-0 py-2 bg-glass shadow-sm shadow-gold/10' : 'top-9 py-4 md:py-6 bg-transparent'}`}>
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex flex-col items-center group">
                        <motion.div 
                          className="w-6 h-6 mb-[-4px] text-gold"
                          animate={{ rotateY: [0, 360] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                          </svg>
                        </motion.div>
                        <span className="font-accent text-2xl md:text-3xl font-bold tracking-tighter text-charcoal group-hover:text-gold transition-colors">GOLDYS</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.name} 
                                to={link.path}
                                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-gold ${location.pathname === link.path ? 'text-gold underline underline-offset-8 decoration-2' : 'text-charcoal'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-4 md:gap-6">
                        <button className="p-2 hover:bg-gold/10 rounded-full transition-colors hidden md:block">
                            <Search size={22} className="text-charcoal" />
                        </button>
                        <Link to="/wishlist" className="p-2 hover:bg-gold/10 rounded-full transition-colors relative">
                            <Heart size={22} className="text-charcoal" />
                            {wishlist.length > 0 && (
                              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-burgundy rounded-full border-2 border-white"></span>
                            )}
                        </Link>
                        <button 
                          onClick={toggleCart}
                          className="p-2 hover:bg-gold/10 rounded-full transition-colors relative"
                        >
                            <ShoppingBag size={22} className="text-charcoal" />
                            {itemCount > 0 && (
                                <motion.span 
                                    key={itemCount}
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-gold-deep text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white"
                                >
                                    {itemCount}
                                </motion.span>
                            )}
                        </button>
                        <button 
                            className="lg:hidden p-2 hover:bg-gold/10 rounded-full transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} className="text-charcoal" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
                    >
                        <div className="flex items-center justify-between mb-12">
                            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="font-accent text-3xl font-bold tracking-tighter text-charcoal">GOLDYS</Link>
                            <button 
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="p-2 hover:bg-gold/10 rounded-full transition-colors"
                            >
                                <X size={32} className="text-charcoal" />
                            </button>
                        </div>
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link, idx) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 + idx * 0.05 }}
                                >
                                    <Link 
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-3xl font-serif text-charcoal hover:text-gold transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                        <div className="mt-auto pt-12 pb-8 border-t border-gold/10 flex flex-col gap-4">
                            <div className="flex items-center gap-4 text-gray-500">
                                <Search size={24} />
                                <span className="text-lg">Search products...</span>
                            </div>
                            <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-4 text-gray-500">
                                <Heart size={24} />
                                <span className="text-lg">Your Wishlist</span>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
