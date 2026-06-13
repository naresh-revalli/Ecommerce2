import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await api.get('/cart');
            setCartItems(response.data.cart);
        } catch (err) {
            setError('Failed to load cart');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateQuantity = async (cartId, newQuantity) => {
        if (newQuantity < 1) return;

        try {
            await api.put('/cart/update', {
                cart_id: cartId,
                quantity: newQuantity
            });
            fetchCart();
        } catch (err) {
            console.error('Failed to update quantity:', err);
        }
    };

    const handleRemoveItem = async (cartId) => {
        try {
            await api.delete(`/cart/${cartId}`);
            fetchCart();
        } catch (err) {
            console.error('Failed to remove item:', err);
        }
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    };

    if (loading) {
        return <div className="loading">Loading cart...</div>;
    }

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>

            {error && <div className="alert alert-error">{error}</div>}

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty</p>
                    <Link to="/products" className="btn btn-primary">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="cart-container">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    <img 
                                        src={item.image || 'https://via.placeholder.com/100x100'} 
                                        alt={item.name}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                                        }}
                                    />
                                </div>
                                <div className="cart-item-details">
                                    <h3>{item.name}</h3>
                                    <p className="cart-item-price">
                                        ${parseFloat(item.price).toFixed(2)}
                                    </p>
                                    <div className="cart-item-quantity">
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                            disabled={item.quantity >= item.stock}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="cart-item-subtotal">
                                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleRemoveItem(item.id)}
                                    className="btn-remove"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Cart Summary</h2>
                        <div className="summary-item">
                            <span>Total Items:</span>
                            <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                        </div>
                        <div className="summary-item summary-total">
                            <span>Total Amount:</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-primary btn-checkout">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;