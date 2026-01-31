const User = require('./User');
const MLMNode = require('./MLMNode');
const Wallet = require('./Wallet');

// Associations
User.hasOne(MLMNode, { foreignKey: 'userId' });
MLMNode.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Wallet, { foreignKey: 'userId' });
Wallet.belongsTo(User, { foreignKey: 'userId' });

// Self-referential association for Tree
MLMNode.hasMany(MLMNode, { as: 'Children', foreignKey: 'parentId' });
MLMNode.belongsTo(MLMNode, { as: 'Parent', foreignKey: 'parentId' });
MLMNode.belongsTo(User, { as: 'Sponsor', foreignKey: 'directParentId' });

module.exports = {
    User,
    MLMNode,
    Wallet
};
