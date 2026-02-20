const COLOR_MAP = {
    'Silver': '#C0C0C0',
    'Desert Titanium': '#B8956A',
    'Titanium Gray': '#6B6B6B',
    'Titanium Violet': '#8B6F9C',
    'Obsidian': '#1A1A1A',
    'Porcelain': '#F0E6D3',
    'Natural Titanium': '#9A8B7A',
    'Blue Titanium': '#4A6E8A',
    'White Titanium': '#E8E4E0',
    'Black Titanium': '#2C2C2C',
};

const VariantSelector = ({ variants, selectedVariant, onVariantChange }) => {
    if (!variants || variants.length === 0) return null;

    // Get unique colors and storages
    const uniqueColors = [...new Set(variants.map(v => v.color))];
    const uniqueStorages = [...new Set(variants.map(v => v.storage))];

    const selectedColor = selectedVariant?.color;
    const selectedStorage = selectedVariant?.storage;

    const handleColorChange = (color) => {
        const variant = variants.find(v => v.color === color && v.storage === selectedStorage)
            || variants.find(v => v.color === color);
        if (variant) onVariantChange(variant);
    };

    const handleStorageChange = (storage) => {
        const variant = variants.find(v => v.storage === storage && v.color === selectedColor)
            || variants.find(v => v.storage === storage);
        if (variant) onVariantChange(variant);
    };

    return (
        <div>
            {/* Color Selector */}
            <div className="variant-section">
                <div className="variant-label">Color</div>
                <div className="color-options">
                    {uniqueColors.map(color => (
                        <div
                            key={color}
                            className={`color-option ${color === selectedColor ? 'active' : ''}`}
                            onClick={() => handleColorChange(color)}
                        >
                            <div
                                className="color-dot"
                                style={{ backgroundColor: COLOR_MAP[color] || '#999' }}
                            />
                            {color}
                        </div>
                    ))}
                </div>
            </div>

            {/* Storage Selector */}
            <div className="variant-section">
                <div className="variant-label">Variant</div>
                <div className="storage-options">
                    {uniqueStorages.map(storage => (
                        <div
                            key={storage}
                            className={`storage-option ${storage === selectedStorage ? 'active' : ''}`}
                            onClick={() => handleStorageChange(storage)}
                        >
                            Storage: {storage}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VariantSelector;
