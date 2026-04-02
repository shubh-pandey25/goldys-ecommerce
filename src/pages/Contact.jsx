import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, MessageCircle, Clock, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({ name: '', email: '', phone: '', message: '' });
            toast.success('Message sent! We will get back to you soon.');
        }, 1500);
    };

    return (
        <section className="bg-ivory pt-32 pb-24 relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5 origin-center scale-150 -translate-y-1/2">
                <svg viewBox="0 0 100 100" fill="var(--color-gold)">
                    <path d="M50 0 L100 50 L50 100 L0 50 Z" />
                </svg>
            </div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-24 relative">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block"
                    >
                        Get in Touch
                    </motion.span>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-charcoal mb-8 leading-tight"
                    >
                        We’d Love to Hear from You
                    </motion.h1>
                    <p className="text-gray-400 text-xl font-light leading-relaxed italic font-subheading mx-auto max-w-2xl">
                        Whether it’s a bulk order or just a sweet hello, reach out and let’s start a conversation.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Contact Info */}
                    <div className="space-y-12 h-full flex flex-col justify-between">
                        <div className="space-y-10">
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex gap-6 group"
                            >
                                <div className="w-16 h-16 bg-white rounded-3xl border-2 border-gold/10 group-hover:border-gold transition-all duration-500 shadow-xl shadow-gold/5 flex items-center justify-center text-gold">
                                    <MapPin size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-serif font-bold text-charcoal">Main Heritage Store</h3>
                                    <p className="text-gray-500 text-lg font-light leading-relaxed max-w-xs">
                                        29,Shahbad Deewan Khana,Bareilly
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="flex gap-6 group"
                            >
                                <div className="w-16 h-16 bg-white rounded-3xl border-2 border-gold/10 group-hover:border-gold transition-all duration-500 shadow-xl shadow-gold/5 flex items-center justify-center text-gold">
                                    <Phone size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-serif font-bold text-charcoal">Phone & WhatsApp</h3>
                                    <p className="text-gray-500 text-lg font-light leading-relaxed">
                                        +91 8077411986 (Toll Free)
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex gap-6 group"
                            >
                                <div className="w-16 h-16 bg-white rounded-3xl border-2 border-gold/10 group-hover:border-gold transition-all duration-500 shadow-xl shadow-gold/5 flex items-center justify-center text-gold">
                                    <Mail size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-serif font-bold text-charcoal">Email Inquiry</h3>
                                    <p className="text-gray-500 text-lg font-light leading-relaxed">
                                        hello@goldys.official
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="flex gap-6 group"
                            >
                                <div className="w-16 h-16 bg-white rounded-3xl border-2 border-gold/10 group-hover:border-gold transition-all duration-500 shadow-xl shadow-gold/5 flex items-center justify-center text-gold">
                                    <Clock size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-serif font-bold text-charcoal">Business Hours</h3>
                                    <p className="text-gray-500 text-lg font-light leading-relaxed">
                                        Mon – Sat: 9 AM to 8 PM<br />
                                        Sun: 10 AM to 6 PM
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                        
                        <div className="pt-12">
                             <a 
                                href="https://wa.me/919876543210" 
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] text-white px-10 py-5 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center justify-center w-full sm:w-auto gap-4 transition-all hover:bg-[#208f48] shadow-2xl"
                            >
                                <MessageCircle size={20} />
                                Chat with Us on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-white p-12 md:p-16 rounded-[60px] shadow-2xl border border-gold/10 relative overflow-hidden"
                    >
                        <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-4 block">Your Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    className="w-full bg-ivory/50 border border-gold/10 focus:border-gold focus:outline-none px-8 py-5 rounded-3xl text-sm transition-all"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-4 block">Email Address</label>
                                    <input 
                                        required
                                        type="email" 
                                        className="w-full bg-ivory/50 border border-gold/10 focus:border-gold focus:outline-none px-8 py-5 rounded-3xl text-sm transition-all"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-4 block">Phone Number</label>
                                    <input 
                                        required
                                        type="tel" 
                                        className="w-full bg-ivory/50 border border-gold/10 focus:border-gold focus:outline-none px-8 py-5 rounded-3xl text-sm transition-all"
                                        placeholder="+91 00000-00000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pl-4 block">Your Message</label>
                                <textarea 
                                    required
                                    rows="5"
                                    className="w-full bg-ivory/50 border border-gold/10 focus:border-gold focus:outline-none px-8 py-5 rounded-3xl text-sm transition-all resize-none"
                                    placeholder="How can we help you?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full btn-primary py-6 rounded-3xl font-bold tracking-widest uppercase shadow-2xl flex items-center justify-center gap-4 transition-all transform active:scale-95 disabled:opacity-50"
                            >
                                <Send size={20} className={isSubmitting ? 'animate-bounce' : ''} />
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
            
            {/* Embedded Map Placeholder */}
            <div className="container mx-auto px-8 mt-32">
                 <div className="h-[400px] bg-white rounded-[60px] shadow-2xl border border-gold/10 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
                     <iframe 
                        title="Goldys Store Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11391.24647321528!2d75.7601!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c429074b0!2sJaipur!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0 }} 
                        allowFullScreen="" 
                        loading="lazy"
                    ></iframe>
                 </div>
            </div>
        </section>
    );
};

export default Contact;
