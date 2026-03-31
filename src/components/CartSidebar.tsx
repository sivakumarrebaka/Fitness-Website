"use client"

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import { useRouter } from 'next/navigation';

export default function CartSidebar() {
    const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, clearCart } = useCart();
    const router = useRouter();

    const cartItems = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return {
            ...product,
            quantity: item.quantity
        };
    }).filter(item => item.id !== undefined);

    const subtotal = cartItems.reduce((acc, item) => {
        const price = parseInt(item.price?.replace(/[^\d]/g, '') || '0');
        return acc + (price * item.quantity);
    }, 0);

    const handleCheckout = () => {
        setIsCartOpen(false);
        router.push('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
                    />

                    {/* Sidebar Container */}
                    <motion.div 
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-[450px] bg-[#0d0d0d] z-[210] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col border-l border-white/5"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-[var(--color-accent)]" size={24} />
                                <h2 className="text-2xl font-black uppercase tracking-tighter">Your Bag</h2>
                                <span className="bg-white/5 px-2 py-1 rounded-md text-[10px] font-bold text-white/40">
                                    {cart.length} ITEMS
                                </span>
                            </div>
                            <button 
                                onClick={() => setIsCartOpen(false)}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-6">
                            {cartItems.length > 0 ? (
                                cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-6 group">
                                        <div className="w-24 h-24 bg-white/5 rounded-2xl flex-shrink-0 flex items-center justify-center p-3 relative overflow-hidden">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain z-10 group-hover:scale-110 transition-transform" />
                                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-bold text-lg leading-tight uppercase tracking-tight">{item.name}</h3>
                                                    <p className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1">{item.category}</p>
                                                </div>
                                                <button 
                                                    onClick={() => removeFromCart(item.id!)}
                                                    className="text-white/20 hover:text-red-400 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <div className="flex justify-between items-center mt-4">
                                                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                                                    <button 
                                                        onClick={() => updateQuantity(item.id!, item.quantity - 1)}
                                                        className="w-6 h-6 flex items-center justify-center text-white/40 hover:text-white"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                                    <button 
                                                        onClick={() => updateQuantity(item.id!, item.quantity + 1)}
                                                        className="w-6 h-6 flex items-center justify-center text-white/40 hover:text-white"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <span className="font-black text-[var(--color-accent)]">{item.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center py-20 opacity-20">
                                    <ShoppingBag size={80} strokeWidth={1} className="mb-6" />
                                    <p className="font-bold uppercase tracking-[4px] text-xs">Your bag is empty</p>
                                </div>
                            )}
                        </div>

                        {/* Footer / Checkout */}
                        <div className="p-8 border-t border-white/5 bg-[#0a0a0a]">
                            <div className="flex justify-between items-center mb-8">
                                <span className="text-white/40 font-bold uppercase tracking-widest text-xs">Subtotal</span>
                                <span className="text-3xl font-black text-white">₹{subtotal.toLocaleString()}</span>
                            </div>
                            
                            <button 
                                disabled={cartItems.length === 0}
                                onClick={handleCheckout}
                                className="w-full bg-white text-black py-6 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[var(--color-accent)] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 disabled:grayscale"
                            >
                                Secure Checkout
                                <ArrowRight size={20} />
                            </button>
                            
                            <p className="text-center mt-6 text-[10px] text-white/30 uppercase tracking-[2px] font-bold">
                                Free premium shipping & 14-day returns
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
