import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../services/api';

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await getAllProducts();
                setProducts(data);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner" />
                <div className="loading-text">Loading products...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-icon">⚠️</div>
                <div className="error-text">{error}</div>
            </div>
        );
    }

    return (
        <div className="home-page">
            <h1 className="home-title">Shop on EMI</h1>
            <p className="home-subtitle">
                Choose from the latest smartphones and pay in easy installments
            </p>

            <div className="products-grid">
                {products.map((product) => {
                    const firstVariant = product.variants?.[0];
                    const firstImage = firstVariant?.variant_images?.[0];
                    const lowestPrice = product.variants
                        ? Math.min(...product.variants.map(v => parseFloat(v.price)))
                        : null;

                    return (
                        <Link
                            key={product.id}
                            to={`/products/${product.slug}`}
                            style={{ textDecoration: 'none' }}
                        >
                            <div className="product-card">
                                <div className="product-card-image">
                                    <div className="product-card-badge">Shop on EMI</div>
                                    {firstImage ? (
                                        <img
                                            src={firstImage.image_url}
                                            alt={firstImage.alt_text || product.name}
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = `
                                                    <div class="product-card-badge">Shop on EMI</div>
                                                    <div class="image-placeholder">
                                                        <span class="image-placeholder-icon">📱</span>
                                                    </div>`;
                                            }}
                                        />
                                    ) : (
                                        <div className="image-placeholder">
                                            <span className="image-placeholder-icon">📱</span>
                                        </div>
                                    )}
                                </div>
                                <div className="product-card-body">
                                    <h2 className="product-card-name">{product.name}</h2>
                                    <p className="product-card-variants">
                                        {product.variants?.length || 0} variants available
                                    </p>
                                    <div className="product-card-cta">
                                        <div className="product-card-price">
                                            <small>Starting from</small>
                                            {lowestPrice ? formatCurrency(lowestPrice) : 'View Details'}
                                        </div>
                                        <span className="product-card-link">
                                            View Details →
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};

export default HomePage;
