export const fetchProducts = (query) => {
    const products = [
        { id: 1, name: 'Компьютер Lenovo', description: 'Хороший компьютер для работы', image: 'https://via.placeholder.com/100' },
        { id: 2, name: 'Компьютер HP', description: 'Отличный выбор для дома', image: 'https://via.placeholder.com/100' },
        { id: 3, name: 'Компьютер Dell', description: 'Мощный компьютер для игр', image: 'https://via.placeholder.com/100' },
        { id: 4, name: 'Компьютер Apple', description: 'Идеально для дизайна и разработки', image: 'https://via.placeholder.com/100' },
    ];

    return new Promise((resolve) => {
        setTimeout(() => {
            const normalizedQuery = (query || '').trim().toLowerCase();
            resolve(products.filter((product) =>
                `${product.name} ${product.description}`.toLowerCase().includes(normalizedQuery)
            ));
        }, 500);
    });
};
