const { MLMNode, User } = require('../models');
const { findNextAvailableParent } = require('../utils/mlmUtils');

// Get Tree Structure for Visualization
exports.getTree = async (req, res) => {
    try {
        const rootId = req.params.userId;
        const treeData = await buildTreeData(rootId);
        res.json(treeData);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get Next Available Parent (for auto-assignment)
exports.fetchNextParent = async (req, res) => {
    try {
        // Assume Root ID is FOUNDER01 for now, or find the Level 0 node
        let rootNode = await MLMNode.findOne({ where: { level: 0 } });
        if (!rootNode) return res.status(404).json({ msg: "Root node not found" });

        const placementInfo = await findNextAvailableParent(rootNode.userId);

        if (placementInfo) {
            const parentUser = await User.findByPk(placementInfo.parentId);
            res.json({
                parentId: placementInfo.parentId,
                parentName: parentUser ? parentUser.name : "Unknown",
                position: "Auto"
            });
        } else {
            // Fallback to Root if something weird happens or first user
            // Should usually return root if it has space, logic handles it
            const parentUser = await User.findByPk(rootNode.userId);
            res.json({
                parentId: rootNode.userId,
                parentName: parentUser ? parentUser.name : "Unknown",
                position: "Auto"
            });
        }

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Recursive helper to build tree JSON
const buildTreeData = async (userId, depth = 0, maxDepth = 4) => {
    if (depth > maxDepth) return null;

    const node = await MLMNode.findOne({
        where: { userId },
        include: [
            { model: User, attributes: ['name', 'avatar', 'role'] },
            { model: User, as: 'Sponsor', attributes: ['name'] }
        ]
    });

    if (!node) return null;

    const directReferralsCount = await MLMNode.count({ where: { directParentId: userId } });

    const childrenNodes = await MLMNode.findAll({
        where: { parentId: userId },
        order: [['leg', 'ASC']]
    });

    const children = [];
    for (const child of childrenNodes) {
        const childData = await buildTreeData(child.userId, depth + 1, maxDepth);
        if (childData) children.push(childData);
    }

    return {
        id: node.userId,
        name: node.User ? node.User.name : "Unknown",
        userType: node.User ? node.User.role : "customer",
        attributes: {
            role: node.User ? node.User.role : "",
            level: node.level,
            leg: node.leg
        },
        franchiseATurnover: node.a_turnover || 0,
        franchiseBTurnover: node.b_turnover || 0,
        directIncome: 0,
        indirectIncome: 0,
        totalSales: 0,
        creditWallet: 0,
        directParentId: node.directParentId || null,
        directParentName: node.Sponsor ? node.Sponsor.name : null,
        directReferralsCount: directReferralsCount,
        directReferralIds: [], // Placeholder
        children: children.length > 0 ? children : undefined
    };
};
