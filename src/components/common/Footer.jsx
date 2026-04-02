import React from 'react';
import { motion } from 'framer-motion';
import { Play, Send, MapPin, Phone, Mail, CreditCard, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-charcoal text-white pt-20 pb-10">
            <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link to="/" className="flex flex-col items-start group">
                            <motion.div 
                              className="w-6 h-6 mb-[-4px] text-gold"
                              initial={{ rotateY: 0 }}
                              whileHover={{ rotateY: 360 }}
                              transition={{ duration: 0.8 }}
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                                </svg>
                            </motion.div>
                            <span className="font-accent text-3xl font-bold tracking-tighter text-white">GOLDYS</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Crafted with tradition, delivered with gold. Since 1960, we've been bringing the finest Indian sweets and namkeen to your doorstep.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Share2, Play].map((Icon, i) => (
                                <motion.a 
                                    key={i}
                                    href="#" 
                                    whileHover={{ y: -5, color: '#C9A84C' }}
                                    className="p-2 border border-gray-700 rounded-full text-gray-400 transition-colors"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-serif font-bold text-gold">Explore</h4>
                        <ul className="space-y-4">
                            {['Shop All', 'Bestsellers', 'Gifting', 'Our Story', 'Terms & Conditions', 'Privacy Policy'].map(link => (
                                <li key={link}>
                                    <Link to={`/${link.toLowerCase().replace(/ /g, '-')}`} className="text-gray-400 text-sm hover:text-white transition-colors">{link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-serif font-bold text-gold">Categories</h4>
                        <ul className="space-y-4">
                            {['Sweets', 'Namkeen', 'Gift Boxes', 'Seasonal Specials', 'Dry Fruits', 'Beverages'].map(cat => (
                                <li key={cat}>
                                    <Link to="/shop" className="text-gray-400 text-sm hover:text-white transition-colors">{cat}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-serif font-bold text-gold">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 group">
                                <MapPin size={18} className="text-gold mt-1" />
                                <span className="text-gray-400 text-sm group-hover:text-white transition-colors cursor-pointer">
                                  29,Shahbad Deewan Khana,Bareilly
                                </span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Phone size={18} className="text-gold" />
                                <span className="text-gray-400 text-sm group-hover:text-white transition-colors cursor-pointer">
                                  +91 8077411986
                                </span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Mail size={18} className="text-gold" />
                                <span className="text-gray-400 text-sm group-hover:text-white transition-colors cursor-pointer">
                                  hello@goldys.official
                                </span>
                            </li>
                            <div className="pt-2">
                              <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">We Accept</p>
                              <div className="flex gap-2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair">
                                <CreditCard size={24} />
                                <div className="w-10 h-6 bg-gray-700 rounded flex items-center justify-center font-bold text-[8px]">UPI</div>
                                <div className="w-10 h-6 bg-gray-700 rounded flex items-center justify-center font-bold text-[8px]">VISA</div>
                                <div className="w-10 h-6 bg-gray-700 rounded flex items-center justify-center font-bold text-[8px]">AMEX</div>
                              </div>
                            </div>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Substrip */}
                <div className="border-y border-gray-800 py-10 flex flex-col items-center lg:flex-row lg:justify-between gap-8 text-center lg:text-left">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">Join the Goldys Circle</h3>
                    <p className="text-gray-400 text-sm">Subscribe to get seasonal updates and exclusive offers before everyone else.</p>
                  </div>
                  <div className="flex w-full lg:w-auto max-w-md">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 bg-gray-900 border border-gray-800 px-6 py-4 rounded-l-xl text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                    <button className="bg-gold hover:bg-gold-deep text-white px-8 py-4 rounded-r-xl transition-all flex items-center gap-2">
                       <Send size={18} />
                       <span className="font-bold tracking-wide uppercase text-xs">Subscribe</span>
                    </button>
                  </div>
                </div>

                {/* Copyright Line */}
                <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600">
                  <p>© 2025 Goldys. All rights reserved.</p>
                  <div className="flex gap-8">
                    <span>Terms of Service</span>
                    <span>Privacy Policy</span>
                    <span>Shipping Policy</span>
                  </div>
                  <p>Handcrafted with ♥ in India</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
