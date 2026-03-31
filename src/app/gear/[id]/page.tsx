"use client"

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ChevronLeft, 
    Heart, 
    ShoppingBag, 
    Star, 
    Shield, 
    Zap, 
    Activity, 
    Check,
    ArrowRight,
    Package,
    RotateCcw,
    Truck
} from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data/products';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

export default function ProductDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const { wishlist, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();
    const [addedToCart, setAddedToCart] = useState(false);
    
    const product = products.find(p => p.id === params.id);
    
    // If product not found, redirect to gear page
    useEffect(() => {
        if (!product) {
            router.push('/gear');
        }
    }, [product, router]);

    if (!product) return null;

    const isInWishlist = wishlist.includes(product.id);

    const handleBuyNow = () => {
        addToCart(product.id);
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 3000);
    };

    const relatedProducts = products
        .filter(p => p.id !== product.id && p.category === product.category)
        .slice(0, 3);

    return (
        <main className="min-h-screen bg-[#0d0d0d] overflow-x-hidden">
            {/* Header Navigation */}
            <div className="fixed top-0 left-0 w-full z-[100] px-[5%] py-8 flex justify-between items-center pointer-events-none">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="pointer-events-auto"
                >
                    <Link 
                        href="/gear"
                        className="w-12 h-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-[var(--color-accent)] hover:text-black hover:border-transparent transition-all"
                    >
                        <ChevronLeft size={24} />
                    </Link>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="pointer-events-auto"
                >
                    <button 
                        onClick={() => toggleWishlist(product.id)}
                        className={`w-12 h-12 backdrop-blur-xl border rounded-full flex items-center justify-center transition-all ${
                            isInWishlist 
                            ? 'bg-[var(--color-accent)] text-black border-transparent shadow-[0_0_20px_rgba(0,255,127,0.3)]' 
                            : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                        }`}
                    >
                        <Heart size={24} className={isInWishlist ? 'fill-current' : ''} />
                    </button>
                </motion.div>
            </div>

            {/* Product Hero Section */}
            <section className="relative pt-[120px] pb-24 px-[5%]">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image Gallery */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative aspect-square bg-[#151515] rounded-[60px] flex items-center justify-center p-12 overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />
                            <motion.img 
                                src={product.image} 
                                alt={product.name}
                                className="w-full h-full object-contain filter drop-shadow-[0_40px_80px_rgba(0,0,0,0.8)] z-10"
                                drag
                                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                                dragElastic={0.2}
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            />
                            
                            {/* Floating Badges */}
                            <div className="absolute bottom-10 left-10 z-20 flex gap-4">
                                <span className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest text-[var(--color-accent)]">Precision Hardware</span>
                                <span className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest text-[#4da6ff]">Surgical Alloy</span>
                            </div>
                        </motion.div>

                        {/* Product Info */}
                        <div className="lg:pl-10">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-xs font-black uppercase tracking-[4px] text-[var(--color-accent)]">{product.category}</span>
                                    <div className="w-10 h-[1px] bg-white/20" />
                                    <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-white/50">
                                        <Star size={12} className="fill-[var(--color-accent)] text-[var(--color-accent)]" /> 
                                        {product.rating}
                                    </div>
                                </div>

                                <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 font-[family-name:var(--font-heading)] uppercase leading-[0.9]">
                                    {product.name.split(' ').map((word, i) => (
                                        <React.Fragment key={i}>
                                            {word === 'PRO' || word === 'ELITE' ? <span className="text-[var(--color-accent)]">{word}</span> : word}
                                            <br className="hidden md:block" />
                                        </React.Fragment>
                                    ))}
                                </h1>

                                <p className="text-xl text-[var(--color-brand-text-secondary)] leading-relaxed mb-10 max-w-xl">
                                    {product.description} Experience the next evolution of fitness hardware. Designed for athletes who demand precision, durability, and style.
                                </p>

                                <div className="flex items-end gap-3 mb-12">
                                    <span className="text-5xl font-black text-white">{product.price}</span>
                                    <span className="text-sm text-white/30 font-bold uppercase tracking-widest mb-2">Including GST</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-12">
                                    {product.features?.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 text-white/60">
                                            <div className="w-5 h-5 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)]">
                                                <Check size={12} strokeWidth={4} />
                                            </div>
                                            <span className="text-sm font-bold uppercase tracking-wider">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-5">
                                    <button 
                                        onClick={handleBuyNow}
                                        className="flex-1 bg-white text-black px-10 py-6 rounded-full font-black uppercase tracking-widest text-sm hover:bg-[var(--color-accent)] transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                                    >
                                        <div className="absolute inset-x-0 bottom-0 h-1 bg-black/10 group-hover:bg-black/20" />
                                        {addedToCart ? 'Redirecting...' : 'Add to Bag'}
                                        <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                                    </button>
                                    <button 
                                        onClick={() => toggleWishlist(product.id)}
                                        className={`px-10 py-6 rounded-full font-black uppercase tracking-widest text-sm transition-all border ${
                                            isInWishlist 
                                            ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                                        }`}
                                    >
                                        {isInWishlist ? 'Saved' : 'Save'}
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical Specifications */}
            <section className="py-24 bg-white/5 relative overflow-hidden">
                {/* Background Text */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[25vw] font-black italic text-white/[0.02] whitespace-nowrap select-none">
                    SPECIFICATIONS PRECISION
                </div>
                
                <div className="max-w-[1200px] mx-auto px-[5%] relative z-10">
                    <h2 className="text-4xl font-black mb-16 font-[family-name:var(--font-heading)] uppercase tracking-tight">Technical Specs</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div className="space-y-4">
                            <Zap className="text-[var(--color-accent)]" size={32} />
                            <h4 className="text-xs font-black uppercase tracking-[3px] text-white/30">Battery Life</h4>
                            <p className="text-xl font-bold">Up to 7 Hours on Sync</p>
                        </div>
                        <div className="space-y-4">
                            <Shield className="text-[var(--color-accent)]" size={32} />
                            <h4 className="text-xs font-black uppercase tracking-[3px] text-white/30">Water Proof</h4>
                            <p className="text-xl font-bold">5 ATM (50 Meters)</p>
                        </div>
                        <div className="space-y-4">
                            <Activity className="text-[var(--color-accent)]" size={32} />
                            <h4 className="text-xs font-black uppercase tracking-[3px] text-white/30">Sensors</h4>
                            <p className="text-xl font-bold">OLED Bio-Stream</p>
                        </div>
                        <div className="space-y-4">
                            <Package className="text-[var(--color-accent)]" size={32} />
                            <h4 className="text-xs font-black uppercase tracking-[3px] text-white/30">Connection</h4>
                            <p className="text-xl font-bold">Bluetooth 5.3 Low Energy</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* AURA Promise */}
            <section className="py-20 px-[5%] border-b border-white/5">
                <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)]">
                            <Truck size={24} />
                        </div>
                        <div>
                            <h5 className="font-bold uppercase tracking-widest text-xs mb-1">Free Delivery</h5>
                            <p className="text-xs text-white/40 font-bold uppercase">Within 48 Hours</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)]">
                            <RotateCcw size={24} />
                        </div>
                        <div>
                            <h5 className="font-bold uppercase tracking-widest text-xs mb-1">Easy Returns</h5>
                            <p className="text-xs text-white/40 font-bold uppercase">14 Days No Questions</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)]">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h5 className="font-bold uppercase tracking-widest text-xs mb-1">2 Year Warranty</h5>
                            <p className="text-xs text-white/40 font-bold uppercase">Full Replacement Cover</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            <section className="py-32 px-[5%]">
                <div className="max-w-[1400px] mx-auto">
                    <h2 className="text-3xl font-black mb-16 font-[family-name:var(--font-heading)] uppercase tracking-tight italic">COMPLETE YOUR <span className="text-[var(--color-accent)]">AURA KIT</span></h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedProducts.map((related) => (
                            <Link 
                                href={`/gear/${related.id}`}
                                key={related.id}
                                className="group bg-[var(--color-brand-card)] border border-[var(--color-brand-border)] p-8 rounded-[40px] hover:border-[var(--color-accent)]/30 transition-all duration-500"
                            >
                                <div className="aspect-square bg-black/40 rounded-[30px] flex items-center justify-center p-8 mb-8 overflow-hidden">
                                    <img 
                                        src={related.image} 
                                        alt={related.name}
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h4 className="text-xl font-bold mb-1 uppercase tracking-tighter">{related.name}</h4>
                                        <p className="text-xs text-white/30 uppercase tracking-[2px] font-bold">{related.category}</p>
                                    </div>
                                    <span className="text-lg font-black text-[var(--color-accent)]">{related.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sticky Buy Now Bar */}
            <AnimatePresence>
                <motion.div 
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    className="fixed bottom-0 left-0 w-full z-[90] bg-[#0d0d0d]/80 backdrop-blur-2xl border-t border-white/5 px-[5%] py-6 block lg:hidden"
                >
                    <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
                        <div className="hidden sm:block">
                            <h4 className="font-bold text-sm uppercase tracking-widest">{product.name}</h4>
                            <p className="text-xs text-[var(--color-accent)] font-black uppercase">{product.price}</p>
                        </div>
                        <button 
                            onClick={handleBuyNow}
                            className="flex-1 bg-[var(--color-accent)] text-black py-4 rounded-full font-black uppercase tracking-widest text-[10px] shadow-[0_0_20px_rgba(0,255,127,0.2)] active:scale-95 transition-all"
                        >
                            Complete Purchase
                        </button>
                    </div>
                </motion.div>
            </AnimatePresence>
        </main>
    );
}
