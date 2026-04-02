import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Shubh Pandey",
    city: "Bareilly",
    rating: 5,
    text: "The Soan Papdi is simply out of this world. It melts in your mouth and isn't overly sweet, just perfect. Definitely the gold standard!",
    avatar: "https://i.pravatar.cc/150?u=ananya"
  },
  {
    name: "Bharti",
    city: "Bhiwadi",
    rating: 5,
    text: "Being away from Bareilly, I missed the authentic taste of Besan Sev.",
    avatar: "https://i.pravatar.cc/150?u=rajesh"
  },
  {
    name: "Aishwarya",
    city: "Delhi",
    rating: 5,
    text: "The custom gift boxes are gorgeous. I used them for my sister's wedding favors and received so many compliments. Pure luxury!",
    avatar: "https://i.pravatar.cc/150?u=priyanka"
  },
  {
    name: "Shivang",
    city: "Ludhiana",
    rating: 4,
    text: "Special Dalmoth is my daily snack now. The quality of ingredients is evident. Looking forward to trying more varieties.",
    avatar: "https://i.pravatar.cc/150?u=vikram"
  },
  {
    name: "Neelam",
    city: "Kolkata",
    rating: 5,
    text: "Fast delivery and exquisite packaging. The Motichoor Ladoos stayed fresh and tasted like they were just made. Highly recommend!",
    avatar: "https://i.pravatar.cc/150?u=sanjana"
  },
  
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.span 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block"
                    >
                        Voices of Gold
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">
                        Loved Across India
                    </h2>
                </div>

                <div className="relative group">
                    <motion.div 
                        animate={{ x: [0, -1500] }}
                        transition={{ 
                            duration: 40, 
                            repeat: Infinity, 
                            ease: "linear",
                            pauseOnHover: true 
                        }}
                        className="flex gap-8 whitespace-nowrap"
                    >
                        {[...testimonials, ...testimonials].map((review, idx) => (
                            <div 
                                key={idx}
                                className="inline-block w-[350px] md:w-[450px] bg-ivory rounded-3xl p-8 shadow-sm border border-gold/5 flex-shrink-0 group-hover:shadow-lg transition-all"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex gap-1 text-gold">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={14} fill="currentColor" />
                                        ))}
                                    </div>
                                    <Quote size={24} className="text-gold/20" />
                                </div>
                                <p className="text-gray-600 italic whitespace-normal leading-relaxed mb-8 text-lg font-light font-subheading h-24 line-clamp-3">
                                    "{review.text}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <img 
                                        src={review.avatar} 
                                        alt={review.name} 
                                        className="w-12 h-12 rounded-full border-2 border-gold/20 object-cover"
                                    />
                                    <div>
                                        <h4 className="font-bold text-charcoal text-sm">{review.name}</h4>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{review.city}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
