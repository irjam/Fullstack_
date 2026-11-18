import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SearchBar.css';
import searchIcon from '../assets/search.png';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const handleSearch = () => {
        if (query.trim()) {
            navigate(`/products?query=${query}`);
        }
    };

    const handleInputChange = (event) => {
        setQuery(event.target.value);
    };

    const handleKeyPress = (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <div className="search-bar">
            <label htmlFor="search">Поиск товара</label>
            <div className="search-input-wrapper">
                <input
                    type="text"
                    id="search"
                    placeholder="Поиск товара"
                    value={query}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                />
                <button onClick={handleSearch} className="search-button">
                    <img src={searchIcon} alt="search icon" className="search-icon" />
                </button>
            </div>
        </div>
    );
};

export default SearchBar;
