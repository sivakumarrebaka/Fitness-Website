"use client"
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center overflow-hidden pt-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_center,rgba(0,255,127,0.15)_0%,rgba(13,13,13,1)_60%)] -z-10" />

            <div className="max-w-[1400px] w-full mx-auto px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.1,
                                delayChildren: 0.3,
                            }
                        }
                    }}
                    className="max-w-[600px] z-10"
                >
                    <h1 className="text-5xl md:text-6xl lg:text-[5rem] mb-6 text-gradient hover:scale-110 transition-all duration-500 font-extrabold leading-tight overflow-hidden">
                        {["Unlock", "Your", "Full", "Potential."].map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={{
                                    hidden: { y: "100%", opacity: 0 },
                                    visible: { y: 0, opacity: 1 }
                                }}
                                transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                                className="inline-block mr-[0.3em] last:mr-0"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="text-xl md:text-2xl mb-10 max-w-[500px] text-[var(--color-brand-text-secondary)] leading-relaxed"
                    >
                        The most advanced 24/7 fitness and health wearable. Optimize your sleep, track your strain, and understand your recovery.
                    </motion.p>
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link
                            href="/memberships"
                            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-[family-name:var(--font-heading)] font-semibold text-base uppercase tracking-wide cursor-pointer transition-all bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-hover)] hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(0,255,127,0.2)]"
                        >
                            Shop Memberships
                        </Link>
                        <Link
                            href="/technology"
                            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-[family-name:var(--font-heading)] font-semibold text-base uppercase tracking-wide cursor-pointer transition-all bg-transparent border border-[var(--color-brand-text-primary)] text-[var(--color-brand-text-primary)] hover:bg-[var(--color-brand-text-primary)] hover:text-black"
                        >
                            How it works
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Hero Image / Background */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-full lg:w-1/2 h-[80%] rounded-l-[40px] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] -z-10 opacity-30 lg:opacity-100 hidden md:block bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1510007558648-9cd3fbdb0503?auto=format&fit=crop&q=80&w=1200')" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-bg)] to-transparent rounded-l-[40px] hidden lg:block" />
                </motion.div>
            </div>
        </section>
    );
}
