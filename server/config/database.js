const Sequelize = require('sequelize');
const path = require('path');
const dotenv = require('dotenv');

// Load .env from the server root directory
dotenv.config({ path: path.join(__dirname, '../.env') });

module.exports = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    }
);
