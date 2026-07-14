// ==========================================
// Day 30: React Authentication State & LocalStorage Management
// Student: Aryan Khadke
// ==========================================

import React, { useState, useEffect } from 'react';

// Custom Hook or logic to manage user login session
export function useAuthSession() {
    const [userEmail, setUserEmail] = useState(null);

    useEffect(() => {
        const savedSession = localStorage.getItem("ud_user_session");
        if (savedSession) {
            setUserEmail(savedSession);
        }
    }, []);

    const login = (email) => {
        localStorage.setItem("ud_user_session", email);
        setUserEmail(email);
    };

    const logout = () => {
        localStorage.removeItem("ud_user_session");
        setUserEmail(null);
    };

    return { userEmail, isLoggedIn: !!userEmail, login, logout };
}
