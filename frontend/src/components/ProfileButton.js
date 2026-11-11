import React from 'react';
import '../styles/ProfileButton.css';
import { Link } from 'react-router-dom';
import profileIcon from '../assets/profile.png';
const ProfileButton = () => {
    return (
        <Link to="/profile" className="profile-button">
            <img src={profileIcon} alt="Profile" className="profile-icon" /> {}
        </Link>
    );
};

export default ProfileButton;
