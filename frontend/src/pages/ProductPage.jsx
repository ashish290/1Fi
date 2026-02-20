import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug } from '../services/api';
import ImageGallery from '../components/ImageGallery';
import VariantSelector from '../components/VariantSelector';
import EmiPlanList from '../components/EmiPlanList';

const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const ProductPage = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAllSpecs, setShowAllSpecs] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getProductBySlug(slug);
                setProduct(data);
                if (data.variants && data.variants.length > 0) {
                    setSelectedVariant(data.variants[0]);
                }
                setSelectedPlan(null);
            } catch (err) {
                console.error('Error fetching product:', err);
                setError('Product not found. Please check the URL.');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const handleVariantChange = (variant) => {
        setSelectedVariant(variant);
        setSelectedPlan(null);
    };

    const handlePlanSelect = (plan) => {
        setSelectedPlan(plan);
    };

    const handleProceed = () => {
        if (selectedPlan && selectedVariant) {
            alert(`Selected: ${product.name}\n${selectedVariant.color} | ${selectedVariant.storage}\nEMI: ${formatCurrency(selectedPlan.monthly_payment)} x ${selectedPlan.tenure} months`);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner" />
                <div className="loading-text">Loading product details...</div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="error-container">
                <div className="error-icon">🔍</div>
                <div className="error-text">{error || 'Product not found'}</div>
                <Link to="/" className="product-card-link" style={{ marginTop: '16px' }}>
                    ← Back to Products
                </Link>
            </div>
        );
    }

    const discount = selectedVariant
        ? Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)
        : 0;

    const specs = product.specifications || [];
    const visibleSpecs = showAllSpecs ? specs : specs.slice(0, 6);

    return (
        <div className="product-page">
            {/* Breadcrumb */}
            <div className="breadcrumb">
                <Link to="/">Shop on EMI</Link>
                <span className="breadcrumb-separator">›</span>
                <Link to="/">Smart Phones</Link>
                <span className="breadcrumb-separator">›</span>
                <span>{product.name}</span>
            </div>

            <div className="product-layout">
                <div>
                    <ImageGallery
                        images={selectedVariant?.variant_images || []}
                    />

                    {product.variants && product.variants.length > 1 && (
                        <div className="color-finishes">
                            <span className="color-finishes-label">
                                Available in {product.variants.length} finishes
                            </span>
                            {product.variants.map((v) => {
                                const colorMap = {
                                    'Silver': '#C0C0C0', 'Desert Titanium': '#B8956A',
                                    'Titanium Gray': '#6B6B6B', 'Titanium Violet': '#8B6F9C',
                                    'Obsidian': '#1A1A1A', 'Porcelain': '#F0E6D3',
                                };
                                return (
                                    <div
                                        key={v.id}
                                        className={`color-swatch ${v.id === selectedVariant?.id ? 'active' : ''}`}
                                        style={{ backgroundColor: colorMap[v.color] || '#999' }}
                                        onClick={() => handleVariantChange(v)}
                                        title={v.color}
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="product-info">
                    <span className="product-tag">✦ NEW</span>

                    <h1 className="product-name">
                        {product.name} ({selectedVariant?.color}, {selectedVariant?.storage})
                    </h1>

                    <p className="product-variant-info">
                        (Storage: {selectedVariant?.storage}, Color: {selectedVariant?.color})
                    </p>

                    <VariantSelector
                        variants={product.variants}
                        selectedVariant={selectedVariant}
                        onVariantChange={handleVariantChange}
                    />

                    {selectedVariant && (
                        <div className="pricing-section">
                            <span className="mrp-price">{formatCurrency(selectedVariant.price)}</span>
                            {selectedVariant.mrp > selectedVariant.price && (
                                <>
                                    <span className="mrp-original">{formatCurrency(selectedVariant.mrp)}</span>
                                    <span className="discount-badge">{discount}% off</span>
                                </>
                            )}
                        </div>
                    )}

                    {product.downpayment && (
                        <div className="downpayment-label">
                            <span className="downpayment-icon">💳</span>
                            Pay Now : <strong>{formatCurrency(product.downpayment)}</strong> Downpayment
                        </div>
                    )}

                    <EmiPlanList
                        plans={selectedVariant?.emi_plans || []}
                        selectedPlan={selectedPlan}
                        onPlanSelect={handlePlanSelect}
                    />

                    <button
                        className="proceed-btn"
                        disabled={!selectedPlan}
                        onClick={handleProceed}
                    >
                        {selectedPlan
                            ? `Buy on ${selectedPlan.tenure} months EMI`
                            : 'Select an EMI plan to proceed'}
                    </button>

                    {product.seller_name && (
                        <div className="seller-section">
                            <span className="seller-label">Sold by :</span>
                            <span className="seller-name">{product.seller_name}</span>
                        </div>
                    )}

                    {(product.shipping_dispatch_time || product.shipping_delivery_time) && (
                        <div className="shipping-section">
                            <div className="shipping-title">🚚 Shipping Details:</div>
                            <p className="shipping-text">
                                {product.shipping_dispatch_time}
                                {product.shipping_delivery_time && ` and ${product.shipping_delivery_time.toLowerCase()}`}
                            </p>
                        </div>
                    )}

                    <div className="trust-badges">
                        <div className="trust-badge">
                            <div className="trust-badge-icon">🔄</div>
                            <div className="trust-badge-content">
                                <strong>2 Days Service Centre Replacement</strong>
                                <span>Brand warranty policy at Service Centre</span>
                            </div>
                        </div>
                        <div className="trust-badge">
                            <div className="trust-badge-icon">⭐</div>
                            <div className="trust-badge-content">
                                <strong>Top Brand</strong>
                                <span>High-quality, trusted brand with superior experience</span>
                            </div>
                        </div>
                        <div className="trust-badge">
                            <div className="trust-badge-icon">🚚</div>
                            <div className="trust-badge-content">
                                <strong>Free Delivery</strong>
                                <span>This product is eligible for free delivery</span>
                            </div>
                        </div>
                        <div className="trust-badge">
                            <div className="trust-badge-icon">🔒</div>
                            <div className="trust-badge-content">
                                <strong>Secure Transaction</strong>
                                <span>Your information is encrypted during transmission</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="product-details-section">
                <h3 className="product-details-title">Product Details</h3>
                <p className="product-description">{product.description}</p>
            </div>
            {specs.length > 0 && (
                <div className="specs-section">
                    <h3 className="specs-title">Specifications</h3>
                    <table className="specs-table">
                        <tbody>
                            {visibleSpecs.map((spec) => (
                                <tr key={spec.id} className="specs-row">
                                    <td className="specs-key">{spec.spec_key}</td>
                                    <td className="specs-value">{spec.spec_value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {specs.length > 6 && (
                        <button
                            className="view-more-btn"
                            onClick={() => setShowAllSpecs(!showAllSpecs)}
                        >
                            {showAllSpecs ? 'View less ▲' : `View all ${specs.length} specifications ▼`}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProductPage;
