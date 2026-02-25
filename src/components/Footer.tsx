"use client"
import Link from 'next/link';
import { Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black pt-20 pb-10 border-t border-[var(--color-brand-border)]">
            <div className="max-w-[1400px] mx-auto px-[5%]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16 mb-16">
                    <div>
                        <Link
                            href="/"
                            className="font-[family-name:var(--font-heading)] font-extrabold text-2xl tracking-widest uppercase cursor-pointer block mb-4"
                        >
                            AURA<span className="text-[var(--color-accent)]">.</span>
                        </Link>
                        <p className="text-sm max-w-[300px] text-[var(--color-brand-text-secondary)]">Advanced health, fitness, & longevity insights to help you perform at your peak, longer.</p>
                    </div>

                    <div>
                        <h4 className="text-lg uppercase tracking-wide mb-6 font-bold">Shop</h4>
                        <ul className="flex flex-col gap-3">
                            <li><Link href="/memberships" className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer text-sm transition-colors">AURA Core</Link></li>
                            <li><Link href="/memberships" className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer text-sm transition-colors">AURA Peak</Link></li>
                            <li><span className="text-[var(--color-brand-text-secondary)] cursor-not-allowed text-sm">Accessories</span></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg uppercase tracking-wide mb-6 font-bold">Discover</h4>
                        <ul className="flex flex-col gap-3">
                            <li><Link href="/technology" className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer text-sm transition-colors">Technology</Link></li>
                            <li><Link href="/science" className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer text-sm transition-colors">The Science</Link></li>
                            <li><span className="text-[var(--color-brand-text-secondary)] cursor-not-allowed text-sm">The Locker</span></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg uppercase tracking-wide mb-6 font-bold">Support</h4>
                        <ul className="flex flex-col gap-3">
                            <li><Link href="/contact" className="text-[var(--color-brand-text-secondary)] hover:text-[var(--color-accent)] cursor-pointer text-sm transition-colors">Contact Us</Link></li>
                            <li><span className="text-[var(--color-brand-text-secondary)] cursor-not-allowed text-sm">Shipping & Returns</span></li>
                            <li><span className="text-[var(--color-brand-text-secondary)] cursor-not-allowed text-sm">Warranty</span></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--color-brand-border)] text-[var(--color-brand-text-secondary)] text-sm gap-4">
                    <p>&copy; {new Date().getFullYear()} AURA Technology Inc. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-[var(--color-accent)]"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-[var(--color-accent)]"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-[var(--color-accent)]"><Youtube size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
