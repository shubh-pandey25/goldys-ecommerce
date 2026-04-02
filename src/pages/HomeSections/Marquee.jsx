import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
    const text = "100% Pure Ingredients ✦ Made Fresh Daily ✦ Pan-India Delivery ✦ Over 50+ Varieties ✦ Since 1960 ✦ Loved by 1 Lakh+ Customers ✦ ";
    
    return (
        <div className="bg-gold-deep py-3 overflow-hidden whitespace-nowrap border-y border-gold/20 relative z-20">
            <motion.div
                animate={{ x: [0, -1000] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="inline-block"
            >
                <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                    {text.repeat(10)}
                </span>
            </motion.div>
        </div>
    );
};

export default Marquee;
