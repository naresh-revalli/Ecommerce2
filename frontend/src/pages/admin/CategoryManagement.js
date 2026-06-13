import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const CategoryManagement = () => {
    const [categories, setCategories] = useState([]);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({ name: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data.categories);
        } catch (err) {
            setError('Failed to load categories');
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name) {
            setError('Category name is required');
            return;
        }

        try {
            setLoading(true);
            setError('');

            if (editingCategory) {
                await api.put(`/categories/${editingCategory.id}`, formData);
            } else {
                await api.post('/categories', formData);
            }

            setFormData({ name: '' });
            setEditingCategory(null);
            fetchCategories();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save category');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setFormData({ name: category.name });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) {
            return;
        }

        try {
            await api.delete(`/categories/${id}`);
            fetchCategories();
        } catch (err) {
            setError('Failed to delete category');
            console.error(err);
        }
    };

    const handleCancel = () => {
        setEditingCategory(null);
        setFormData({ name: '' });
        setError('');
    };

    return (
        <div className="admin-page">
            <h1>Category Management</h1>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label htmlFor="categoryName">
                        {editingCategory ? 'Edit Category' : 'Add New Category'}
                    </label>
                    <input
                        type="text"
                        id="categoryName"
                        name="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ name: e.target.value })}
                        required
                        placeholder="Enter category name"
                    />
                </div>

                <div className="form-actions">
                    <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : editingCategory ? 'Update' : 'Add Category'}
                    </button>
                    {editingCategory && (
                        <button 
                            type="button" 
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category => (
                            <tr key={category.id}>
                                <td>{category.id}</td>
                                <td>{category.name}</td>
                                <td>
                                    <button
                                        onClick={() => handleEdit(category)}
                                        className="btn btn-secondary btn-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(category.id)}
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

export default CategoryManagement;