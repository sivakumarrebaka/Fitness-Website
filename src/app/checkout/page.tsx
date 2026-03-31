"use client"
import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    CreditCard, 
    Smartphone, 
    ShieldCheck, 
    ChevronLeft, 
    ArrowRight, 
    CheckCircle2, 
    Lock,
    Store
} from 'lucide-react';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';

// Plan Data
const PLANS = {
    core: {
        name: 'AURA Core',
        price: '999',
        features: ['Wearable included', 'Sleep & Strain tracking', 'Recovery score']
    },
    peak: {
        name: 'AURA Peak',
        price: '1999',
        features: ['Premium wearable included', 'Sleep, Strain & Recovery', 'Healthspan & Aging tracking']
    }
};

export default function CheckoutPage() {
    const { user } = useAuth();
    const { cart, clearCart } = useCart();
    const searchParams = useSearchParams();
    const router = useRouter();

    // Determine if we are checking out a Product, Cart, or a Membership Plan
    const productId = searchParams.get('productId');
    const planKey = searchParams.get('plan') as keyof typeof PLANS;
    
    const isSingleProduct = !!productId;
    const isPlan = !!planKey;
    const isCart = !isSingleProduct && !isPlan;

    // Build the list of items to checkout
    let checkoutItems: any[] = [];
    if (isPlan) {
        checkoutItems = [{ id: 'plan', name: PLANS[planKey].name, price: `₹${PLANS[planKey].price}`, quantity: 1, isPlan: true }];
    } else if (isSingleProduct) {
        const p = products.find(prod => prod.id === productId);
        if (p) checkoutItems = [{ ...p, quantity: 1 }];
    } else {
        checkoutItems = cart.map(item => {
            const p = products.find(prod => prod.id === item.id);
            return { ...p, quantity: item.quantity };
        }).filter(item => item.id !== undefined);
    }

    const totalNumericPrice = checkoutItems.reduce((acc, item) => {
        const price = parseInt(item.price?.replace(/[^\d]/g, '') || '0');
        return acc + (price * (item.quantity || 1));
    }, 0);

    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Form States
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        streetAddress: '',
        city: '',
        pinCode: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
        cardName: '',
        upiId: '',
        email: '',
        billingAddress: ''
    });

    // Formatting Helpers
    const formatCardNumber = (value: string) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = matches && matches[0] || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        if (parts.length) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/\D/g, ''); // keep only numbers
        if (val.length > 16) val = val.slice(0, 16); // max 16 digits
        // Format with spaces
        const formatted = val.replace(/(\d{4})(?=\d)/g, '$1 ');
        setFormData({ ...formData, cardNumber: formatted });
    };

    const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 4) val = val.slice(0, 4);
        
        if (val.length >= 3) {
            val = `${val.slice(0, 2)} / ${val.slice(2)}`;
        } else if (val.length === 2 && formData.expiry.length < 3) {
             // Let it just be 2
        }
        setFormData({ ...formData, expiry: val });
    };

    const handleProcessPayment = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Ensure user is logged in
        if (!user) {
            router.push('/signup');
            return;
        }

        setIsProcessing(true);
        try {
            if (isPlan) {
                // Update Membership Plan
                const userDocRef = doc(db, 'users', user.uid);
                await setDoc(userDocRef, {
                    plan: planKey,
                    subscriptionStatus: 'active',
                    updatedAt: new Date().toISOString()
                }, { merge: true });
            } else {
                // Store Product Order
                const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
                const orderRef = doc(db, 'users', user.uid, 'orders', orderId); // Save in user subcollection for better scalability
                const globalOrderRef = doc(db, 'orders', orderId); // Also keep in global orders
                
                const orderData = {
                    orderId,
                    userId: user.uid,
                    items: checkoutItems.map(item => ({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity
                    })),
                    totalAmount: totalNumericPrice,
                    status: 'processing',
                    shippingDetails: {
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        email: formData.email,
                        address: formData.streetAddress,
                        city: formData.city,
                        pinCode: formData.pinCode
                    },
                    paymentMethod,
                    createdAt: new Date().toISOString()
                };

                await setDoc(globalOrderRef, orderData);
                // Also clear cart if it was a cart checkout
                if (isCart) clearCart();
            }

            // Simulate processing
            setTimeout(() => {
                setIsProcessing(false);
                setIsSuccess(true);
                // For plans, we still redirect to profile after success
                if (isPlan) {
                    setTimeout(() => {
                        router.push('/profile');
                    }, 3000);
                }
            }, 1500);
        } catch (err) {
            console.error("Payment processing error:", err);
            setIsProcessing(false);
            alert("Transaction failed. Please check your details and try again.");
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center p-6 text-center">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <div className="w-24 h-24 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="text-[var(--color-accent)] w-12 h-12" />
                    </div>
                    <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-heading)] uppercase tracking-widest">
                        {(isSingleProduct || isCart) ? 'Order Placed!' : 'Payment Successful'}
                    </h1>
                    <p className="text-white/50 mb-8 max-w-md mx-auto">
                        {(isSingleProduct || isCart)
                            ? `Success! Your AURA hardware is being prepared. You will receive a tracking number via email shortly.`
                            : 'Welcome to the future of fitness. Your AURA membership is now active. Redirecting you to your profile...'}
                    </p>
                    <div className="w-12 h-1 bg-[var(--color-accent)] mx-auto animate-pulse" />
                    <button 
                        onClick={() => router.push((isSingleProduct || isCart) ? '/gear' : '/profile')}
                        className="mt-10 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] hover:underline"
                    >
                        {(isSingleProduct || isCart) ? 'Continue Shopping' : 'Go to Profile'}
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0d0d0d] pt-[120px] pb-20 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-[1200px] mx-auto px-[5%] relative z-10">
                <Link 
                    href={(isSingleProduct || isCart) ? "/gear" : "/memberships"}
                    className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8 group"
                >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back to {(isSingleProduct || isCart) ? "gear" : "plans"}
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left: Payment Form */}
                    <div className="lg:col-span-8">
                        <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-heading)] uppercase tracking-tighter">Secure Checkout</h1>
                        
                        {/* Step 1: Shipping Information (Only for Products/Cart) */}
                        {(isSingleProduct || isCart) && (
                            <div className="mb-10 bg-white/[0.03] border border-white/10 rounded-[30px] p-8 hover:bg-white/[0.05] hover:border-[var(--color-accent)]/20 focus-within:border-[var(--color-accent)]/40 focus-within:shadow-[0_0_50px_rgba(0,255,127,0.05)] transition-all duration-500 group/ship shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                <label className="text-sm uppercase tracking-[3px] font-black text-white/20 mb-8 block group-hover/ship:text-[var(--color-accent)]/60 group-focus-within/ship:text-[var(--color-accent)] transition-colors">1. Shipping Information</label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">First Name</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="Siva"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Last Name</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="Kumar"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Email Address</label>
                                        <input 
                                            required
                                            type="email" 
                                            placeholder="siva@aura.fit"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Street Address</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="123 Performance Way"
                                            value={formData.streetAddress}
                                            onChange={(e) => setFormData({...formData, streetAddress: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">City</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="San Francisco"
                                            value={formData.city}
                                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">PIN Code</label>
                                        <input 
                                            required
                                            type="text" 
                                            placeholder="560001"
                                            value={formData.pinCode}
                                            onChange={(e) => setFormData({...formData, pinCode: e.target.value})}
                                            className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mb-10 bg-white/[0.03] border border-white/10 rounded-[30px] p-8 hover:bg-white/[0.05] transition-all duration-500">
                            <label className="text-sm uppercase tracking-[3px] font-black text-white/20 mb-8 block">
                                {(isSingleProduct || isCart) ? '2. Select Payment Method' : '1. Select Payment Method'}
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {[
                                    { id: 'card', icon: CreditCard, label: 'Card' },
                                    { id: 'upi', icon: Smartphone, label: 'UPI' },
                                    { id: 'netbanking', icon: Store, label: 'Net Banking' }
                                ].map((method) => (
                                    <button
                                        key={method.id}
                                        type="button"
                                        onClick={() => setPaymentMethod(method.id as any)}
                                        className={`group relative p-8 rounded-[24px] border transition-all duration-500 flex flex-col items-center gap-4 overflow-hidden ${paymentMethod === method.id 
                                            ? 'bg-[rgba(0,255,127,0.08)] border-[var(--color-accent)] shadow-[0_0_30px_rgba(0,255,127,0.2)] text-[var(--color-accent)]' 
                                            : 'bg-black/40 border-white/5 text-white/20 hover:border-white/20 hover:bg-white/5 hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]'}`}
                                    >
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500">
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
                                        </div>
                                        
                                        <method.icon size={32} className={`transition-transform duration-500 group-hover:scale-110 ${paymentMethod === method.id ? 'animate-pulse' : ''}`} />
                                        <span className="font-black text-xs uppercase tracking-[2px]">{method.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Step 3: Payment Details Form */}
                        <form onSubmit={handleProcessPayment} className="space-y-8 bg-white/[0.03] border border-white/10 p-10 rounded-[30px] hover:bg-white/[0.05] focus-within:border-[var(--color-accent)]/40 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                            <label className="text-sm uppercase tracking-[3px] font-black text-white/20 mb-2 block">
                                {(isSingleProduct || isCart) ? '3. Enter Payment details' : '2. Enter details'}
                            </label>
                            
                            <AnimatePresence mode="wait">
                                {paymentMethod === 'card' && (
                                    <motion.div 
                                        key="card"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-3">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Card Number</label>
                                            <input 
                                                required
                                                type="text" 
                                                value={formData.cardNumber}
                                                onChange={handleCardNumberChange}
                                                maxLength={19}
                                                placeholder="0000 0000 0000 0000"
                                                className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white font-mono text-lg placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-8">
                                            <div className="space-y-3">
                                                <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Expiry Date</label>
                                                <input 
                                                    required
                                                    type="text" 
                                                    value={formData.expiry}
                                                    onChange={handleExpiryChange}
                                                    maxLength={7}
                                                    placeholder="MM / YY"
                                                    className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                                />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">CVV</label>
                                                <input 
                                                    required
                                                    type="password" 
                                                    value={formData.cvv}
                                                    onChange={(e) => {
                                                        const val = e.target.value.replace(/\D/g, '');
                                                        if (val.length <= 3) setFormData({...formData, cvv: val});
                                                    }}
                                                    placeholder="***"
                                                    maxLength={3}
                                                    className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">Cardholder Name</label>
                                            <input 
                                                required
                                                type="text"
                                                value={formData.cardName}
                                                onChange={(e) => setFormData({...formData, cardName: e.target.value.toUpperCase()})}
                                                placeholder="SIVA KUMAR"
                                                className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white uppercase tracking-wider placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {paymentMethod === 'upi' && (
                                    <motion.div 
                                        key="upi"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-6"
                                    >
                                        <div className="space-y-3">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1">UPI ID</label>
                                            <div className="relative flex items-center">
                                                <input 
                                                    required
                                                    type="text" 
                                                    value={formData.upiId}
                                                    onChange={(e) => setFormData({...formData, upiId: e.target.value})}
                                                    placeholder="username@upi"
                                                    className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-[var(--color-accent)] text-lg font-bold placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300"
                                                />
                                            </div>
                                            <p className="text-[10px] text-white/20 ml-1 italic font-bold">*Supported IDs: @okaxis, @okhdfc, @apl, etc.</p>
                                        </div>
                                    </motion.div>
                                )}

                                {paymentMethod === 'netbanking' && (
                                    <motion.div 
                                        key="nb"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="space-y-4"
                                    >
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-white/40 ml-1 block text-left">Select Bank</label>
                                        <div className="relative">
                                            <select 
                                                required
                                                className="w-full bg-black/20 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[var(--color-accent)] focus:shadow-[0_0_20px_rgba(0,255,127,0.15)] transition-all duration-300 appearance-none cursor-pointer"
                                            >
                                                <option className="bg-[#1a1a1a] text-white">State Bank of India</option>
                                                <option className="bg-[#1a1a1a] text-white">HDFC Bank</option>
                                                <option className="bg-[#1a1a1a] text-white">ICICI Bank</option>
                                                <option className="bg-[#1a1a1a] text-white">Axis Bank</option>
                                                <option className="bg-[#1a1a1a] text-white">Kotak Mahindra Bank</option>
                                            </select>
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button 
                                type="submit"
                                disabled={isProcessing}
                                className="w-full py-6 bg-[var(--color-accent)] text-black rounded-[24px] font-black uppercase tracking-[4px] text-lg hover:shadow-[0_15px_40px_rgba(0,255,127,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden relative shadow-[0_10px_30px_rgba(0,255,127,0.2)]"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                <span className="relative z-10 flex items-center gap-3">
                                    {isProcessing ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                            {(isSingleProduct || isCart) ? 'Authenticating...' : 'Processing...'}
                                        </>
                                    ) : (
                                        <>
                                            {(isSingleProduct || isCart) ? 'Finalize Order' : 'Complete Activation'}
                                            <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform duration-300" />
                                        </>
                                    )}
                                </span>
                            </button>

                            <div className="flex items-center justify-center gap-6 text-white/10 text-[10px] uppercase tracking-[3px] font-black pt-4">
                                <span className="flex items-center gap-2 hover:text-white/30 transition-colors"><ShieldCheck size={16} /> AES-256</span>
                                <span className="flex items-center gap-2 hover:text-white/30 transition-colors"><Lock size={16} /> ISO 27001</span>
                            </div>
                        </form>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="lg:col-span-4 lg:sticky lg:top-[120px]">
                        <div className="bg-white/[0.03] border border-white/10 rounded-[40px] p-10 overflow-hidden relative shadow-[0_20px_50px_rgba(0,0,0,0.4)] group/summary hover:bg-white/[0.05] transition-all duration-500">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent)]/10 blur-[50px] -z-10 group-hover/summary:bg-[var(--color-accent)]/20 transition-colors duration-700" />
                            
                            <h2 className="text-2xl font-black mb-10 uppercase tracking-[4px] text-[var(--color-accent)]/80 italic drop-shadow-[0_0_10px_rgba(0,255,127,0.2)]">Summary</h2>
                            
                            <div className="space-y-8 mb-10 pb-8 border-b border-white/5 text-left max-h-[400px] overflow-y-auto custom-scrollbar pr-4">
                                {checkoutItems.map((item, idx) => (
                                    <div key={idx} className="flex gap-6 items-center group/item hover:translate-x-1 transition-transform duration-300">
                                        <div className="w-20 h-20 bg-black/40 border border-white/5 rounded-2xl flex items-center justify-center p-3 flex-shrink-0 group-hover/item:border-[var(--color-accent)]/30 transition-colors">
                                            <img src={item.image || '/membership-icon.png'} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-sm uppercase leading-tight tracking-tighter text-white/90">{item.name}</h4>
                                            <p className="text-[10px] text-white/20 uppercase tracking-[2px] font-black mt-2">
                                                {item.category || (item.isPlan ? 'Subscription' : 'Hardware')}
                                            </p>
                                            {item.quantity > 1 && (
                                                <div className="mt-2 text-[10px] font-black text-[var(--color-accent)] uppercase tracking-widest flex items-center gap-1">
                                                    <span className="w-1 h-1 bg-[var(--color-accent)] rounded-full animate-pulse" />
                                                    Quantity: {item.quantity}
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-[var(--color-accent)] text-xs tracking-widest italic">{item.price}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-5 mb-10">
                                <div className="flex justify-between text-white/20 uppercase tracking-[2px] text-[11px] font-black">
                                    <span>Subtotal</span>
                                    <span className="text-white/60">₹{totalNumericPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-white/20 uppercase tracking-[2px] text-[11px] font-black">
                                    <span>{(isSingleProduct || isCart) ? 'Secure Shipping' : 'Platform Fee'}</span>
                                    <span className="text-[var(--color-accent)] font-black italic">COMPLIMENTARY</span>
                                </div>
                                <div className="flex justify-between text-3xl font-black uppercase tracking-tighter pt-8 border-t border-white/10 text-white italic">
                                    <span>Total</span>
                                    <span className="text-[var(--color-accent)] drop-shadow-[0_0_15px_rgba(0,255,127,0.3)]">₹{totalNumericPrice.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex gap-5 items-center group/secure hover:bg-white/[0.08] transition-colors border-dashed">
                                <div className="w-14 h-14 bg-[var(--color-accent)]/10 rounded-2xl flex items-center justify-center text-[var(--color-accent)] shadow-[inset_0_0_15px_rgba(0,255,127,0.1)]">
                                    <CheckCircle2 size={28} className="animate-pulse" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-black uppercase tracking-[2px] mb-1.5 text-white/80">AURA Authenticated</p>
                                    <p className="text-[10px] text-white/20 font-bold leading-relaxed uppercase tracking-wider">Premium guarantee + 2-Year Full Hardware Coverage</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

