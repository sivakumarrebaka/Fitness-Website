"use client"
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, User, Settings, ShieldCheck, LogOut } from 'lucide-react';
import LogoutConfirmModal from '@/components/LogoutConfirmModal';
import { useState } from 'react';

export default function ProfilePage() {
    const { user, loading, logout } = useAuth();
    const router = useRouter();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--color-brand-bg)] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <main className="min-h-screen pt-[150px] pb-20 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 font-[family-name:var(--font-heading)]">
                            Your <span className="text-[var(--color-accent)]">Peak</span> Profile
                        </h1>
                        <p className="text-white/50">Manage your AURA experience, {user.displayName || user.phoneNumber}</p>
                    </div>
                    <button
                        onClick={() => setIsLogoutModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all font-bold uppercase text-xs tracking-widest"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Stats Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30 transition-all cursor-pointer hover:-translate-y-1"
                    >
                        <div className="relative z-10">
                            <LayoutDashboard className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">My Stats</h3>
                            <p className="text-white/40 text-sm">View your 24/7 fitness insights and performance data.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30 transition-all cursor-pointer hover:-translate-y-1"
                    >
                        <div className="relative z-10">
                            <User className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">Account Details</h3>
                            <p className="text-white/40 text-sm">Manage your personal information and subscription plan.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30 transition-all cursor-pointer hover:-translate-y-1"
                    >
                        <div className="relative z-10">
                            <Settings className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">Settings</h3>
                            <p className="text-white/40 text-sm">Configure app notifications and device connectivity.</p>
                        </div>
                    </motion.div>
                </div>

                {/* Status Banner */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-12 p-8 rounded-[40px] bg-gradient-to-r from-[var(--color-accent)]/20 to-transparent border border-[var(--color-accent)]/30 flex items-center gap-6"
                >
                    <div className="w-16 h-16 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-black">
                        <ShieldCheck size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold mb-1 italic">Verified Peak Member</h2>
                        <p className="text-white/60">Your AURA device is synced and processing data.</p>
                    </div>
                </motion.div>
            </div>
            <LogoutConfirmModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={() => {
                    logout();
                    setIsLogoutModalOpen(false);
                }}
            />
        </main>
    );
}
