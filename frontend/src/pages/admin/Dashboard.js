import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        products: 0,
        orders: 0,
        users: 0,
        categories: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [productsRes, ordersRes, usersRes, categoriesRes] = await Promise.all([
                    api.get('/products'),
                    api.get('/orders'),
                    api.get('/auth/users'),
                    api.get('/categories')
                ]);

                setStats({
                    products: productsRes.data.count || productsRes.data.products.length,
                    orders: ordersRes.data.orders.length,
                    users: usersRes.data.users.length,
                    categories: categoriesRes.data.categories.length
                });
            } catch (err) {
                console.error('Failed to fetch dashboard stats:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="loading">Loading dashboard...</div>;
    }

    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>

            <div className="stats-grid">
                <Link to="/admin/products" className="stat-card">
                    <h3>{stats.products}</h3>
                    <p>Products</p>
                </Link>
                <Link to="/admin/orders" className="stat-card">
                    <h3>{stats.orders}</h3>
                    <p>Orders</p>
                </Link>
                <Link to="/admin/users" className="stat-card">
                    <h3>{stats.users}</h3>
                    <p>Users</p>
                </Link>
                <Link to="/admin/categories" className="stat-card">
                    <h3>{stats.categories}</h3>
                    <p>Categories</p>
                </Link>
            </div>

            <div className="admin-actions">
                <Link to="/admin/products" className="btn btn-primary">Manage Products</Link>
                <Link to="/admin/orders" className="btn btn-primary">Manage Orders</Link>
                <Link to="/admin/categories" className="btn btn-primary">Manage Categories</Link>
                <Link to="/admin/users" className="btn btn-primary">Manage Users</Link>
            </div>
        </div>
    );
};

export default Dashboard;