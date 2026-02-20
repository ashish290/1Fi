const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const VariantImage = sequelize.define('VariantImage', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    variant_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'variants',
            key: 'id',
        },
    },
    image_url: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    alt_text: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    display_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
}, {
    tableName: 'variant_images',
    timestamps: true,
    underscored: true,
});

module.exports = VariantImage;
