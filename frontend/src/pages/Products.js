import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [searchParams]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = {};
            const searchQuery = searchParams.get('search');
            const categoryQuery = searchParams.get('category');

            if (searchQuery) params.search = searchQuery;
            if (categoryQuery) params.category = categoryQuery;

            const response = await api.get('/products', { params });
            setProducts(response.data.products);
        } catch (err) {
            setError('Failed to load products');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data.categories);
        } catch (err) {
            console.error('Failed to load categories:', err);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const params = {};
        if (search) params.search = search;
        if (categoryFilter) params.category = categoryFilter;
        setSearchParams(params);
    };

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setCategoryFilter(value);
        const params = {};
        if (search) params.search = search;
        if (value) params.category = value;
        setSearchParams(params);
    };

    return (
        <div className="products-page">
            <h1>Products</h1>

            {/* Search and Filter */}
            <div className="filters">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="search-input"
                    />
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </form>

                <select
                    value={categoryFilter}
                    onChange={handleCategoryChange}
                    className="category-filter"
                >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Products Grid */}
            {error && <div className="alert alert-error">{error}</div>}
            
            {loading ? (
                <div className="loading">Loading products...</div>
            ) : products.length === 0 ? (
                <div className="no-products">
                    <p>No products found</p>
                </div>
            ) : (
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;