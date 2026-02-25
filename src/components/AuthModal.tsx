"use client"
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const router = useRouter();
    const recaptchaRef = useRef<HTMLDivElement>(null);
    const recaptchaVerifier = useRef<RecaptchaVerifier | null>(null);

    useEffect(() => {
        if (isOpen && recaptchaRef.current && !recaptchaVerifier.current) {
            try {
                recaptchaVerifier.current = new RecaptchaVerifier(auth, recaptchaRef.current, {
                    'size': 'invisible',
                    'callback': () => {
                        // reCAPTCHA solved, allow signInWithPhoneNumber.
                    },
                    'expired-callback': () => {
                        // Response expired. Ask user to solve reCAPTCHA again.
                    }
                });
            } catch (err) {
                console.error("Recaptcha init error:", err);
            }
        }

        return () => {
            if (recaptchaVerifier.current) {
                try {
                    recaptchaVerifier.current.clear();
                    recaptchaVerifier.current = null;
                } catch (err) {
                    console.error("Recaptcha clear error:", err);
                }
            }
        };
    }, [isOpen]);

    // Reset state when modal is closed
    useEffect(() => {
        if (!isOpen) {
            setPhoneNumber('');
            setOtp('');
            setStep('phone');
            setError('');
        }
    }, [isOpen]);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phoneNumber || phoneNumber.length < 10) {
            setError('Please enter a valid phone number');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const appVerifier = recaptchaVerifier.current;
            if (!appVerifier) throw new Error("Recaptcha not initialized");

            const fullPhoneNumber = `+91${phoneNumber}`;
            const confirmation = await signInWithPhoneNumber(auth, fullPhoneNumber, appVerifier);
            setConfirmationResult(confirmation);
            setStep('otp');
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to send OTP. Please try again.');

            // Re-initialize recaptcha on certain errors if needed, but primarily clear it
            if (recaptchaVerifier.current) {
                try {
                    recaptchaVerifier.current.clear();
                    recaptchaVerifier.current = null;
                    // It will re-init on next focus/render due to useEffect
                } catch (e) {
                    console.error("Error clearing recaptcha:", e);
                }
            }
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otp || otp.length < 6) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        setError('');

        try {
            if (!confirmationResult) throw new Error("No confirmation result found");
            await confirmationResult.confirm(otp);

            // Clear inputs after successful login
            setPhoneNumber('');
            setOtp('');
            setStep('phone');
            setError('');

            onClose();
            router.push('/');
        } catch (err: any) {
            console.error(err);
            setError('Invalid OTP. Please check and try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="card-glow-border relative w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-[30px] p-8 shadow-2xl overflow-hidden"
            >
                {/* Make border always visible */}
                <style jsx>{`
                    .card-glow-border::before {
                        opacity: 1 !important;
                        animation: rotate-border 4s linear infinite !important;
                    }
                `}</style>

                <div className="relative z-10">
                    {/* Glow Effect */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--color-accent)]/10 blur-[80px] rounded-full" />

                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <div className="mb-8 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] mb-4">
                            {step === 'phone' ? <Phone size={32} /> : <ShieldCheck size={32} />}
                        </div>
                        <h2 className="text-3xl font-bold mb-2">
                            {step === 'phone' ? 'Welcome to AURA' : 'Verify Identity'}
                        </h2>
                        <p className="text-white/50">
                            {step === 'phone'
                                ? 'Enter your phone number to login or join the peak.'
                                : `We sent a code to +91${phoneNumber}`}
                        </p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={step === 'phone' ? handleSendOTP : handleVerifyOTP} className="space-y-6">
                        {step === 'phone' ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-white/40 mb-2 ml-1">Phone Number</label>
                                    <div className="relative flex items-center">
                                        <div className="absolute left-6 text-white/50 font-medium">
                                            +91
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="98765 43210"
                                            value={phoneNumber}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '');
                                                if (val.length <= 10) {
                                                    setPhoneNumber(val);
                                                }
                                            }}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-16 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                            autoFocus
                                        />
                                    </div>
                                    <p className="text-[10px] text-white/30 mt-3 text-center px-4">
                                        By continuing, you agree to receive an SMS for verification. Message and data rates may apply.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-white/40 mb-2 ml-1">One-Time Password</label>
                                <input
                                    type="text"
                                    maxLength={6}
                                    placeholder="000000"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-center text-2xl tracking-[1em] placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={() => setStep('phone')}
                                    className="w-full text-center text-[var(--color-accent)] text-sm mt-4 hover:underline"
                                >
                                    Change phone number
                                </button>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-[var(--color-accent)] text-black rounded-2xl font-bold uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-[0_10px_20px_rgba(0,255,127,0.15)]"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    {step === 'phone' ? 'Send Code' : 'Verify & Enter'}
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div id="recaptcha-container" ref={recaptchaRef} className="hidden"></div>
                </div>
            </motion.div>
        </div>
    );
}
