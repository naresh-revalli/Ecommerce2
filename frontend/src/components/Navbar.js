import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Shop
                </Link>

                <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={menuOpen ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
                            Home
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/products" className="nav-link" onClick={() => setMenuOpen(false)}>
                            Products
                        </Link>
                    </li>

                    {user ? (
                        <>
                            <li className="nav-item">
                                <Link to="/cart" className="nav-link" onClick={() => setMenuOpen(false)}>
                                    Cart
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/orders" className="nav-link" onClick={() => setMenuOpen(false)}>
                                    Orders
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/profile" className="nav-link" onClick={() => setMenuOpen(false)}>
                                    Profile
                                </Link>
                            </li>
                            {user.role === 'admin' && (
                                <li className="nav-item">
                                    <Link to="/admin" className="nav-link admin-link" onClick={() => setMenuOpen(false)}>
                                        Admin
                                    </Link>
                                </li>
                            )}
                            <li className="nav-item">
                                <button onClick={handleLogout} className="nav-link logout-btn">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>
                                    Login
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/register" className="nav-link" onClick={() => setMenuOpen(false)}>
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;