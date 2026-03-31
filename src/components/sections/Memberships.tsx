"use client"
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Memberships() {
    const { user } = useAuth();
    const router = useRouter();

    const handleMembershipClick = (plan: string) => {
        if (!user) {
            router.push(`/signup?plan=${plan}`);
        } else {
            router.push(`/checkout?plan=${plan}`);
        }
    };

    return (
        <section id="memberships" className="relative pt-[150px] pb-[100px] overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[60%] bg-[radial-gradient(circle_at_top_center,rgba(0,255,127,0.1)_0%,transparent_60%)] -z-10" />

            <div className="max-w-[1400px] mx-auto px-[5%] text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-[3.5rem] font-bold mb-6 font-[family-name:var(--font-heading)]">Choose your membership.</h2>
                    <p className="text-xl text-[var(--color-brand-text-secondary)]">Unlock professional-grade fitness insights and reach your peak.</p>
                </motion.div>
            </div>

            <div className="max-w-[1000px] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Core Plan */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="bg-[var(--color-brand-card)] card-glow-border rounded-[24px] p-12 border border-[var(--color-brand-border)] relative transition-transform duration-300 hover:-translate-y-2"
                >
                    <div className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-semibold uppercase tracking-widest mb-6">
                        AURA Core
                    </div>
                    <div className="font-[family-name:var(--font-heading)] font-bold text-6xl mb-2">
                        ₹999<span className="text-lg font-normal text-[var(--color-brand-text-secondary)] font-sans">/- /month</span>
                    </div>
                    <p className="text-[var(--color-brand-text-secondary)] mb-8 h-[50px]">
                        Professional-grade fitness insights at our best price.
                    </p>

                    <ul className="space-y-4 border-t border-[var(--color-brand-border)] pt-8 mb-10 text-left">
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Wearable included</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Sleep & Strain tracking</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Recovery score</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Standard app features</li>
                        <li className="flex items-center gap-3 text-[var(--color-brand-text-secondary)]"><X className="text-[var(--color-brand-text-secondary)] w-5 h-5 flex-shrink-0" /> Advanced longevity insights</li>
                    </ul>

                    <button 
                        onClick={() => handleMembershipClick('core')}
                        className="w-full py-4 rounded-full font-bold uppercase tracking-wide bg-[var(--color-brand-text-primary)] text-black hover:bg-[var(--color-brand-text-secondary)] transition-colors"
                    >
                        Get AURA Core
                    </button>
                </motion.div>

                {/* Peak Plan */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="bg-[var(--color-brand-card)] card-glow-border rounded-[24px] p-12 border border-[var(--color-accent)] relative overflow-hidden transition-transform duration-300 hover:-translate-y-2"
                >
                    <div className="absolute top-[25px] -right-[35px] bg-[var(--color-accent)] text-black px-10 py-1 text-xs font-black uppercase tracking-widest rotate-45 shadow-md">
                        Most Popular
                    </div>
                    <div className="inline-block px-4 py-2 bg-[rgba(0,255,127,0.1)] text-[var(--color-accent)] rounded-full text-sm font-semibold uppercase tracking-widest mb-6 border border-[rgba(0,255,127,0.3)]">
                        AURA Peak
                    </div>
                    <div className="font-[family-name:var(--font-heading)] font-bold text-6xl mb-2">
                        ₹1999<span className="text-lg font-normal text-[var(--color-brand-text-secondary)] font-sans">/- /month</span>
                    </div>
                    <p className="text-[var(--color-brand-text-secondary)] mb-8 h-[50px]">
                        Advanced health, fitness, & longevity insights.
                    </p>

                    <ul className="space-y-4 border-t border-[var(--color-brand-border)] pt-8 mb-10 text-left">
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Premium wearable included</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Sleep, Strain & Recovery</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Healthspan & Aging tracking</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> VIP Support</li>
                        <li className="flex items-center gap-3"><Check className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Early access to new features</li>
                    </ul>

                    <button 
                        onClick={() => handleMembershipClick('peak')}
                        className="w-full py-4 rounded-full font-bold uppercase tracking-wide bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-hover)] transition-all hover:shadow-[0_10px_20px_rgba(0,255,127,0.2)]"
                    >
                        Get AURA Peak
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
