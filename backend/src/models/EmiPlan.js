const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmiPlan = sequelize.define('EmiPlan', {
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
    monthly_payment: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    tenure: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    interest_rate: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
    },
    cashback: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        defaultValue: 0,
    },
}, {
    tableName: 'emi_plans',
    timestamps: true,
    underscored: true,
});

module.exports = EmiPlan;
