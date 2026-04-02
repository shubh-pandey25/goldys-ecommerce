import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
    const { 
        cart, 
        isCartOpen, 
        toggleCart, 
        removeFromCart, 
        updateQuantity, 
        getCartTotal 
    } = useStore();

    const total = getCartTotal();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-screen w-full md:w-[450px] bg-white z-[101] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h2 className="text-2xl font-serif font-semibold text-charcoal">
                                Your Cart <span className="text-gold text-lg ml-2 font-body font-normal">({cart.length})</span>
                            </h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-ivory rounded-full transition-colors">
                                <X className="w-6 h-6 text-charcoal" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto px-6 py-4 no-scrollbar">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-24 h-24 bg-ivory rounded-full flex items-center justify-center">
                                        <ShoppingBag className="w-10 h-10 text-gold/50" />
                                    </div>
                                    <div>
                                        <p className="text-xl font-medium text-charcoal">Your cart feels light</p>
                                        <p className="text-gray-500 mt-1">Add something delicious to get started!</p>
                                    </div>
                                    <button 
                                        onClick={toggleCart}
                                        className="btn-primary px-8 py-3 rounded-full text-sm font-medium"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {cart.map((item) => (
                                        <div key={`${item.product.id}-${item.weightOption.weight}`} className="flex gap-4 group">
                                            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-ivory">
                                                <img 
                                                    src={item.product.image} 
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-center">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-medium text-charcoal leading-tight">{item.product.name}</h3>
                                                        <p className="text-xs text-gray-500 mt-1">{item.weightOption.weight}</p>
                                                    </div>
                                                    <button 
                                                        onClick={() => removeFromCart(item.product.id, item.weightOption.weight)}
                                                        className="text-gray-400 hover:text-burgundy transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                                <div className="flex justify-between items-center mt-3">
                                                    <div className="flex items-center border border-gray-200 rounded-full">
                                                        <button 
                                                            onClick={() => updateQuantity(item.product.id, item.weightOption.weight, item.quantity - 1)}
                                                            className="p-1 hover:text-gold transition-colors disabled:opacity-30"
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
                                                        <button 
                                                            onClick={() => updateQuantity(item.product.id, item.weightOption.weight, item.quantity + 1)}
                                                            className="p-1 hover:text-gold transition-colors"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <p className="font-semibold text-charcoal">₹{item.weightOption.price * item.quantity}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-ivory border-t border-gray-100 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-gray-600 text-sm">
                                        <span>Subtotal</span>
                                        <span>₹{total}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600 text-sm">
                                        <span>Delivery</span>
                                        <span className={total >= 499 ? 'text-green-600 font-medium' : ''}>
                                            {total >= 499 ? 'FREE' : '₹50'}
                                        </span>
                                    </div>
                                    {total < 499 && (
                                      <p className="text-[10px] text-gray-500 italic text-right">
                                        Add ₹{499 - total} more for FREE delivery
                                      </p>
                                    )}
                                    <div className="flex justify-between text-lg font-bold text-charcoal border-t border-gold/10 pt-2 mt-2">
                                        <span>Total</span>
                                        <span>₹{total >= 499 ? total : total + 50}</span>
                                    </div>
                                </div>
                                <button className="w-full btn-primary py-4 rounded-xl font-bold tracking-wide uppercase shadow-lg hover:shadow-xl transition-all">
                                    Proceed to Checkout
                                </button>
                                <button 
                                    onClick={toggleCart}
                                    className="w-full text-center text-sm font-medium text-gray-500 hover:text-gold transition-colors"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
