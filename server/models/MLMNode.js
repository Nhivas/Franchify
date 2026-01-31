const { DataTypes } = require('sequelize');
const db = require('../config/database');

const MLMNode = db.define('MLMNode', {
    userId: {
        type: DataTypes.STRING,
        primaryKey: true,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    parentId: {
        type: DataTypes.STRING,
        allowNull: true
    },
    leg: {
        type: DataTypes.ENUM('left', 'right'),
        allowNull: true
    },
    level: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    // Franchise A (Left) Stats
    a_turnover: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    // Franchise B (Right) Stats
    b_turnover: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    directParentId: {
        type: DataTypes.STRING, // Who referred them (Sponsor)
        allowNull: true
    }
});

module.exports = MLMNode;
