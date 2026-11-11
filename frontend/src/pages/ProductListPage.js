import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../Api';
import SearchBar from '../components/SearchBar';
import '../styles/ProductListPage.css';

const ProductListPage = () => {
    const [products, setProducts] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    const query = new URLSearchParams(location.search).get('query') || '';

    useEffect(() => {
        fetchProducts(query).then((data) => setProducts(data));
    }, [query]);

    const handleProductClick = (productId) => {
        navigate(`/products/${productId}`);
    };

    return (
        <div className="product-list-page">
            <SearchBar />
            <h2>Результаты поиска для: "{query}"</h2>
            <div className="product-list">
                {products.length > 0 ? (
                    products.map((product) => (
                        <div
                            key={product.id}
                            className="product-item"
                            onClick={() => handleProductClick(product.id)}
                        >
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>Товары не найдены</p>
                )}
            </div>
        </div>
    );
};

export default ProductListPage;
