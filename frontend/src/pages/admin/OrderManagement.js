import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const OrderManagement = () => {
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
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

    const handleUpdateStatus = async (orderId, newStatus) => {
        try {
            await api.put(`/orders/${orderId}/status`, { status: newStatus });
            
            if (selectedOrder?.id === orderId) {
                setSelectedOrder({ ...selectedOrder, status: newStatus });
            }
            
            fetchOrders();
        } catch (err) {
            setError('Failed to update order status');
            console.error(err);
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
        <div className="admin-page">
            <h1>Order Management</h1>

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
                        <p><strong>Customer:</strong> {selectedOrder.user_name || 'N/A'}</p>
                        <p><strong>Email:</strong> {selectedOrder.user_email || 'N/A'}</p>
                        <p>
                            <strong>Status:</strong> 
                            <span className={getStatusClass(selectedOrder.status)}>
                                {selectedOrder.status}
                            </span>
                        </p>
                        <p><strong>Total:</strong> ${parseFloat(selectedOrder.total_amount).toFixed(2)}</p>
                        <p><strong>Shipping Address:</strong> {selectedOrder.shipping_address}</p>
                        <p><strong>Payment Method:</strong> {selectedOrder.payment_method}</p>
                        <p><strong>Date:</strong> {new Date(selectedOrder.created_at).toLocaleString()}</p>
                    </div>

                    <div className="status-update">
                        <h3>Update Status</h3>
                        <select
                            value={selectedOrder.status}
                            onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                        >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                        </select>
                    </div>

                    <h3>Order Items</h3>
                    <div className="order-items">
                        {selectedOrder.items?.map(item => (
                            <div key={item.id} className="order-item">
                                <img 
                                    src={item.image || 'https://via.placeholder.com/50x50'} 
                                    alt={item.name}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/50x50?text=N/A';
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
                <div className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.user_name}</td>
                                    <td>${parseFloat(order.total_amount).toFixed(2)}</td>
                                    <td>
                                        <span className={getStatusClass(order.status)}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <button
                                            onClick={() => handleViewOrder(order.id)}
                                            className="btn btn-secondary btn-sm"
                                        >
                                            View
                                        </button>
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                            className="status-select"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default OrderManagement;