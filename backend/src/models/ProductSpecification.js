const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductSpecification = sequelize.define('ProductSpecification', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'products',
            key: 'id',
        },
    },
    spec_key: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    spec_value: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    display_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
    },
}, {
    tableName: 'product_specifications',
    timestamps: true,
    underscored: true,
});

module.exports = ProductSpecification;
