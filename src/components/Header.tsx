"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { ShoppingCart, Menu, X, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './AuthModal';
import LogoutConfirmModal from './LogoutConfirmModal';

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Memberships', href: '/memberships' },
    { name: 'Technology', href: '/technology' },
    { name: 'The Science', href: '/science' },
    { name: 'Contact', href: '/contact' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const { user, logout } = useAuth();

    useEffect(() => {
        if (searchParams.get('auth') === 'login' && !user) {
            setIsAuthModalOpen(true);
            // Clear the param after opening to avoid re-opening on manual refresh/nav
            const newParams = new URLSearchParams(searchParams.toString());
            newParams.delete('auth');
            const newSearch = newParams.toString();
            const query = newSearch ? `?${newSearch}` : '';
            router.replace(`${pathname}${query}`, { scroll: false });
        }
    }, [searchParams, user, pathname, router]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const getUserDisplay = (user: any) => {
        if (user.displayName) return user.displayName;
        const phone = user.phoneNumber;
        if (!phone) return 'User';
        return phone.length > 10 ? `...${phone.slice(-4)}` : phone;
    };

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d0d0d]/95 backdrop-blur-md py-4 border-b border-[var(--color-brand-border)]' : 'py-5'}`}>
            <div className="max-w-[1400px] mx-auto px-[5%] flex justify-between items-center">
                <Link
                    href="/"
                    className="font-[family-name:var(--font-heading)] font-extrabold text-2xl tracking-widest uppercase cursor-pointer"
                >
                    AURA<span className="text-[var(--color-accent)]">.</span>
                </Link>

                <nav className="hidden lg:flex gap-8 list-none">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`text-sm font-medium uppercase tracking-wide cursor-pointer relative after:content-[''] after:absolute after:-bottom-[5px] after:left-0 after:h-[2px] after:bg-[var(--color-accent)] after:transition-all hover:after:w-full ${pathname === item.href ? 'after:w-full text-[var(--color-accent)]' : 'after:w-0'}`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="hidden lg:flex items-center gap-6">
                    <button className="text-[var(--color-brand-text-primary)] hover:text-[var(--color-accent)] transition-colors">
                        <ShoppingCart size={20} />
                    </button>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link
                                href="/profile"
                                className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-[var(--color-accent)] transition-colors group"
                            >
                                <UserIcon size={16} className="text-[var(--color-accent)] group-hover:scale-110 transition-transform" />
                                {getUserDisplay(user)}
                            </Link>
                            <button
                                onClick={() => setIsLogoutModalOpen(true)}
                                className="p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-red-400 transition-all font-bold uppercase text-[10px] tracking-widest border border-white/5"
                                title="Logout"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsAuthModalOpen(true)}
                                className="text-sm font-bold uppercase tracking-widest hover:text-[var(--color-accent)] transition-colors"
                            >
                                Login
                            </button>
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center px-8 py-3 rounded-full font-[family-name:var(--font-heading)] font-semibold text-sm uppercase tracking-wide cursor-pointer transition-all bg-[var(--color-brand-text-primary)] text-[var(--color-brand-bg)] hover:bg-[var(--color-brand-text-secondary)] hover:-translate-y-0.5"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

                <button
                    className="lg:hidden text-[var(--color-brand-text-primary)]"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[var(--color-brand-bg)] z-40 flex flex-col justify-center items-center"
                    >
                        <nav className="flex flex-col gap-8 text-center list-none">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`font-[family-name:var(--font-heading)] text-3xl font-bold uppercase cursor-pointer ${pathname === item.href ? 'text-[var(--color-accent)]' : ''}`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        {user ? (
                            <div className="mt-12 flex flex-col items-center gap-4">
                                <Link
                                    href="/profile"
                                    onClick={() => setIsOpen(false)}
                                    className="text-xl font-bold text-white hover:text-[var(--color-accent)] transition-colors"
                                >
                                    {getUserDisplay(user)}
                                </Link>
                                <button
                                    onClick={() => { setIsLogoutModalOpen(true); setIsOpen(false); }}
                                    className="text-red-400 font-bold uppercase tracking-widest text-sm mt-2"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                <button
                                    onClick={() => { setIsAuthModalOpen(true); setIsOpen(false); }}
                                    className="mt-12 text-xl font-bold uppercase tracking-widest text-white/70"
                                >
                                    Login
                                </button>
                                <Link
                                    href="/signup"
                                    onClick={() => setIsOpen(false)}
                                    className="mt-6 inline-flex items-center justify-center px-10 py-4 rounded-full font-[family-name:var(--font-heading)] font-semibold text-lg uppercase tracking-wide bg-[var(--color-brand-text-primary)] text-[var(--color-brand-bg)]"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
            <LogoutConfirmModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={() => {
                    logout();
                    setIsLogoutModalOpen(false);
                }}
            />
        </header>
    );
}
