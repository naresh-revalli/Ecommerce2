import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    api.get('/products'),
                    api.get('/categories')
                ]);
                setProducts(productsRes.data.products.slice(0, 8));
                setCategories(categoriesRes.data.categories);
            } catch (err) {
                setError('Failed to load data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1>Welcome to Shop</h1>
                    <p>Discover amazing products at great prices</p>
                    <Link to="/products" className="btn btn-primary">
                        Shop Now
                    </Link>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <h2>Categories</h2>
                <div className="categories-grid">
                    {categories.map(category => (
                        <Link 
                            key={category.id} 
                            to={`/products?category=${category.id}`}
                            className="category-card"
                        >
                            <h3>{category.name}</h3>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products">
                <h2>Featured Products</h2>
                {error && <div className="alert alert-error">{error}</div>}
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="view-all">
                    <Link to="/products" className="btn btn-secondary">
                        View All Products
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;