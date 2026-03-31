"use client"
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, User, Settings, ShieldCheck, LogOut, Check, X, Zap, Moon, Activity, Bell, Mail, Smartphone, Trash2, Flame, Heart, TrendingUp, ChevronDown, ChevronUp, ShoppingBag, Clock, PackageCheck } from 'lucide-react';
import LogoutConfirmModal from '@/components/LogoutConfirmModal';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';
import { products } from '@/data/products';

export default function ProfilePage() {
    const { user, userData, loading, logout } = useAuth();
    const router = useRouter();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'stats' | 'account' | 'settings' | 'orders' | null>(null);
    const [orders, setOrders] = useState<any[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ fullName: '', email: '' });
    const [isSaving, setIsSaving] = useState(false);
    const [showFullReport, setShowFullReport] = useState(false);
    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);

    // Initialize edit data when edit mode starts or userData changes
    useEffect(() => {
        if (userData || user) {
            setEditData({
                fullName: userData?.fullName || user?.displayName || '',
                email: userData?.email || user?.email || '',
            });
        }
    }, [userData, user, isEditing]);

    const handleSaveProfile = async () => {
        if (!user) return;
        setIsSaving(true);
        try {
            const userRef = doc(db, 'users', user.uid);
            await setDoc(userRef, {
                fullName: editData.fullName,
                email: editData.email
            }, { merge: true });
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile: ", error);
            alert("Failed to update profile.");
        } finally {
            setIsSaving(false);
        }
    };

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
    }, [user, loading, router]);

    // Fetch Orders when 'orders' tab is selected
    useEffect(() => {
        if (user && activeTab === 'orders') {
            const fetchOrders = async () => {
                setLoadingOrders(true);
                try {
                    const q = query(collection(db, "orders"), where("userId", "==", user.uid));
                    const querySnapshot = await getDocs(q);
                    const ordersList = querySnapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    }));
                    // Sort by createdAt desc
                    ordersList.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                    setOrders(ordersList);
                } catch (error) {
                    console.error("Error fetching orders:", error);
                } finally {
                    setLoadingOrders(false);
                }
            };
            fetchOrders();
        }
    }, [user, activeTab]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--color-brand-bg)] flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!user) return null;

    return (
        <main className="min-h-screen pt-[150px] pb-20 px-[5%]">
            <div className="max-w-[1200px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
                >
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 font-[family-name:var(--font-heading)]">
                            Your <span className="text-[var(--color-accent)]">Peak</span> Profile
                        </h1>
                        <p className="text-white/50">Manage your AURA experience, {userData?.fullName || user.displayName || user.phoneNumber}</p>
                    </div>
                    <button
                        onClick={() => setIsLogoutModalOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all font-bold uppercase text-xs tracking-widest"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Stats Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        onClick={() => setActiveTab(activeTab === 'stats' ? null : 'stats')}
                        className={`card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border transition-all cursor-pointer hover:-translate-y-1 ${
                            activeTab === 'stats' ? 'border-[var(--color-accent)] shadow-[0_10px_30px_rgba(0,255,127,0.15)]' : 'border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30'
                        }`}
                    >
                        <div className="relative z-10">
                            <LayoutDashboard className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">My Stats</h3>
                            <p className="text-white/40 text-sm">View your 24/7 fitness insights and performance data.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        onClick={() => setActiveTab(activeTab === 'account' ? null : 'account')}
                        className={`card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border transition-all cursor-pointer hover:-translate-y-1 ${
                            activeTab === 'account' ? 'border-[var(--color-accent)] shadow-[0_10px_30px_rgba(0,255,127,0.15)]' : 'border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30'
                        }`}
                    >
                        <div className="relative z-10">
                            <User className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">Account Details</h3>
                            <p className="text-white/40 text-sm">Manage your personal information and subscription plan.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        onClick={() => setActiveTab(activeTab === 'settings' ? null : 'settings')}
                        className={`card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border transition-all cursor-pointer hover:-translate-y-1 ${
                            activeTab === 'settings' ? 'border-[var(--color-accent)] shadow-[0_10px_30px_rgba(0,255,127,0.15)]' : 'border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30'
                        }`}
                    >
                        <div className="relative z-10">
                            <Settings className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">Settings</h3>
                            <p className="text-white/40 text-sm">Configure app notifications and device connectivity.</p>
                        </div>
                    </motion.div>

                    {/* NEW: Orders Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        onClick={() => setActiveTab(activeTab === 'orders' ? null : 'orders')}
                        className={`card-glow-border group bg-[var(--color-brand-card)] p-8 rounded-[30px] border transition-all cursor-pointer hover:-translate-y-1 ${
                            activeTab === 'orders' ? 'border-[var(--color-accent)] shadow-[0_10px_30px_rgba(0,255,127,0.15)]' : 'border-[var(--color-brand-border)] hover:border-[var(--color-accent)]/30'
                        }`}
                    >
                        <div className="relative z-10">
                            <ShoppingBag className="text-[var(--color-accent)] mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">My Orders</h3>
                            <p className="text-white/40 text-sm">Track your gear purchases and order history.</p>
                        </div>
                    </motion.div>
                </div>

                {/* Tab Content Section */}
                {activeTab === 'account' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-12 p-8 rounded-[40px] bg-[var(--color-brand-card)] border border-[var(--color-brand-border)]"
                    >
                        <div className="flex flex-col md:flex-row gap-8 mb-8">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-2 font-[family-name:var(--font-heading)] flex items-center gap-3">
                                    <User className="text-[var(--color-accent)]" size={32} /> Account Information
                                </h2>
                                <p className="text-[var(--color-brand-text-secondary)]">Manage your personal details, email address, and active subscriptions securely.</p>
                            </div>
                            <div className="flex items-center gap-3">
                                {isEditing ? (
                                    <>
                                        <button 
                                            onClick={() => setIsEditing(false)}
                                            disabled={isSaving}
                                            className="p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all disabled:opacity-50"
                                        >
                                            <X size={20} />
                                        </button>
                                        <button 
                                            onClick={handleSaveProfile}
                                            disabled={isSaving}
                                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent)] text-black font-bold uppercase tracking-widest text-sm hover:bg-[var(--color-accent-hover)] transition-all disabled:opacity-50"
                                        >
                                            {isSaving ? 'Saving...' : <><Check size={18} /> Save Details</>}
                                        </button>
                                    </>
                                ) : (
                                    <button 
                                        onClick={() => setIsEditing(true)}
                                        className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all"
                                    >
                                        Edit Details
                                    </button>
                                )}
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="p-6 rounded-[24px] bg-black/40 border border-white/5">
                                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-2 uppercase tracking-wider font-bold">Display Name</p>
                                {isEditing ? (
                                    <input 
                                        type="text" 
                                        value={editData.fullName} 
                                        onChange={(e) => setEditData({...editData, fullName: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-xl font-bold text-white focus:outline-none focus:border-[var(--color-accent)]"
                                    />
                                ) : (
                                    <p className="text-xl font-bold">{userData?.fullName || user.displayName || 'Not Provided'}</p>
                                )}
                            </div>
                            <div className="p-6 rounded-[24px] bg-black/40 border border-white/5 opacity-70">
                                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-2 uppercase tracking-wider font-bold">Phone Number</p>
                                <p className="text-xl font-bold">{userData?.phoneNumber || user.phoneNumber || 'Not Provided'}</p>
                                {isEditing && <p className="text-xs text-[var(--color-accent)] mt-2">Phone number cannot be changed here.</p>}
                            </div>
                            <div className="p-6 rounded-[24px] bg-black/40 border border-white/5">
                                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-2 uppercase tracking-wider font-bold">Email Address</p>
                                {isEditing ? (
                                    <input 
                                        type="email" 
                                        value={editData.email} 
                                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                                        className="w-full bg-white/5 border border-white/10 p-2 rounded-xl text-xl font-bold text-white focus:outline-none focus:border-[var(--color-accent)]"
                                    />
                                ) : (
                                    <p className="text-xl font-bold">{userData?.email || user.email || 'Not Provided'}</p>
                                )}
                            </div>
                            <div className="p-6 rounded-[24px] bg-[rgba(0,255,127,0.05)] border border-[var(--color-accent)]/30">
                                <p className="text-sm text-[var(--color-brand-text-secondary)] mb-2 uppercase tracking-wider font-bold">Active Subscription</p>
                                <div className="flex items-center justify-between">
                                    <p className="text-xl font-bold text-[var(--color-accent)] uppercase">
                                        {userData?.plan === 'peak' ? 'AURA Peak' : userData?.plan === 'core' ? 'AURA Core' : 'No Active Plan'}
                                    </p>
                                    {userData?.subscriptionStatus === 'active' ? (
                                        <span className="text-xs bg-[var(--color-accent)] text-black px-3 py-1 rounded-full font-bold uppercase">Active</span>
                                    ) : (
                                        <Link href="/memberships" className="text-xs bg-white/10 text-white px-3 py-1 rounded-full font-bold uppercase hover:bg-white/20 transition-colors">Get Plan</Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ) : activeTab === 'stats' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-12"
                    >
                        <div className="flex flex-col md:flex-row gap-8 mb-8">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-2 font-[family-name:var(--font-heading)] flex items-center gap-3">
                                    <Activity className="text-[var(--color-accent)]" size={32} /> Performance Data
                                </h2>
                                <p className="text-[var(--color-brand-text-secondary)]">Your real-time metrics synced from your AURA device.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="p-8 rounded-[30px] bg-black/40 border border-white/5 relative overflow-hidden group hover:border-[var(--color-accent)]/30 transition-colors">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent)]/5 blur-[30px] rounded-full group-hover:bg-[var(--color-accent)]/10 transition-colors" />
                                <Zap className="text-[var(--color-accent)] mb-6 w-8 h-8" />
                                <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-text-secondary)] mb-2">Recovery</p>
                                <div className="flex items-end gap-2">
                                    <h3 className="text-6xl font-black text-white tracking-tighter">92</h3>
                                    <span className="text-xl text-[var(--color-accent)] font-bold mb-1">%</span>
                                </div>
                                <p className="text-xs text-[var(--color-accent)] mt-4 font-bold uppercase tracking-wider">Optimal State</p>
                            </div>

                            <div className="p-8 rounded-[30px] bg-black/40 border border-white/5 relative overflow-hidden group hover:border-[#4da6ff]/30 transition-colors">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#4da6ff]/5 blur-[30px] rounded-full group-hover:bg-[#4da6ff]/10 transition-colors" />
                                <Moon className="text-[#4da6ff] mb-6 w-8 h-8" />
                                <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-text-secondary)] mb-2">Sleep Score</p>
                                <div className="flex items-end gap-2">
                                    <h3 className="text-6xl font-black text-white tracking-tighter">8.5</h3>
                                    <span className="text-xl text-[#4da6ff] font-bold mb-1">hrs</span>
                                </div>
                                <p className="text-xs text-[#4da6ff] mt-4 font-bold uppercase tracking-wider">100% of goal</p>
                            </div>

                            <div className="p-8 rounded-[30px] bg-black/40 border border-white/5 relative overflow-hidden group hover:border-[#ff4d4d]/30 transition-colors">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff4d4d]/5 blur-[30px] rounded-full group-hover:bg-[#ff4d4d]/10 transition-colors" />
                                <Activity className="text-[#ff4d4d] mb-6 w-8 h-8" />
                                <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-text-secondary)] mb-2">Daily Strain</p>
                                <div className="flex items-end gap-2">
                                    <h3 className="text-6xl font-black text-white tracking-tighter">14.2</h3>
                                </div>
                                <p className="text-xs text-[#ff4d4d] mt-4 font-bold uppercase tracking-wider">High Activity</p>
                            </div>
                        </div>

                        <div className="mt-6 p-8 rounded-[30px] bg-black/40 border border-white/5">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                <div>
                                    <h4 className="text-xl font-bold mb-1">Weekly Insights</h4>
                                    <p className="text-sm text-white/50">Your strain is 20% higher than last week. Ensure adequate rest.</p>
                                </div>
                                <button 
                                    onClick={() => setShowFullReport(!showFullReport)}
                                    className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all whitespace-nowrap flex items-center gap-2"
                                >
                                    {showFullReport ? <><ChevronUp size={16} /> Hide Report</> : <><ChevronDown size={16} /> View Full Report</>}
                                </button>
                            </div>

                            {/* Expanded Report Data */}
                            <AnimatePresence>
                                {showFullReport && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="pt-8 mt-8 border-t border-white/10 overflow-hidden"
                                    >
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                            {/* Report Cards */}
                                            <div className="p-5 bg-white/5 rounded-[20px] hover:bg-white/10 transition-colors">
                                                <Flame className="text-orange-500 mb-3 w-5 h-5" />
                                                <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">Calories Burned</p>
                                                <p className="text-2xl font-bold">2,450 <span className="text-sm text-white/30 font-normal">kcal</span></p>
                                            </div>
                                            <div className="p-5 bg-white/5 rounded-[20px] hover:bg-white/10 transition-colors">
                                                <TrendingUp className="text-blue-400 mb-3 w-5 h-5" />
                                                <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">Step Count</p>
                                                <p className="text-2xl font-bold">12,840 <span className="text-sm text-white/30 font-normal">steps</span></p>
                                            </div>
                                            <div className="p-5 bg-white/5 rounded-[20px] hover:bg-white/10 transition-colors">
                                                <Heart className="text-pink-500 mb-3 w-5 h-5" />
                                                <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">Resting HR</p>
                                                <p className="text-2xl font-bold">48 <span className="text-sm text-white/30 font-normal">bpm</span></p>
                                            </div>
                                            <div className="p-5 bg-white/5 rounded-[20px] hover:bg-white/10 transition-colors">
                                                <Activity className="text-[var(--color-accent)] mb-3 w-5 h-5" />
                                                <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-1">HRV (Avg)</p>
                                                <p className="text-2xl font-bold">85 <span className="text-sm text-white/30 font-normal">ms</span></p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ) : activeTab === 'settings' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-12 p-8 rounded-[40px] bg-[var(--color-brand-card)] border border-[var(--color-brand-border)]"
                    >
                        <div className="flex flex-col md:flex-row gap-8 mb-8 pb-8 border-b border-white/5">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-2 font-[family-name:var(--font-heading)] flex items-center gap-3">
                                    <Settings className="text-[var(--color-accent)]" size={32} /> App Settings
                                </h2>
                                <p className="text-[var(--color-brand-text-secondary)]">Manage your notification preferences and active devices.</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-12">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-text-secondary)] mb-4 ml-2">Notifications</h3>
                            
                            <div className="p-6 rounded-[24px] bg-black/40 border border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                                        <Bell className="text-white w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Push Notifications</h4>
                                        <p className="text-sm text-white/40">Daily summaries and goal alerts.</p>
                                    </div>
                                </div>
                                <div 
                                    onClick={() => setPushEnabled(!pushEnabled)}
                                    className={`w-14 h-8 rounded-full relative cursor-pointer transition-colors ${pushEnabled ? 'bg-[var(--color-accent)]' : 'bg-white/20'}`}
                                >
                                    <div className={`absolute top-1 w-6 h-6 rounded-full shadow-sm transition-all ${pushEnabled ? 'right-1 bg-black' : 'left-1 bg-white'}`} />
                                </div>
                            </div>

                            <div className="p-6 rounded-[24px] bg-black/40 border border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                                        <Mail className="text-white w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Email Updates</h4>
                                        <p className="text-sm text-white/40">Weekly performance reports and product news.</p>
                                    </div>
                                </div>
                                <div 
                                    onClick={() => setEmailEnabled(!emailEnabled)}
                                    className={`w-14 h-8 rounded-full relative cursor-pointer transition-colors ${emailEnabled ? 'bg-[var(--color-accent)]' : 'bg-white/20'}`}
                                >
                                    <div className={`absolute top-1 w-6 h-6 rounded-full shadow-sm transition-all ${emailEnabled ? 'right-1 bg-black' : 'left-1 bg-white'}`} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-12">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-text-secondary)] mb-4 ml-2">Connected Devices</h3>
                            
                            <div className="p-6 rounded-[24px] bg-[rgba(0,255,127,0.05)] border border-[var(--color-accent)]/30 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center">
                                        <Smartphone className="text-[var(--color-accent)] w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">AURA Wearable</h4>
                                        <p className="text-sm text-[var(--color-accent)] flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse" /> Synced 2 mins ago
                                        </p>
                                    </div>
                                </div>
                                <button className="px-5 py-2 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
                                    Manage
                                </button>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-white/5">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-[#ff4d4d] mb-4 ml-2">Danger Zone</h3>
                            <div className="p-6 rounded-[24px] border border-[#ff4d4d]/20 bg-[#ff4d4d]/5 flex flex-col md:flex-row items-center justify-between gap-4">
                                <div>
                                    <h4 className="font-bold text-lg text-[#ff4d4d]">Delete Account</h4>
                                    <p className="text-sm text-white/50 max-w-md">Permanently delete your account and all associated data. This action cannot be undone.</p>
                                </div>
                                <button 
                                    onClick={() => alert("To delete your account, please contact our support team at support@aura-fitness.com.")}
                                    className="px-6 py-3 rounded-full bg-[#ff4d4d]/10 text-[#ff4d4d] font-bold uppercase tracking-widest text-xs hover:bg-[#ff4d4d]/20 border border-[#ff4d4d]/30 transition-all flex items-center gap-2 whitespace-nowrap"
                                >
                                    <Trash2 size={16} /> Request Deletion
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ) : activeTab === 'orders' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-12 p-8 rounded-[40px] bg-[var(--color-brand-card)] border border-[var(--color-brand-border)]"
                    >
                        <div className="flex flex-col md:flex-row gap-8 mb-8">
                            <div className="flex-1">
                                <h2 className="text-3xl font-bold mb-2 font-[family-name:var(--font-heading)] flex items-center gap-3">
                                    <ShoppingBag className="text-[var(--color-accent)]" size={32} /> Gear Purchase History
                                </h2>
                                <p className="text-[var(--color-brand-text-secondary)]">Track and manage your AURA precision hardware orders.</p>
                            </div>
                        </div>

                        {loadingOrders ? (
                            <div className="py-20 text-center">
                                <div className="w-10 h-10 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Synchronizing orders...</p>
                            </div>
                        ) : orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.map((order) => {
                                    const product = products.find(p => p.id === order.productId);
                                    return (
                                        <div key={order.id} className="p-6 rounded-[24px] bg-black/40 border border-white/5 flex flex-col md:flex-row items-center gap-6 group hover:border-[var(--color-accent)]/30 transition-all duration-300">
                                            <div className="w-20 h-20 bg-white/5 rounded-xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                                                <img src={product?.image || '/placeholder-gear.jpg'} alt={order.productName} className="w-full h-full object-contain" />
                                            </div>
                                            <div className="flex-1 text-center md:text-left">
                                                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-1">
                                                    <h4 className="text-lg font-bold">{order.productName}</h4>
                                                    <span className="text-[10px] bg-[var(--color-accent)]/10 text-[var(--color-accent)] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-[var(--color-accent)]/20">
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-white/30 font-mono tracking-wider mb-2">ID: {order.orderId || order.id}</p>
                                                <div className="flex items-center justify-center md:justify-start gap-4 text-xs text-white/40 font-bold uppercase tracking-widest">
                                                    <span className="flex items-center gap-1"><Clock size={12} /> {new Date(order.createdAt).toLocaleDateString()}</span>
                                                    <span className="flex items-center gap-1 text-[var(--color-accent)]">₹{(order.amount || 0).toLocaleString()}</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2 w-full md:w-auto">
                                                <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all whitespace-nowrap">
                                                    <PackageCheck size={14} /> Track Parcel
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="py-24 text-center bg-black/20 rounded-[30px] border border-dashed border-white/5">
                                <ShoppingBag size={48} className="mx-auto mb-6 text-white/10" />
                                <h3 className="text-xl font-bold mb-2 italic font-[family-name:var(--font-heading)]">No orders found.</h3>
                                <p className="text-white/40 mb-10 max-w-xs mx-auto">Start your AURA journey by browsing our exclusive precision gear.</p>
                                <Link 
                                    href="/gear" 
                                    className="inline-flex items-center gap-2 bg-white text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[var(--color-accent)] transition-all"
                                >
                                    Browse Shop
                                </Link>
                            </div>
                        )}
                    </motion.div>
                ) : (
                    // Default Status Banner
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-12 p-8 rounded-[40px] bg-gradient-to-r from-[var(--color-accent)]/20 to-transparent border border-[var(--color-accent)]/30 flex items-center gap-6"
                    >
                        <div className="w-16 h-16 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,255,127,0.3)]">
                            <ShieldCheck size={32} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-1 italic font-[family-name:var(--font-heading)]">Verified Peak Member</h2>
                            <p className="text-white/60">Your AURA device is synced and processing data.</p>
                        </div>
                    </motion.div>
                )}
            </div>
            <LogoutConfirmModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={() => {
                    logout();
                    setIsLogoutModalOpen(false);
                }}
            />
        </main>
    );
}
