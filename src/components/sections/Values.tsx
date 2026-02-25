"use client"
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Moon, HeartPulse, BatteryCharging } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Values() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate the cards staggering in
            gsap.fromTo('.value-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 80%",
                    }
                }
            );

            // Odometer Logic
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

            // Animate the stat items (containers)
            gsap.fromTo('.stat-item',
                { scale: 0.8, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: "top 85%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="pt-[120px] bg-[#111]">
            <div className="max-w-[1400px] mx-auto px-[5%]">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl mb-4 font-bold">Wear AURA daily. Improve your health.</h2>
                    <p className="max-w-[700px] mx-auto text-lg text-[var(--color-brand-text-secondary)]">
                        Our members see faster gains, stronger habits, and better outcomes across their fitness goals by understanding the complete picture of their body.
                    </p>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="value-card card-glow-border bg-[var(--color-brand-card)] p-12 rounded-3xl border border-[var(--color-brand-border)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-[rgba(0,255,127,0.3)]">
                        <Moon className="w-10 h-10 text-[var(--color-accent)] mb-6" />
                        <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-heading)]">Optimize Sleep</h3>
                        <p className="text-[var(--color-brand-text-secondary)]">Track all four sleep stages with lab-level accuracy. Get recommendations on optimal bed and wake times to help your body recover.</p>
                    </div>

                    <div className="value-card card-glow-border bg-[var(--color-brand-card)] p-12 rounded-3xl border border-[var(--color-brand-border)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-[rgba(0,255,127,0.3)]">
                        <HeartPulse className="w-10 h-10 text-[var(--color-accent)] mb-6" />
                        <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-heading)]">Measure Strain</h3>
                        <p className="text-[var(--color-brand-text-secondary)]">Understand how hard your cardiovascular and muscular systems are working every day with a personalized Strain Score.</p>
                    </div>

                    <div className="value-card card-glow-border bg-[var(--color-brand-card)] p-12 rounded-3xl border border-[var(--color-brand-border)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:border-[rgba(0,255,127,0.3)]">
                        <BatteryCharging className="w-10 h-10 text-[var(--color-accent)] mb-6" />
                        <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-heading)]">Maximize Recovery</h3>
                        <p className="text-[var(--color-brand-text-secondary)]">Know exactly how your body adapts to training, stress, and lifestyle choices. Know when to push hard and when to rest.</p>
                    </div>
                </div>
            </div>

            {/* Impact Banner */}
            <div className="mt-[120px] py-[100px] bg-gradient-to-br from-[#111] to-black border-y border-[var(--color-brand-border)] text-center overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-[5%]">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">The AURA Impact</h2>
                    <p className="text-[var(--color-brand-text-secondary)] mb-12">Data-backed results from our community.</p>

                    <div ref={statsRef} className="flex flex-col md:flex-row justify-center gap-12 md:gap-24">
                        <div className="stat-item">
                            <h3 className="text-5xl md:text-6xl font-extrabold text-[var(--color-accent)] mb-2 font-[family-name:var(--font-heading)]">
                                +<span className="count-num" data-val="91">0</span>
                            </h3>
                            <p className="text-lg font-medium text-[var(--color-brand-text-secondary)] uppercase tracking-wide">Minutes active per week</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="text-5xl md:text-6xl font-extrabold text-[var(--color-accent)] mb-2 font-[family-name:var(--font-heading)]">
                                +<span className="count-num" data-val="2.3">0</span>
                            </h3>
                            <p className="text-lg font-medium text-[var(--color-brand-text-secondary)] uppercase tracking-wide">Hours of sleep per week</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="text-5xl md:text-6xl font-extrabold text-[var(--color-accent)] mb-2 font-[family-name:var(--font-heading)]">
                                +<span className="count-num" data-val="10">0</span>%
                            </h3>
                            <p className="text-lg font-medium text-[var(--color-brand-text-secondary)] uppercase tracking-wide">Higher HRV</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
