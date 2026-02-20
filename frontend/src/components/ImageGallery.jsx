import { useState } from 'react';

const ImageGallery = ({ images }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Fallback if no images
    if (!images || images.length === 0) {
        return (
            <div className="image-gallery">
                <div className="main-image-container">
                    <div className="image-placeholder">
                        <span className="image-placeholder-icon">📱</span>
                        <span>No image available</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="image-gallery">
            {/* Thumbnail strip */}
            <div className="thumbnail-strip">
                {images.map((img, index) => (
                    <div
                        key={img.id || index}
                        className={`thumbnail ${index === activeIndex ? 'active' : ''}`}
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={() => setActiveIndex(index)}
                    >
                        <img
                            src={img.image_url}
                            alt={img.alt_text || `View ${index + 1}`}
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:24px;">📱</div>`;
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Main image */}
            <div className="main-image-container">
                <img
                    src={images[activeIndex]?.image_url}
                    alt={images[activeIndex]?.alt_text || 'Product image'}
                    onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `
              <div class="image-placeholder">
                <span class="image-placeholder-icon">📱</span>
                <span>${images[activeIndex]?.alt_text || 'Image not available'}</span>
              </div>
            `;
                    }}
                />
            </div>
        </div>
    );
};

export default ImageGallery;
