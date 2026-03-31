"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronRight, Star, ArrowLeft, Heart, Zap, Shield, Globe } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

import { products } from '@/data/products';

export default function GearPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [addedToCart, setAddedToCart] = useState<string | null>(null);
    const [wishlistMessage, setWishlistMessage] = useState<string | null>(null);
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToCart } = useCart();

    const filteredProducts = selectedCategory === 'All' 
        ? products 
        : products.filter(p => p.category === selectedCategory);

    const handleAddToCart = (id: string) => {
        addToCart(id);
        setAddedToCart(id);
        setTimeout(() => setAddedToCart(null), 3000);
    };

    return (
        <main className="min-h-screen pt-[120px] pb-24 bg-[#0d0d0d]">
            <div className="max-w-[1400px] mx-auto px-[5%]">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <Link href="/" className="inline-flex items-center gap-2 text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] transition-colors mb-4 group text-sm font-bold uppercase tracking-widest">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </Link>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4">AURA <span className="text-[var(--color-accent)]">GEAR.</span></h1>
                        <p className="text-xl text-[var(--color-brand-text-secondary)] max-w-xl">Elevate your performance with our exclusive precision hardware and artisanal accessories.</p>
                    </motion.div>

                    <div className="flex gap-3">
                        {['All', 'Wearables', 'Accessories'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-2 rounded-full border text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-black' : 'border-white/10 text-white hover:bg-white/5'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-[32px] overflow-hidden group hover:border-[var(--color-accent)]/30 transition-all duration-500 flex flex-col"
                        >
                            <div className="relative h-64 bg-black/40 flex items-center justify-center p-8 overflow-hidden">
                                <div className="absolute top-4 left-4 z-10">
                                    {product.rating >= 4.9 && (
                                        <span className="bg-[var(--color-accent)] text-black text-[10px] font-black uppercase px-2 py-1 rounded-sm">Best Seller</span>
                                    )}
                                </div>
                                <motion.img 
                                    src={product.image} 
                                    alt={product.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 cursor-pointer"
                                    onClick={() => router.push(`/gear/${product.id}`)}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleAddToCart(product.id)}
                                            className="bg-white text-black p-3 rounded-full hover:bg-[var(--color-accent)] transition-colors"
                                        >
                                            <ShoppingBag size={20} />
                                        </button>
                                        <button 
                                            onClick={() => {
                                                const isRemoving = isInWishlist(product.id);
                                                toggleWishlist(product.id);
                                                setWishlistMessage(isRemoving ? 'Removed from wishlist' : 'Added to wishlist');
                                                setTimeout(() => setWishlistMessage(null), 3000);
                                            }}
                                            className={`backdrop-blur-md p-3 rounded-full transition-all duration-300 ${isInWishlist(product.id) ? 'bg-[var(--color-accent)] text-black' : 'bg-white/10 text-white hover:bg-white/20'}`}
                                        >
                                            <Heart size={20} className={isInWishlist(product.id) ? 'fill-current' : ''} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-widest">{product.category}</span>
                                    <div className="flex items-center gap-1 text-xs text-white/40">
                                        <Star size={12} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
                                        {product.rating}
                                    </div>
                                </div>
                                <Link href={`/gear/${product.id}`}>
                                    <h3 className="text-xl font-bold mb-3 hover:text-[var(--color-accent)] transition-colors inline-block">{product.name}</h3>
                                </Link>
                                <p className="text-sm text-[var(--color-brand-text-secondary)] line-clamp-2 mb-6 flex-1">{product.description}</p>
                                
                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-2xl font-black text-white">{product.price}</span>
                                    <button 
                                        onClick={() => handleAddToCart(product.id)}
                                        className="text-white hover:text-[var(--color-accent)] transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-widest"
                                    >
                                        {addedToCart === product.id ? 'Added!' : 'Add to Bag'} <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Why AURA Hardware Section */}
                <div className="mt-32 pt-24 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-[var(--color-accent)]">
                            <Zap size={32} />
                        </div>
                        <h4 className="text-xl font-bold mb-4">FastSync Technology</h4>
                        <p className="text-[var(--color-brand-text-secondary)]">Instant data transmission from hardware to app with zero latency biometric streaming.</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-[var(--color-accent)]">
                            <Shield size={32} />
                        </div>
                        <h4 className="text-xl font-bold mb-4">Built to Last</h4>
                        <p className="text-[var(--color-brand-text-secondary)]">Surgical grade stainless steel and aerospace aluminum construction for extreme durability.</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-[var(--color-accent)]">
                            <Globe size={32} />
                        </div>
                        <h4 className="text-xl font-bold mb-4">Carbon Neutral</h4>
                        <p className="text-[var(--color-brand-text-secondary)]">100% recycled packaging and carbon-offset shipping on all hardware orders.</p>
                    </div>
                </div>
            </div>

            {/* Success Toasts */}
            <AnimatePresence>
                {addedToCart && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-[var(--color-accent)] text-black px-6 py-3 rounded-full font-bold flex items-center gap-3 shadow-[0_10px_30px_rgba(0,255,127,0.3)]"
                    >
                        <ShoppingBag size={20} />
                        Product added to bag successfully!
                    </motion.div>
                )}
                {wishlistMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-3 shadow-[0_10px_30px_rgba(255,255,255,0.2)]"
                    >
                        <Heart size={20} className="fill-current" />
                        {wishlistMessage}
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
