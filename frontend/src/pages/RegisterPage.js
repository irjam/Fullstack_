import React, { useState } from 'react';
import '../styles/ProfilePage.css';

const ProfilePage = () => {
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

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
        // Логика для смены пароля
        console.log('Смена пароля:', passwordData);
    };

    const handleDeleteAccount = () => {
        // Логика для удаления аккаунта
        console.log('Удалить аккаунт');
    };

    const handleCreatePublication = () => {
        // Логика для создания публикации
        console.log('Создать публикацию');
    };

    const handleMyPublications = () => {
        // Логика для перехода к моим публикациям
        console.log('Мои публикации');
    };

    const handlePurchasedItems = () => {
        // Логика для перехода к купленным товарам
        console.log('Купленные товары');
    };

    return (
        <div className="profile-page">
            <h2>Мой профиль</h2>
            <div className="actions">
                <button className="action-button" onClick={handleMyPublications}>
                    Мои публикации
                </button>
                <button className="action-button" onClick={handlePurchasedItems}>
                    Купленные товары
                </button>
                <button className="action-button" onClick={handleDeleteAccount}>
                    Удалить аккаунт
                </button>
                <button className="action-button" onClick={handleCreatePublication}>
                    Создать публикацию
                </button>
            </div>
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
