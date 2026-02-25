"use client"
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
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
                        className="bg-[var(--color-brand-card)] card-glow-border p-10 rounded-[24px] border border-[var(--color-brand-border)]"
                    >
                        <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-heading)]">Contact Information</h3>
                        <p className="text-[var(--color-brand-text-secondary)] mb-10">Reach out to us through any of these channels or fill out the form.</p>

                        <div className="space-y-8">
                            <div>
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2">
                                    <Mail size={20} /> Email
                                </h4>
                                <p>support@auratechnology.com</p>
                                <p>sales@auratechnology.com</p>
                            </div>

                            <div>
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2">
                                    <Phone size={20} /> Phone
                                </h4>
                                <p>1-800-AURA-FIT</p>
                                <p className="text-sm text-[var(--color-brand-text-secondary)]">Mon-Fri, 9am-6pm EST</p>
                            </div>

                            <div>
                                <h4 className="flex items-center gap-3 text-[var(--color-accent)] font-bold mb-2">
                                    <MapPin size={20} /> Headquarters
                                </h4>
                                <p>100 Innovation Blvd,</p>
                                <p>San Francisco, CA 94105</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#111] card-glow-border p-10 rounded-[24px] border border-[var(--color-brand-border)]"
                    >
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2">First Name</label>
                                    <input type="text" id="firstName" className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2">Last Name</label>
                                    <input type="text" id="lastName" className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2">Email Address</label>
                                <input type="email" id="email" className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                            </div>

                            <div>
                                <label htmlFor="topic" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2">How can we help?</label>
                                <select id="topic" className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors appearance-none">
                                    <option value="general">General Inquiry</option>
                                    <option value="support">Technical Support</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm text-[var(--color-brand-text-secondary)] mb-2">Message</label>
                                <textarea id="message" rows={5} className="w-full bg-[var(--color-brand-bg)] border border-[var(--color-brand-border)] rounded-xl py-4 px-5 text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-y" />
                            </div>

                            <button className="w-full py-4 rounded-xl font-bold uppercase tracking-wide bg-[var(--color-accent)] text-black hover:bg-[var(--color-accent-hover)] transition-all hover:shadow-[0_10px_20px_rgba(0,255,127,0.2)] mt-4">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
