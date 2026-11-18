import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/search?query=${query}`);
  };

  return (
    <div>
      <h1>Главная страница</h1>
      <div>
        <input
          type="text"
          placeholder="Поиск товара"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>🔍</button>
      </div>
    </div>
  );
}

export default HomePage;
