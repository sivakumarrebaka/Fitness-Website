"use client"
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, ShieldCheck, ArrowRight, Loader2, ChevronLeft, UserCircle2, CheckCircle2 } from 'lucide-react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

type Step = 'info' | 'phone' | 'otp';

export default function SignupPage() {
    const [step, setStep] = useState<Step>('info');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [gender, setGender] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const { user, loading: authLoading } = useAuth();

    const router = useRouter();
    const recaptchaRef = useRef<HTMLDivElement>(null);
    const recaptchaVerifier = useRef<RecaptchaVerifier | null>(null);

    // Redirect if already logged in
    useEffect(() => {
        if (!authLoading && user) {
            router.push('/');
        }
    }, [user, authLoading, router]);

    // Initialize reCAPTCHA (Invisible, hidden via CSS)
    useEffect(() => {
        if (!recaptchaVerifier.current && recaptchaRef.current) {
            try {
                recaptchaVerifier.current = new RecaptchaVerifier(auth, recaptchaRef.current, {
                    'size': 'invisible',
                    'callback': () => { }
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
    }, []);

    const validateInfo = () => {
        if (!fullName.trim() || fullName.length < 2) {
            setError('Please enter your full name');
            return false;
        }
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address');
            return false;
        }
        if (!gender) {
            setError('Please select your gender');
            return false;
        }
        return true;
    };

    const handleInfoSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (validateInfo()) {
            setStep('phone');
        }
    };

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phoneNumber || phoneNumber.length < 10) {
            setError('Please enter a valid 10-digit phone number');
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
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otp || otp.length < 6) {
            setError('Please enter the 6-digit code');
            return;
        }

        setLoading(true);
        setError('');

        try {
            if (!confirmationResult) throw new Error("Verification session expired");
            const result = await confirmationResult.confirm(otp);

            if (result.user) {
                try {
                    // Update Auth Profile
                    await updateProfile(result.user, {
                        displayName: fullName
                    });

                    // Save to Firestore
                    await setDoc(doc(db, "users", result.user.uid), {
                        fullName,
                        email,
                        gender,
                        phoneNumber: `+91${phoneNumber}`,
                        createdAt: new Date().toISOString(),
                        role: 'member'
                    });
                } catch (profileErr) {
                    console.error("Profile/Firestore update error:", profileErr);
                    // We don't block navigation if just profile update fails
                }

                // Success redirect
                router.push('/');
            }
        } catch (err: any) {
            console.error("Verification error:", err);
            if (err.code === 'auth/invalid-verification-code') {
                setError('Invalid OTP. Please check and try again.');
            } else {
                setError(err.message || 'Verification failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[var(--color-brand-bg)] flex items-center justify-center p-4 pt-[120px] pb-20">
            {/* Background Decorations */}
            <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-[var(--color-accent)]/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="w-full max-w-xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card-glow-border bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden"
                >
                    {/* Make border always visible */}
                    <style jsx>{`
                        .card-glow-border::before {
                            opacity: 1 !important;
                            animation: rotate-border 4s linear infinite !important;
                        }
                    `}</style>

                    <div className="relative z-10">
                        {/* Header */}
                        <div className="text-center mb-10">
                            <Link href="/" className="inline-block font-[family-name:var(--font-heading)] font-extrabold text-3xl tracking-widest uppercase mb-8">
                                AURA<span className="text-[var(--color-accent)]">.</span>
                            </Link>
                            <h1 className="text-3xl font-bold mb-2">Create Your Account</h1>
                            <p className="text-white/40">Step into the future of fitness and recovery.</p>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex gap-2 mb-10">
                            {(['info', 'phone', 'otp'] as Step[]).map((s, i) => {
                                const steps = ['info', 'phone', 'otp'];
                                const currentIndex = steps.indexOf(step);
                                const itemIndex = i;
                                const isActive = itemIndex <= currentIndex;

                                return (
                                    <div key={s} className="flex-1 h-1.5 rounded-full overflow-hidden bg-white/5">
                                        <motion.div
                                            className="h-full bg-[var(--color-accent)]"
                                            initial={{ width: 0 }}
                                            animate={{ width: isActive ? '100%' : '0%' }}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center flex items-center justify-center gap-2"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                {error}
                            </motion.div>
                        )}

                        <AnimatePresence mode="wait">
                            {step === 'info' && (
                                <motion.form
                                    key="info"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onSubmit={handleInfoSubmit}
                                    className="space-y-6"
                                >
                                    <div className="space-y-4">
                                        <div className="relative group">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[var(--color-accent)] transition-colors">
                                                <User size={20} />
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                            />
                                        </div>

                                        <div className="relative group">
                                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[var(--color-accent)] transition-colors">
                                                <Mail size={20} />
                                            </div>
                                            <input
                                                type="email"
                                                placeholder="Email Address"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                            />
                                        </div>

                                        <div className="grid grid-cols-3 gap-3">
                                            {['Male', 'Female', 'Other'].map((g) => (
                                                <button
                                                    key={g}
                                                    type="button"
                                                    onClick={() => setGender(g)}
                                                    className={`py-4 rounded-2xl border transition-all text-sm font-medium ${gender === g ? 'bg-[var(--color-accent)] text-black border-[var(--color-accent)]' : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10'}`}
                                                >
                                                    {g}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-[var(--color-accent)] text-black rounded-2xl font-bold uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-all flex items-center justify-center gap-2 group mt-8 shadow-[0_10px_25px_rgba(0,255,127,0.2)]"
                                    >
                                        Continue to Phone
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </motion.form>
                            )}

                            {step === 'phone' && (
                                <motion.form
                                    key="phone"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onSubmit={handleSendOTP}
                                    className="space-y-6"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setStep('info')}
                                        className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm mb-4"
                                    >
                                        <ChevronLeft size={16} /> Back to details
                                    </button>

                                    <div className="space-y-6">
                                        <div className="relative flex items-center">
                                            <div className="absolute left-6 text-[var(--color-accent)] font-bold text-lg">
                                                +91
                                            </div>
                                            <input
                                                type="tel"
                                                placeholder="98765 43210"
                                                value={phoneNumber}
                                                onChange={(e) => {
                                                    const val = e.target.value.replace(/\D/g, '');
                                                    if (val.length <= 10) setPhoneNumber(val);
                                                }}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-20 pr-6 text-white text-xl font-medium tracking-wide placeholder:text-white/10 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                                autoFocus
                                            />
                                        </div>
                                        <p className="text-xs text-center text-white/30 px-10">
                                            We'll send a 6-digit verification code to this number to verify your identity.
                                        </p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading || phoneNumber.length < 10}
                                        className="w-full py-4 bg-[var(--color-accent)] text-black rounded-2xl font-bold uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-[0_10px_25px_rgba(0,255,127,0.2)]"
                                    >
                                        {loading ? <Loader2 className="animate-spin" /> : (
                                            <>
                                                Send Verification Code
                                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </motion.form>
                            )}

                            {step === 'otp' && (
                                <motion.form
                                    key="otp"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    onSubmit={handleVerifyOTP}
                                    className="space-y-8"
                                >
                                    <div className="text-center">
                                        <p className="text-white/40 mb-6 font-medium">
                                            Verification code sent to <span className="text-white">+91 {phoneNumber}</span>
                                        </p>
                                        <input
                                            type="text"
                                            maxLength={6}
                                            placeholder="000000"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-4 text-white text-center text-3xl font-bold tracking-[0.5em] placeholder:text-white/5 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors"
                                            autoFocus
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setStep('phone')}
                                            className="mt-6 text-[var(--color-accent)] text-sm font-medium hover:underline opacity-70 hover:opacity-100 transition-all"
                                        >
                                            Didn't get the code? Edit Number
                                        </button>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading || otp.length < 6}
                                        className="w-full py-4 bg-[var(--color-accent)] text-black rounded-2xl font-bold uppercase tracking-wider hover:bg-[var(--color-accent-hover)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-[0_10px_25px_rgba(0,255,127,0.2)]"
                                    >
                                        {loading ? <Loader2 className="animate-spin" /> : (
                                            <>
                                                Complete Signup
                                                <CheckCircle2 size={20} />
                                            </>
                                        )}
                                    </button>
                                </motion.form>
                            )}
                        </AnimatePresence>

                        {/* Footer */}
                        <div className="mt-10 pt-8 border-t border-white/5 text-center">
                            <p className="text-white/30 text-sm">
                                Already have an account?{' '}
                                <Link href="/?auth=login" className="text-[var(--color-accent)] font-semibold hover:underline">
                                    Log In
                                </Link>
                            </p>
                        </div>

                        <div id="recaptcha-container" ref={recaptchaRef} className="hidden"></div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
