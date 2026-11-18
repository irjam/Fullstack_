import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProducts } from '../Api';
import SearchBar from '../components/SearchBar';
import '../styles/ProductPage.css';

const ProductPage = () => {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetchProducts('').then((products) => {
            const foundProduct = products.find((p) => p.id === parseInt(productId));
            setProduct(foundProduct);
        });
    }, [productId]);

    if (!product) {
        return <p>Товар не найден</p>;
    }

    return (
        <div className="product-page">
            <SearchBar />
            <h2>{product.name}</h2>
            <div className="product-content">
                <div className="product-image">
                    <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                    <h3>Информация о продавце</h3>
                    <p>Пример информации о продавце</p>
                </div>
                <div className="product-description">
                    <h3>Информация о товаре</h3>
                    <p>{product.description}</p>
                </div>
                <div className="product-comments">
                    <h3>Комментарии</h3>
                    <p>Пример комментариев</p>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
