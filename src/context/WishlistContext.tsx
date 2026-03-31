"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface WishlistContextType {
    wishlist: string[];
    toggleWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
    const [wishlist, setWishlist] = useState<string[]>([]);
    const { user } = useAuth();

    // 1. Initial Load: Load from local storage immediately on client-side mount
    useEffect(() => {
        const stored = localStorage.getItem('aura_wishlist');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed)) {
                    setWishlist(parsed);
                }
            } catch (err) {
                console.error("Error parsing local wishlist:", err);
            }
        }
    }, []);

    // 2. Cloud Sync (Download): Sync with Firebase if user is logged in
    useEffect(() => {
        if (!user) return;

        const downloadFromCloud = async () => {
            try {
                const userDocRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(userDocRef);
                if (docSnap.exists()) {
                    const cloudData = docSnap.data();
                    if (Array.isArray(cloudData.wishlist)) {
                        setWishlist(cloudData.wishlist);
                        localStorage.setItem('aura_wishlist', JSON.stringify(cloudData.wishlist));
                    }
                }
            } catch (err) {
                console.error("Error syncing cloud wishlist:", err);
            }
        };

        downloadFromCloud();
    }, [user]);

    // 3. Local & Cloud Persistence (Upload): Save to local storage and Firestore on any change
    useEffect(() => {
        if (wishlist.length === 0 && !localStorage.getItem('aura_wishlist')) return;

        localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));

        if (user) {
            const uploadToCloud = async () => {
                try {
                    const userDocRef = doc(db, "users", user.uid);
                    await setDoc(userDocRef, { wishlist }, { merge: true });
                } catch (err) {
                    console.error("Error updating cloud wishlist:", err);
                }
            };
            uploadToCloud();
        }
    }, [wishlist, user]);

    const toggleWishlist = (productId: string) => {
        setWishlist((prev) => {
            const isAlreadyIn = prev.includes(productId);
            return isAlreadyIn
                ? prev.filter((id) => id !== productId)
                : [...prev, productId];
        });
    };

    const isInWishlist = (productId: string) => wishlist.includes(productId);

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
}
