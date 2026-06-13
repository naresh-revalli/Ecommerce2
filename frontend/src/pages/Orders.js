import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders/myorders');
            setOrders(response.data.orders);
        } catch (err) {
            setError('Failed to load orders');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleViewOrder = async (orderId) => {
        try {
            const response = await api.get(`/orders/${orderId}`);
            setSelectedOrder(response.data.order);
        } catch (err) {
            console.error('Failed to load order details:', err);
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'processing': return 'status-processing';
            case 'shipped': return 'status-shipped';
            case 'delivered': return 'status-delivered';
            default: return '';
        }
    };

    if (loading) {
        return <div className="loading">Loading orders...</div>;
    }

    return (
        <div className="orders-page">
            <h1>My Orders</h1>

            {error && <div className="alert alert-error">{error}</div>}

            {selectedOrder ? (
                <div className="order-details">
                    <button 
                        onClick={() => setSelectedOrder(null)}
                        className="btn btn-secondary"
                    >
                        Back to Orders
                    </button>
                    <h2>Order #{selectedOrder.id}</h2>
                    <div className="order-info">
                        <p><strong>Status:</strong> 
                            <span className={getStatusClass(selectedOrder.status)}>
                                {selectedOrder.status}
                            </span>
                        </p>
                        <p><strong>Total Amount:</strong> ${parseFloat(selectedOrder.total_amount).toFixed(2)}</p>
                        <p><strong>Shipping Address:</strong> {selectedOrder.shipping_address}</p>
                        <p><strong>Payment Method:</strong> {selectedOrder.payment_method}</p>
                        <p><strong>Order Date:</strong> {new Date(selectedOrder.created_at).toLocaleDateString()}</p>
                    </div>
                    
                    <h3>Order Items</h3>
                    <div className="order-items">
                        {selectedOrder.items?.map(item => (
                            <div key={item.id} className="order-item">
                                <img 
                                    src={item.image || 'https://via.placeholder.com/50x50'} 
                                    alt={item.name}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/50x50?text=No+Image';
                                    }}
                                />
                                <div className="order-item-details">
                                    <p><strong>{item.name}</strong></p>
                                    <p>Quantity: {item.quantity} x ${parseFloat(item.price).toFixed(2)}</p>
                                    <p>Subtotal: ${(item.quantity * item.price).toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                orders.length === 0 ? (
                    <div className="no-orders">
                        <p>No orders yet</p>
                        <Link to="/products" className="btn btn-primary">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-card-header">
                                    <h3>Order #{order.id}</h3>
                                    <span className={getStatusClass(order.status)}>
                                        {order.status}
                                    </span>
                                </div>
                                <div className="order-card-body">
                                    <p><strong>Total:</strong> ${parseFloat(order.total_amount).toFixed(2)}</p>
                                    <p><strong>Date:</strong> {new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <button 
                                    onClick={() => handleViewOrder(order.id)}
                                    className="btn btn-secondary"
                                >
                                    View Details
                                </button>
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export default Orders;