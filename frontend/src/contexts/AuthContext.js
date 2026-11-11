import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { checkDemoCredentials, registerDemoUser } from '../demoAuth';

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

    const startSession = () => {
        setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('authTime', Date.now().toString());
    };

    const login = async (username, password) => {
        if (!(await checkDemoCredentials(username, password))) return false;
        startSession();
        return true;
    };

    const register = async (username, password) => {
        await registerDemoUser(username, password);
        startSession();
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
        <AuthContext.Provider value={{ isAuthenticated, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
