const Product = require('./Product');
const Variant = require('./Variant');
const VariantImage = require('./VariantImage');
const EmiPlan = require('./EmiPlan');
const ProductSpecification = require('./ProductSpecification');

// Product has many Variants
Product.hasMany(Variant, {
    foreignKey: 'product_id',
    as: 'variants',
    onDelete: 'CASCADE',
});
Variant.belongsTo(Product, {
    foreignKey: 'product_id',
    as: 'product',
});

// Variant has many VariantImages
Variant.hasMany(VariantImage, {
    foreignKey: 'variant_id',
    as: 'variant_images',
    onDelete: 'CASCADE',
});
VariantImage.belongsTo(Variant, {
    foreignKey: 'variant_id',
    as: 'variant',
});

// Variant has many EmiPlans
Variant.hasMany(EmiPlan, {
    foreignKey: 'variant_id',
    as: 'emi_plans',
    onDelete: 'CASCADE',
});
EmiPlan.belongsTo(Variant, {
    foreignKey: 'variant_id',
    as: 'variant',
});

// Product has many ProductSpecifications
Product.hasMany(ProductSpecification, {
    foreignKey: 'product_id',
    as: 'specifications',
    onDelete: 'CASCADE',
});
ProductSpecification.belongsTo(Product, {
    foreignKey: 'product_id',
    as: 'product',
});

module.exports = { Product, Variant, VariantImage, EmiPlan, ProductSpecification };
