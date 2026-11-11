import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const sessionDuration = 60 * 1000;

    const isSessionValid = useCallback(() => {
        const storedTime = localStorage.getItem('authTime');
        if (!storedTime) return false;

        const currentTime = Date.now();
        return currentTime - storedTime < sessionDuration;
    }, [sessionDuration]);

    const [isAuthenticated, setIsAuthenticated] = useState(() => isSessionValid());

    const login = () => {
        setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('authTime', Date.now().toString());
    };

    const logout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('authTime');
    };

    useEffect(() => {
        if (!isSessionValid()) {
            logout();
        }
    }, [isAuthenticated, isSessionValid]);

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
