const { DataTypes } = require('sequelize');
const db = require('../config/database');

const User = db.define('User', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('customer', 'brand_owner', 'founder', 'admin'),
        defaultValue: 'customer'
    },
    mobile: {
        type: DataTypes.STRING
    },
    kycVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    avatar: {
        type: DataTypes.TEXT, // Base64 string for now
        allowNull: true
    },
    // Brand Owner Specific Fields
    brandName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    businessRegNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    gstNo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    businessAddress: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    brandLogo: {
        type: DataTypes.TEXT, // Base64
        allowNull: true
    },
    brandDescription: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = User;
