import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`).then((response) => {
      setProduct(response.data);
    });
    axios.get(`http://localhost:3001/comments?productId=${id}`).then((response) => {
      setComments(response.data);
    });
  }, [id]);

  const handleDeleteProduct = () => {
    axios.delete(`http://localhost:3001/products/${id}`).then(() => {
      alert('Продукт удален');
      window.location.href = '/';
    });
  };

  const handleUpdateProduct = () => {
    const updatedProduct = { ...product, description: 'Обновленное описание продукта' };
    axios.put(`http://localhost:3001/products/${id}`, updatedProduct).then((response) => {
      setProduct(response.data);
      alert('Продукт обновлен');
    });
  };

  return (
    <div>
      <h1>Страница товара</h1>
      {product && (
        <div>
          <div>Информация про продавца</div>
          <div>Информация про товар: {product.description}</div>
          <button onClick={handleUpdateProduct}>Обновить товар</button>
          <button onClick={handleDeleteProduct}>Удалить товар</button>
          <div>Комментарии:</div>
          <ul>
            {comments.map((comment) => (
              <li key={comment.id}>{comment.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProductPage;

