"use client"
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Science() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });

    useEffect(() => {
        const ctx = gsap.context(() => {
            const countElements = document.querySelectorAll('.count-num');
            countElements.forEach((el) => {
                const element = el as HTMLElement;
                const targetVal = parseFloat(element.getAttribute('data-val') || "0");
                const obj = { value: 0 };

                gsap.to(obj, {
                    value: targetVal,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                    },
                    onUpdate: () => {
                        if (targetVal % 1 === 0) {
                            element.innerText = Math.floor(obj.value).toString();
                        } else {
                            element.innerText = obj.value.toFixed(1);
                        }
                    }
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    // Parallax effect on the entire section
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

    const circleVariants: Variants = {
        hidden: { scale: 0.5, opacity: 0, rotate: -90 },
        visible: { scale: 1, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 100, damping: 20, duration: 1 } }
    };

    const textVariants: Variants = {
        hidden: { x: -30, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const textVariantsRight: Variants = {
        hidden: { x: 30, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="science" ref={containerRef} className="relative bg-[var(--color-brand-bg)] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]" />

            <div className="relative z-10 pt-[150px] pb-[50px]">
                <div className="max-w-[1400px] mx-auto px-[5%] text-center mb-[100px]">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <span className="text-[var(--color-accent)] font-[family-name:var(--font-heading)] uppercase tracking-widest block mb-4 font-bold">The Insights</span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Know your body.</h2>
                        <p className="max-w-[600px] mx-auto text-lg text-[var(--color-brand-text-secondary)]">
                            AURA translates your body's data into three core metrics, giving you a comprehensive understanding of your physiological state.
                        </p>
                    </motion.div>
                </div>

                {/* Recovery */}
                <div className="py-[80px] border-t border-[var(--color-brand-border)]">
                    <div className="max-w-[1400px] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div variants={textVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[var(--color-accent)]">Recovery</h2>
                            <p className="text-lg text-[var(--color-brand-text-secondary)] mb-6">
                                Recovery is a measure of your body's readiness to take on strain. AURA calculates your Recovery score (0-100%) every morning by analyzing your resting heart rate, heart rate variability (HRV), respiratory rate, and sleep quality.
                            </p>
                        </motion.div>
                        <motion.div variants={circleVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex justify-center flex-col items-center">
                            <div className="w-[300px] h-[300px] card-glow-border rounded-full flex flex-col items-center justify-center bg-[var(--color-brand-card)] border-8 border-[var(--color-accent)] shadow-[0_0_50px_rgba(0,255,127,0.3)]">
                                <div className="text-[5rem] font-black font-[family-name:var(--font-heading)] leading-none"><span className="count-num" data-val="92">0</span><span className="text-3xl">%</span></div>
                                <div className="text-sm uppercase tracking-widest text-[var(--color-brand-text-secondary)] mt-2 font-bold">Recovery</div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Strain */}
                <div className="py-[80px] bg-[#111]">
                    <div className="max-w-[1400px] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div variants={circleVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex justify-center flex-col items-center order-2 md:order-1">
                            <div className="w-[300px] h-[300px] card-glow-border rounded-full flex flex-col items-center justify-center bg-[var(--color-brand-card)] border-8 border-[#FF4500] shadow-[0_0_50px_rgba(255,69,0,0.2)]">
                                <div className="text-[5rem] font-black font-[family-name:var(--font-heading)] leading-none"><span className="count-num" data-val="16.4">0</span></div>
                                <div className="text-sm uppercase tracking-widest text-[var(--color-brand-text-secondary)] mt-2 font-bold">Strain</div>
                            </div>
                        </motion.div>
                        <motion.div variants={textVariantsRight} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="order-1 md:order-2">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#FF4500]">Strain</h2>
                            <p className="text-lg text-[var(--color-brand-text-secondary)] mb-6">
                                Strain measures the cardiovascular exertion experienced by your body over the course of the day. Scored on a scale of 0 to 21, it accounts for everything from a tough workout, to everyday stress, to illness.
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Sleep */}
                <div className="py-[80px]">
                    <div className="max-w-[1400px] mx-auto px-[5%] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div variants={textVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#8A2BE2]">Sleep</h2>
                            <p className="text-lg text-[var(--color-brand-text-secondary)] mb-6">
                                AURA tracks your sleep with lab-level accuracy, identifying Slow Wave Sleep (Deep) and REM sleep—the stages where your body repairs muscles and your brain consolidates memory.
                            </p>
                        </motion.div>
                        <motion.div variants={circleVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="flex justify-center flex-col items-center">
                            <div className="w-[300px] h-[300px] card-glow-border rounded-full flex flex-col items-center justify-center bg-[var(--color-brand-card)] border-8 border-[#8A2BE2] shadow-[0_0_50px_rgba(138,43,226,0.2)]">
                                <div className="text-[4rem] font-black font-[family-name:var(--font-heading)] leading-none"><span className="count-num" data-val="8">0</span><span className="text-2xl">h</span> <span className="count-num" data-val="12">0</span><span className="text-2xl">m</span></div>
                                <div className="text-sm uppercase tracking-widest text-[var(--color-brand-text-secondary)] mt-2 font-bold">Sleep</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
