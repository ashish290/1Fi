const { Sequelize } = require('sequelize');
require('dotenv').config();

// Allow self-signed certificates (needed for Aiven and some cloud DBs)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    logging: false,
});

module.exports = sequelize;
