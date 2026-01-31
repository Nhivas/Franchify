const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Wallet = db.define('Wallet', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    type: {
        type: DataTypes.ENUM('income', 'ewallet', 'credit'),
        allowNull: false
    },
    balance: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    }
});

module.exports = Wallet;
