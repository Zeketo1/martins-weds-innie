import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = () => {
        const storedUser = localStorage.getItem("userinfo");
        if (storedUser) {
            try {
                setUserInfo(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse userinfo", e);
                localStorage.removeItem("userinfo");
                setUserInfo(null);
            }
        } else {
            setUserInfo(null);
        }
    };

    useEffect(() => {
        refreshUser();
        setLoading(false);

        // Listen for storage changes across tabs
        const handleStorageChange = (e) => {
            if (e.key === "userinfo") {
                refreshUser();
            }
        };

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const login = (userData) => {
        localStorage.setItem("userinfo", JSON.stringify(userData));
        setUserInfo(userData);
    };

    const logout = () => {
        localStorage.removeItem("userinfo");
        localStorage.removeItem("token");
        setUserInfo(null);
    };

    return (
        <AuthContext.Provider value={{ userInfo, setUserInfo, login, logout, refreshUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
