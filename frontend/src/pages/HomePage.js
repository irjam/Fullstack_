import React from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import '../styles/HomePage.css';

const HomePage = () => {
    return (
        <div className="home-page">
            <Header />
            <div className="search-section">
                <SearchBar />
            </div>
        </div>
    );
};

export default HomePage;
