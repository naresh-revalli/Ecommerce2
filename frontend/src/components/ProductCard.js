import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <Link to={`/products/${product.id}`}>
                <div className="product-image">
                    <img 
                        src={product.image || 'https://via.placeholder.com/300x300'} 
                        alt={product.name}
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                        }}
                    />
                </div>
                <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-category">{product.category_name || 'Uncategorized'}</p>
                    <p className="product-price">${parseFloat(product.price).toFixed(2)}</p>
                    <p className={`product-stock ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                    </p>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;