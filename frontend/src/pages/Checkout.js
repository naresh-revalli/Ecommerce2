import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Checkout = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        shipping_address: '',
        payment_method: 'cash_on_delivery'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.shipping_address) {
            setError('Please provide shipping address');
            return;
        }

        try {
            setLoading(true);
            await api.post('/orders', formData);
            navigate('/orders');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="checkout-form">
                <div className="form-group">
                    <label htmlFor="shipping_address">Shipping Address</label>
                    <textarea
                        id="shipping_address"
                        name="shipping_address"
                        value={formData.shipping_address}
                        onChange={handleChange}
                        required
                        rows="4"
                        placeholder="Enter your full shipping address"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="payment_method">Payment Method</label>
                    <select
                        id="payment_method"
                        name="payment_method"
                        value={formData.payment_method}
                        onChange={handleChange}
                    >
                        <option value="cash_on_delivery">Cash on Delivery</option>
                    </select>
                </div>

                <div className="form-actions">
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-secondary"
                        onClick={() => navigate('/cart')}
                    >
                        Back to Cart
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Checkout;