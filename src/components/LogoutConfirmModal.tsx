"use client"
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, X, AlertTriangle } from 'lucide-react';

interface LogoutConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function LogoutConfirmModal({ isOpen, onClose, onConfirm }: LogoutConfirmModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="card-glow-border relative w-full max-w-sm bg-[#1a1a1a] border border-white/10 rounded-[30px] p-8 shadow-2xl overflow-hidden text-center transition-all duration-500"
                    style={{
                        '--color-accent': '#ef4444',
                    } as React.CSSProperties}
                >
                    {/* Make border always visible for modal */}
                    <style jsx>{`
                        .card-glow-border::before {
                            opacity: 1 !important;
                            animation: rotate-border 4s linear infinite !important;
                        }
                    `}</style>

                    <div className="relative z-10">
                        {/* Glow Effect */}
                        <div className="absolute -top-12 -right-12 w-24 h-24 bg-red-500/10 blur-[40px] rounded-full" />

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-500/10 text-red-500 mb-4">
                                <LogOut size={32} />
                            </div>
                            <h2 className="text-2xl font-bold mb-2 font-[family-name:var(--font-heading)]">Logout Confirmation</h2>
                            <p className="text-white/50">Are you sure you want to sign out of your AURA account?</p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={onConfirm}
                                className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold uppercase tracking-wider hover:bg-red-600 transition-all flex items-center justify-center gap-2 group shadow-[0_10px_20px_rgba(239,68,68,0.2)]"
                            >
                                <LogOut size={18} />
                                Log Out
                            </button>
                            <button
                                onClick={onClose}
                                className="w-full py-4 bg-white/5 text-white/70 rounded-2xl font-bold uppercase tracking-wider hover:bg-white/10 transition-all border border-white/10"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
