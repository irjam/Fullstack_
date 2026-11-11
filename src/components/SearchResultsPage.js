import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';

function SearchResultsPage() {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('query');

  useEffect(() => {
    axios.get(`http://localhost:3001/products?q=${query}`).then((response) => {
      setProducts(response.data);
    });
  }, [query]);

  return (
    <div>
      <h1>Страница с примером поиска какого-то товара</h1>
      <input type="text" value={query} readOnly />
      <div>
        {products.map((product) => (
          <div key={product.id}>
            <Link to={`/product/${product.id}`}>
              <div>{product.name}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResultsPage;

