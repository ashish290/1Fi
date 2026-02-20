const { Product, Variant, VariantImage, EmiPlan, ProductSpecification } = require('../models');

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            attributes: ['id', 'name', 'slug'],
            include: [
                {
                    model: Variant,
                    as: 'variants',
                    attributes: ['id', 'color', 'storage', 'mrp', 'price'],
                    include: [
                        {
                            model: VariantImage,
                            as: 'variant_images',
                            attributes: ['id', 'image_url', 'alt_text'],
                            limit: 1,
                            order: [['display_order', 'ASC']],
                        },
                    ],
                },
            ],
            order: [
                ['id', 'ASC'],
                [{ model: Variant, as: 'variants' }, 'id', 'ASC'],
            ],
        });
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Failed to fetch products' });
    }
};

const getProductBySlug = async (req, res) => {
    try {
        const product = await Product.findOne({
            where: { slug: req.params.slug },
            include: [
                {
                    model: ProductSpecification,
                    as: 'specifications',
                    attributes: ['id', 'spec_key', 'spec_value', 'display_order'],
                },
                {
                    model: Variant,
                    as: 'variants',
                    include: [
                        {
                            model: VariantImage,
                            as: 'variant_images',
                            attributes: ['id', 'image_url', 'alt_text', 'display_order'],
                        },
                        {
                            model: EmiPlan,
                            as: 'emi_plans',
                            attributes: ['id', 'monthly_payment', 'tenure', 'interest_rate', 'cashback'],
                        },
                    ],
                },
            ],
            order: [
                [{ model: ProductSpecification, as: 'specifications' }, 'display_order', 'ASC'],
                [{ model: Variant, as: 'variants' }, 'id', 'ASC'],
                [{ model: Variant, as: 'variants' }, { model: VariantImage, as: 'variant_images' }, 'display_order', 'ASC'],
                [{ model: Variant, as: 'variants' }, { model: EmiPlan, as: 'emi_plans' }, 'tenure', 'ASC'],
            ],
        });

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'Failed to fetch product' });
    }
};

module.exports = {
    getAllProducts,
    getProductBySlug,
};
