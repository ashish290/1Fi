const express = require('express');
const cors = require('cors');
const path = require('path');

const sequelize = require('./config/database');
const productRoutes = require('./routes/productRoutes');

require('./models');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).send("Welcome to the server");
});

app.use('/api/products', productRoutes);


const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection established successfully.');

        await sequelize.sync({ alter: true });
        console.log('✅ Database tables synced.');

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error);
        process.exit(1);
    }
};

startServer();
