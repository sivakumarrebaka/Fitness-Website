"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ArrowLeft, Trash2, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';
import { products } from '@/data/products';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function WishlistPage() {
    const { wishlist, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const router = useRouter();
    const [addedToCart, setAddedToCart] = useState<string | null>(null);

    // Filter products that are in the user's wishlist
    const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

    const handleAddToCart = (id: string) => {
        addToCart(id);
        setAddedToCart(id);
        setTimeout(() => setAddedToCart(null), 3000);
    };

    return (
        <main className="min-h-screen pt-[150px] pb-24 bg-[#0d0d0d]">
            <div className="max-w-[1200px] mx-auto px-[5%]">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <Link href="/gear" className="inline-flex items-center gap-2 text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] transition-colors mb-4 group text-sm font-bold uppercase tracking-widest">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Shop
                    </Link>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4">YOUR <span className="text-[var(--color-accent)]">WISHLIST.</span></h1>
                    <p className="text-xl text-[var(--color-brand-text-secondary)]">Items you've saved for your next peak performance.</p>
                </motion.div>

                {/* Content */}
                {wishlistedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        <AnimatePresence mode='popLayout'>
                            {wishlistedProducts.map((product) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] rounded-[32px] p-6 flex flex-col md:flex-row items-center gap-8 group hover:border-[var(--color-accent)]/30 transition-all duration-500"
                                >
                                    {/* Product Image Wrapper */}
                                    <div 
                                        className="w-32 h-32 md:w-48 md:h-48 bg-black/40 rounded-[24px] flex items-center justify-center p-6 relative overflow-hidden cursor-pointer"
                                        onClick={() => router.push(`/gear/${product.id}`)}
                                    >
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex-1 text-center md:text-left">
                                        <span className="text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-widest mb-2 block">{product.category}</span>
                                        <Link href={`/gear/${product.id}`}>
                                            <h3 className="text-2xl font-bold mb-2 hover:text-[var(--color-accent)] transition-colors">{product.name}</h3>
                                        </Link>
                                        <p className="text-[var(--color-brand-text-secondary)] text-sm mb-6 line-clamp-2 max-w-xl leading-relaxed">{product.description}</p>
                                        <div className="text-3xl font-black text-white">{product.price}</div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-col gap-3 w-full md:w-64">
                                        <button 
                                            onClick={() => handleAddToCart(product.id)}
                                            className="bg-[var(--color-accent)] text-black w-full py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[var(--color-accent-hover)] transition-all flex items-center justify-center gap-2 active:scale-95 shadow-[0_10px_30px_rgba(0,255,127,0.1)]"
                                        >
                                            <ShoppingBag size={16} /> Add to Bag
                                        </button>
                                        <button 
                                            onClick={() => toggleWishlist(product.id)}
                                            className="bg-white/5 border border-white/10 text-white/50 w-full py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 hover:text-red-400 hover:border-red-500/30 transition-all flex items-center justify-center gap-2"
                                        >
                                            <Trash2 size={16} /> Remove from Wishlist
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-32 bg-[var(--color-brand-card)] rounded-[40px] border border-dashed border-white/10"
                    >
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8">
                            <Heart size={40} className="text-white/20" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4 italic font-[family-name:var(--font-heading)]">Your wishlist is empty.</h2>
                        <p className="text-[var(--color-brand-text-secondary)] max-w-sm mx-auto mb-10">Start saving your favorite AURA gear and precision hardware today.</p>
                        <Link 
                            href="/gear" 
                            className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-[var(--color-accent)] transition-all shadow-[0_20px_40px_rgba(255,255,255,0.05)] active:scale-95"
                        >
                            Browse All Gear <ChevronRight size={20} />
                        </Link>
                    </motion.div>
                )}
            </div>

            {/* Success Toast */}
            <AnimatePresence>
                {addedToCart && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: "-50%" }}
                        animate={{ opacity: 1, y: 0, x: "-50%" }}
                        exit={{ opacity: 0, y: 50, x: "-50%" }}
                        className="fixed bottom-10 left-1/2 z-[100] bg-[var(--color-accent)] text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 shadow-[0_20px_50px_rgba(0,255,127,0.3)] min-w-[300px] justify-center"
                    >
                        <ShoppingBag size={20} />
                        Product added to bag successfully!
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
