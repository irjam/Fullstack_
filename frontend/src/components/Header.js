import React from 'react';
import { Link } from 'react-router-dom';
import ProfileButton from './ProfileButton';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Header.css';

const Header = () => {
    const { isAuthenticated } = useAuth();

    return (
        <header className="header">
            <h1 className="header-title">Evito</h1>
            {isAuthenticated ? (
                <ProfileButton />
            ) : (
                <div className="auth-buttons">
                    <Link to="/login" className="auth-button">Log in</Link>
                    <Link to="/signup" className="auth-button sign-up-button">Sign Up</Link>
                </div>
            )}
        </header>
    );
};

export default Header;
