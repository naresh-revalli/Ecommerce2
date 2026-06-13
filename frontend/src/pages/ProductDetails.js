import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            setProduct(response.data.product);
        } catch (err) {
            setError('Failed to load product');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await api.post('/cart/add', {
                product_id: product.id,
                quantity
            });
            setMessage('Product added to cart!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to add to cart');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    if (loading) {
        return <div className="loading">Loading product...</div>;
    }

    if (error) {
        return <div className="alert alert-error">{error}</div>;
    }

    if (!product) {
        return <div className="not-found">Product not found</div>;
    }

    return (
        <div className="product-details">
            <div className="product-details-container">
                <div className="product-details-image">
                    <img 
                        src={product.image || 'https://via.placeholder.com/500x500'} 
                        alt={product.name}
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/500x500?text=No+Image';
                        }}
                    />
                </div>
                <div className="product-details-info">
                    <h1>{product.name}</h1>
                    <p className="product-category">{product.category_name || 'Uncategorized'}</p>
                    <p className="product-price">${parseFloat(product.price).toFixed(2)}</p>
                    <p className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                    </p>
                    <div className="product-description">
                        <h3>Description</h3>
                        <p>{product.description || 'No description available'}</p>
                    </div>

                    {product.stock > 0 && (
                        <div className="add-to-cart-section">
                            <div className="quantity-selector">
                                <label>Quantity:</label>
                                <input
                                    type="number"
                                    min="1"
                                    max={product.stock}
                                    value={quantity}
                                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                />
                            </div>
                            <button 
                                onClick={handleAddToCart}
                                className="btn btn-primary btn-add-to-cart"
                            >
                                Add to Cart
                            </button>
                        </div>
                    )}

                    {message && (
                        <div className={`alert ${message.includes('Failed') ? 'alert-error' : 'alert-success'}`}>
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;