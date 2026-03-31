"use client"
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Thermometer, Wind, Bed, Battery, Droplets, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import BMICalculator from '@/components/BMICalculator';

gsap.registerPlugin(ScrollTrigger);

export default function Technology() {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const feature1Ref = useRef<HTMLDivElement>(null);
    const feature2Ref = useRef<HTMLDivElement>(null);
    const [isBMIOpen, setIsBMIOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Sensor Grid Animation
            gsap.fromTo('.sensor-card',
                { scale: 0.9, opacity: 0, y: 30 },
                {
                    scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 80%",
                    }
                }
            );

            // Feature Animations
            const features = [feature1Ref.current, feature2Ref.current];
            features.forEach((feat) => {
                if (!feat) return;
                const text = feat.querySelector('.tech-text');
                const img = feat.querySelector('.tech-img');

                gsap.fromTo(text,
                    { x: -50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: feat, start: "top 75%" } }
                );
                gsap.fromTo(img,
                    { x: 50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power2.out", scrollTrigger: { trigger: feat, start: "top 75%" } }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="technology" ref={sectionRef} className="pt-[150px] bg-gradient-to-b from-[#111] to-[#0d0d0d] relative">
            <div className="max-w-[1400px] mx-auto px-[5%] text-center mb-20">
                <span className="text-[var(--color-accent)] font-[family-name:var(--font-heading)] uppercase tracking-widest block mb-4 font-bold">Hardware</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Built to be worn 24/7.</h2>
                <p className="max-w-[600px] mx-auto text-lg text-[var(--color-brand-text-secondary)]">
                    Designed to disappear. The AURA sensor is engineered to comfortably capture continuous data without interrupting your life.
                </p>
            </div>

            <div className="max-w-[1400px] mx-auto px-[5%]">
                <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-[120px]">
                    <div className="sensor-card card-glow-border bg-[var(--color-brand-card)] p-8 rounded-[20px] text-center border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/50 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(0,255,127,0.1)] transition-all duration-300 group">
                        <div className="w-16 h-16 mx-auto bg-[#222] rounded-full flex items-center justify-center mb-6 text-[var(--color-brand-text-primary)] group-hover:scale-110 group-hover:bg-[#2a2a2a] transition-all duration-300">
                            <Heart size={28} />
                        </div>
                        <h3 className="font-bold text-lg mb-2 group-hover:text-[var(--color-accent)] transition-colors">Heart Rate</h3>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">Continuous monitoring.</p>
                    </div>
                    <div className="sensor-card card-glow-border bg-[var(--color-brand-card)] p-8 rounded-[20px] text-center border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/50 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(0,255,127,0.1)] transition-all duration-300 group">
                        <div className="w-16 h-16 mx-auto bg-[#222] rounded-full flex items-center justify-center mb-6 text-[var(--color-brand-text-primary)] group-hover:scale-110 group-hover:bg-[#2a2a2a] transition-all duration-300">
                            <Thermometer size={28} />
                        </div>
                        <h3 className="font-bold text-lg mb-2 group-hover:text-[var(--color-accent)] transition-colors">Skin Temp</h3>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">Track body variations.</p>
                    </div>
                    <div className="sensor-card card-glow-border bg-[var(--color-brand-card)] p-8 rounded-[20px] text-center border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/50 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(0,255,127,0.1)] transition-all duration-300 group">
                        <div className="w-16 h-16 mx-auto bg-[#222] rounded-full flex items-center justify-center mb-6 text-[var(--color-brand-text-primary)] group-hover:scale-110 group-hover:bg-[#2a2a2a] transition-all duration-300">
                            <Wind size={28} />
                        </div>
                        <h3 className="font-bold text-lg mb-2 group-hover:text-[var(--color-accent)] transition-colors">Blood Oxygen</h3>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">SpO2 levels at night.</p>
                    </div>
                    <div className="sensor-card card-glow-border bg-[var(--color-brand-card)] p-8 rounded-[20px] text-center border border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/50 hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(0,255,127,0.1)] transition-all duration-300 group">
                        <div className="w-16 h-16 mx-auto bg-[#222] rounded-full flex items-center justify-center mb-6 text-[var(--color-brand-text-primary)] group-hover:scale-110 group-hover:bg-[#2a2a2a] transition-all duration-300">
                            <Bed size={28} />
                        </div>
                        <h3 className="font-bold text-lg mb-2 group-hover:text-[var(--color-accent)] transition-colors">Sleep Stages</h3>
                        <p className="text-sm text-[var(--color-brand-text-secondary)]">Lab-grade accuracy.</p>
                    </div>
                </div>

                {/* Feature 1 */}
                <div ref={feature1Ref} className="flex flex-col md:flex-row items-center gap-16 mb-[120px]">
                    <div className="tech-text flex-1">
                        <span className="text-[var(--color-accent)] font-bold uppercase tracking-widest block mb-4">Battery</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Never miss a moment of insights.</h2>
                        <p className="text-[var(--color-brand-text-secondary)] text-lg mb-8">
                            Our innovative waterproof battery pack slides seamlessly onto your AURA to charge it while you wear it. Never take it off. Never miss a beat.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3"><Battery className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Up to 5 days battery life</li>
                            <li className="flex items-center gap-3"><Battery className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> Wireless battery pack</li>
                        </ul>
                    </div>
                    <div className="tech-img card-glow-border flex-1 h-[400px] w-full bg-black rounded-[30px] border border-[var(--color-brand-border)] flex items-center justify-center hover:border-[var(--color-accent)]/30 hover:scale-[1.02] transition-all duration-500 overflow-hidden shadow-2xl group">
                        <img
                            src="/images/tech-battery.jpg"
                            alt="AURA Watch"
                            className="w-full h-full object-contain p-8 group-hover:scale-110 transition-all duration-700"
                        />
                    </div>
                </div>

                {/* Feature 2 */}
                <div ref={feature2Ref} className="flex flex-col md:flex-row-reverse items-center gap-16 pb-[100px]">
                    <div className="tech-text flex-1">
                        <span className="text-[var(--color-accent)] font-bold uppercase tracking-widest block mb-4">Design</span>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">For every swim & sweat.</h2>
                        <p className="text-[var(--color-brand-text-secondary)] text-lg mb-8">
                            Engineered to withstand the toughest elements. The sensor and bands are designed to dry quickly, breathe easily, and stay secure during your most intense workouts.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3"><Droplets className="text-[var(--color-accent)] w-5 h-5 flex-shrink-0" /> 100% Waterproof (Up to 10m)</li>
                        </ul>
                    </div>
                    <div className="tech-img card-glow-border flex-1 h-[400px] w-full bg-[var(--color-brand-card)] rounded-[30px] border border-[var(--color-brand-border)] flex items-center justify-center hover:border-[var(--color-accent)]/30 hover:scale-[1.02] transition-all duration-500 overflow-hidden shadow-2xl group">
                        <img
                            src="/images/tech-design.jpg"
                            alt="Swimming with AURA"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        />
                    </div>
                </div>

                {/* CTA Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 pb-20 text-center"
                >
                    <h3 className="text-2xl font-bold mb-6">Ready to experience the future?</h3>
                    <Link 
                        href="/gear"
                        className="inline-flex items-center justify-center px-10 py-4 rounded-full font-[family-name:var(--font-heading)] font-semibold text-lg uppercase tracking-wide cursor-pointer transition-all bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-hover)] hover:shadow-[0_10px_25px_rgba(0,255,127,0.3)]"
                    >
                        Shop AURA Gear
                    </Link>
                </motion.div>
            </div>

            {/* BMI Calculator Toggle */}
            <div className="fixed bottom-10 right-10 z-[60]">
                <button
                    onClick={() => setIsBMIOpen(true)}
                    className="w-16 h-16 bg-[var(--color-accent)] text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all group"
                    aria-label="BMI Calculator"
                >
                    <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
            </div>

            {/* BMI Calculator Modal */}
            <BMICalculator isOpen={isBMIOpen} onClose={() => setIsBMIOpen(false)} />
        </section>
    );
}
