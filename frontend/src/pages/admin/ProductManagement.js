import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data.products);
        } catch (err) {
            setError('Failed to load products');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            await api.delete(`/products/${id}`);
            fetchProducts();
        } catch (err) {
            setError('Failed to delete product');
            console.error(err);
        }
    };

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>Product Management</h1>
                <Link to="/admin/products/add" className="btn btn-primary">
                    Add New Product
                </Link>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>
                                    <img 
                                        src={product.image || 'https://via.placeholder.com/50x50'} 
                                        alt={product.name}
                                        className="admin-product-image"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/50x50?text=N/A';
                                        }}
                                    />
                                </td>
                                <td>{product.name}</td>
                                <td>{product.category_name || 'N/A'}</td>
                                <td>${parseFloat(product.price).toFixed(2)}</td>
                                <td>{product.stock}</td>
                                <td>
                                    <Link 
                                        to={`/admin/products/edit/${product.id}`}
                                        className="btn btn-secondary btn-sm"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="btn btn-danger btn-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductManagement;