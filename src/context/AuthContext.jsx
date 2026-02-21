import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile,
    signInAnonymously
} from 'firebase/auth';
import { auth } from '../firebase';
import { syncUser } from '../api/userApi';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        return signOut(auth);
    };

    const googleSignIn = () => {
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    const guestLogin = () => {
        return signInAnonymously(auth);
    };

    const updateUserProfile = (name) => {
        return updateProfile(auth.currentUser, {
            displayName: name
        });
    };

    useEffect(() => {
        console.log("AuthContext: Setting up auth listener");
        let mounted = true;

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            console.log("AuthContext: User state changed", user);
            if (mounted) {
                setCurrentUser(user);
                setLoading(false);

                if (user) {
                    // Sync with MongoDB backend
                    console.log("AuthContext: Syncing user with MongoDB...");
                    await syncUser(user);
                }
            }
        });

        // Fallback: If Firebase takes too long (e.g., offline/blocked), stop loading
        const timer = setTimeout(() => {
            if (mounted && loading) {
                console.warn("AuthContext: Firebase connection timed out. Falling back to offline mode.");
                setLoading(false);
            }
        }, 5000);

        return () => {
            mounted = false;
            unsubscribe();
            clearTimeout(timer);
        };
    }, []);

    const value = {
        currentUser,
        signup,
        login,
        logout,
        googleSignIn,
        guestLogin,
        updateUserProfile
    };

    if (loading) {
        return <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-body)',
            color: 'var(--text-main)',
            fontSize: '1.5rem'
        }}>
            Loading app...
        </div>;
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
