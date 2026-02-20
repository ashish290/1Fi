const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    seller_name: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    shipping_dispatch_time: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    shipping_delivery_time: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    downpayment: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 19,
    },
}, {
    tableName: 'products',
    timestamps: true,
    underscored: true,
});

module.exports = Product;
