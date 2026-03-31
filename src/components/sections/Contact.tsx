"use client"
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle2, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        topic: 'general',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        console.log("Starting message submission...", formData);
        
        try {
            // Create a promise that rejects after 10 seconds
            const timeoutPromise = new Promise((_, reject) => 
                setTimeout(() => reject(new Error('TIMEOUT')), 10000)
            );

            // Race the Firestore operation against the timeout
            await Promise.race([
                addDoc(collection(db, 'contact_messages'), {
                    ...formData,
                    createdAt: new Date().toISOString()
                }),
                timeoutPromise
            ]);

            console.log("Message sent successfully!");
            setIsSuccess(true);
            setFormData({ firstName: '', lastName: '', email: '', topic: 'general', message: '' });
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (error: any) {
            console.error('Error sending message:', error);
            if (error.message === 'TIMEOUT') {
                alert('Request timed out. Please check your internet connection or try again later. Note: Ensure Firestore is enabled in your Firebase Console.');
            } else if (error.code === 'permission-denied') {
                alert('Permission denied. Please ensure your Firestore security rules allow writes to the "contact_messages" collection.');
            } else {
                alert('Failed to send message: ' + (error.message || 'Unknown error'));
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-[120px] bg-gradient-to-t from-[#111] to-[var(--color-brand-bg)]">
            <div className="max-w-[1400px] w-full mx-auto px-[5%]">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-[80px]"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch.</h2>
                    <p className="text-xl text-[var(--color-brand-text-secondary)]">Have questions about AURA? Our support team is here to help.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 max-w-[1200px] mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5, borderColor: 'rgba(0, 255, 127, 0.3)' }}
                        className="bg-[var(--color-brand-card)] card-glow-border p-10 rounded-[24px] border border-[var(--color-brand-border)] transition-all duration-500"
                    >
                        <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-heading)]">Contact Information</h3>
                        <p className="text-[var(--color-brand-text-secondary)] mb-10">Reach out to us through any of these channels or fill out the form.</p>

                        <div className="space-y-8">
                            <div className="group/item">
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2 group-hover/item:translate-x-1 transition-transform">
                                    <Mail size={20} className="group-hover/item:scale-110 transition-transform" /> Email
                                </h4>
                                <p className="text-[var(--color-brand-text-secondary)] group-hover/item:text-white transition-colors">support@auratechnology.com</p>
                                <p className="text-[var(--color-brand-text-secondary)] group-hover/item:text-white transition-colors">sales@auratechnology.com</p>
                            </div>

                            <div className="group/item">
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2 group-hover/item:translate-x-1 transition-transform">
                                    <Phone size={20} className="group-hover/item:scale-110 transition-transform" /> Phone
                                </h4>
                                <p className="text-[var(--color-brand-text-secondary)] group-hover/item:text-white transition-colors">1-800-AURA-FIT</p>
                                <p className="text-sm text-[var(--color-brand-text-secondary)]">Mon-Fri, 9am-6pm EST</p>
                            </div>

                            <div className="group/item">
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2 group-hover/item:translate-x-1 transition-transform">
                                    <MapPin size={20} className="group-hover/item:scale-110 transition-transform" /> Headquarters
                                </h4>
                                <p className="text-[var(--color-brand-text-secondary)] group-hover/item:text-white transition-colors">100 Innovation Blvd,</p>
                                <p className="text-[var(--color-brand-text-secondary)] group-hover/item:text-white transition-colors">San Francisco, CA 94105</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ borderColor: 'rgba(0, 255, 127, 0.2)' }}
                        className="bg-[#111] card-glow-border p-10 rounded-[24px] border border-[var(--color-brand-border)] transition-colors duration-500"
                    >
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2 group-focus-within/input:text-[var(--color-accent)] transition-colors">First Name</label>
                                    <div className="relative group/input">
                                        <input required type="text" id="firstName" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/30 transition-all duration-300" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2 group-focus-within/input:text-[var(--color-accent)] transition-colors">Last Name</label>
                                    <div className="relative group/input">
                                        <input required type="text" id="lastName" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/30 transition-all duration-300" />
                                    </div>
                                </div>
                            </div>

                            <div className="group/input">
                                <label htmlFor="email" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2 group-focus-within/input:text-[var(--color-accent)] transition-colors">Email Address</label>
                                <input required type="email" id="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/30 transition-all duration-300" />
                            </div>

                            <div>
                                <label htmlFor="topic" className="flex items-center gap-2 text-sm text-[var(--color-brand-text-secondary)] mb-2 cursor-pointer hover:text-[var(--color-accent)] transition-colors">
                                    How can we help?
                                    <ChevronDown size={14} className="text-[var(--color-accent)]/40 hover:text-[var(--color-accent)]" />
                                </label>
                                <div className="relative group/select">
                                    <select 
                                        id="topic" 
                                        value={formData.topic} 
                                        onChange={(e) => setFormData({...formData, topic: e.target.value})} 
                                        className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/30 transition-all duration-300 appearance-none cursor-pointer pr-14"
                                    >
                                        <option value="general" className="bg-[#1a1a1a] text-white">General Inquiry</option>
                                        <option value="support" className="bg-[#1a1a1a] text-white">Technical Support</option>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 group-hover/select:bg-[var(--color-accent)]/10 group-hover/select:border-[var(--color-accent)]/20 transition-all text-[var(--color-accent)] group-focus-within/select:border-[var(--color-accent)]">
                                        <ChevronDown size={18} />
                                    </div>
                                </div>
                            </div>

                            <div className="group/input">
                                <label htmlFor="message" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2 group-focus-within/input:text-[var(--color-accent)] transition-colors">Message</label>
                                <textarea required id="message" rows={5} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]/30 hover:border-[var(--color-accent)]/30 transition-all duration-300 resize-y" />
                            </div>

                            <button 
                                type="submit"
                                disabled={isSubmitting || isSuccess}
                                className={`relative overflow-hidden group/btn w-full py-4 rounded-xl font-bold uppercase tracking-wide transition-all mt-4 flex items-center justify-center gap-2 ${
                                    isSuccess 
                                        ? 'bg-transparent border border-[var(--color-accent)] text-[var(--color-accent)]' 
                                        : 'bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-hover)] hover:shadow-[0_0_30px_rgba(0,255,127,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                                } disabled:opacity-50`}
                            >
                                {!isSubmitting && !isSuccess && (
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                                )}
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                        Sending...
                                    </>
                                ) : isSuccess ? (
                                    <>
                                        <CheckCircle2 size={20} />
                                        Message Sent
                                    </>
                                ) : (
                                    'Send Message'
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
