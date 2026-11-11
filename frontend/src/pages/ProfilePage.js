import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProfilePage.css';

const ProfilePage = () => {
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPasswordData({
            ...passwordData,
            [name]: value
        });
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("Пароли не совпадают!");
            return;
        }
        alert('Смена пароля будет доступна после подключения backend');
    };

    const handleDeleteAccount = () => {
        console.log('Удалить аккаунт');
    };

    const handleCreatePublication = () => {
        console.log('Создать публикацию');
    };

    const handleMyPublications = () => {
        console.log('Мои публикации');
    };

    const handlePurchasedItems = () => {
        console.log('Купленные товары');
    };

    const handleEditProfile = () => {
        console.log('Изменить профиль');
    };

    const goToHomePage = () => {
        navigate('/');
    };

    return (
        <div className="profile-page">
            <h2>Мой профиль</h2>
            <nav className="profile-nav">
                <button className="nav-button" onClick={goToHomePage}>
                    Вернуться на главную
                </button>
                <button className="nav-button" onClick={handleMyPublications}>
                    Мои публикации
                </button>
                <button className="nav-button" onClick={handlePurchasedItems}>
                    Купленные товары
                </button>
                <button className="nav-button" onClick={handleEditProfile}>
                    Изменить профиль
                </button>
                <button className="nav-button" onClick={handleCreatePublication}>
                    Создать публикацию
                </button>
                <button className="nav-button" onClick={handleDeleteAccount}>
                    Удалить аккаунт
                </button>
            </nav>
            <form onSubmit={handlePasswordSubmit} className="password-form">
                <h3>Сменить пароль</h3>
                <div className="form-group">
                    <label>Old password</label>
                    <input
                        type="password"
                        name="oldPassword"
                        value={passwordData.oldPassword}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>New password</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Confirm password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit" className="change-password-button">
                    Сменить пароль
                </button>
            </form>
        </div>
    );
};

export default ProfilePage;
