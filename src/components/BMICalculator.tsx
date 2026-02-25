"use client"
import React, { useState } from 'react';
import { X, Calculator, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BMICalculatorProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BMICalculator({ isOpen, onClose }: BMICalculatorProps) {
    const [weight, setWeight] = useState<string>('');
    const [height, setHeight] = useState<string>('');
    const [age, setAge] = useState<string>('');
    const [result, setResult] = useState<{ bmi: number; category: string } | null>(null);

    const calculateBMI = (e: React.FormEvent) => {
        e.preventDefault();
        const w = parseFloat(weight);
        const h = parseFloat(height) / 100; // cm to m

        if (w > 0 && h > 0) {
            const bmi = parseFloat((w / (h * h)).toFixed(1));
            let category = '';
            if (bmi < 18.5) category = 'Underweight';
            else if (bmi < 25) category = 'Normal';
            else if (bmi < 30) category = 'Overweight';
            else category = 'Obese';

            setResult({ bmi, category });
        }
    };

    const reset = () => {
        setWeight('');
        setHeight('');
        setAge('');
        setResult(null);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-[450px] bg-[#1a1a1a] border border-[#2a2a2a] rounded-[30px] p-8 shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[var(--color-accent)]/10 rounded-xl flex items-center justify-center text-[var(--color-accent)]">
                                    <Calculator size={22} />
                                </div>
                                <h2 className="text-2xl font-bold">BMI Calculator</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-white/50 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={calculateBMI} className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/50 px-1">Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) => setWeight(e.target.value)}
                                        placeholder="70"
                                        required
                                        className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-2xl px-5 py-4 focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/50 px-1">Height (cm)</label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(e.target.value)}
                                        placeholder="175"
                                        required
                                        className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-2xl px-5 py-4 focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/50 px-1">Age</label>
                                <input
                                    type="number"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    placeholder="25"
                                    required
                                    className="w-full bg-[#0d0d0d] border border-[#2a2a2a] rounded-2xl px-5 py-4 focus:border-[var(--color-accent)] focus:outline-none transition-colors"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-[var(--color-accent)] text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[var(--color-accent)]/20"
                            >
                                Calculate Result
                            </button>
                        </form>

                        {/* Result Display */}
                        <AnimatePresence>
                            {result && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="mt-8 pt-8 border-t border-[#2a2a2a]"
                                >
                                    <div className="text-center">
                                        <div className="text-sm text-white/50 uppercase tracking-widest mb-1">Your BMI Score</div>
                                        <div className="text-5xl font-black text-[var(--color-accent)] mb-2">{result.bmi}</div>
                                        <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider ${result.category === 'Normal' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                                            }`}>
                                            {result.category}
                                        </div>
                                    </div>

                                    <div className="mt-8 p-4 bg-[#222]/50 rounded-2xl flex items-start gap-3">
                                        <Info size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
                                        <p className="text-xs text-white/40 leading-relaxed">
                                            Body Mass Index (BMI) is a simplified health indicator based on your height and weight. For a more comprehensive body composition analysis, use the AURA sensor.
                                        </p>
                                    </div>

                                    <button
                                        onClick={reset}
                                        className="w-full mt-6 text-sm text-white/30 hover:text-white transition-colors"
                                    >
                                        Calculate again
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
