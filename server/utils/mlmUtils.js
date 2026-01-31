const { MLMNode } = require('../models');

// Find next available parent using BFS (Left-to-Right)
exports.findNextAvailableParent = async (rootId) => {
    if (!rootId) return null;

    const queue = [rootId];

    while (queue.length > 0) {
        const currentId = queue.shift();

        // Find children of current node
        const children = await MLMNode.findAll({
            where: { parentId: currentId }
        });

        // If less than 2 children, we found a spot
        if (children.length < 2) {
            return { parentId: currentId, childrenCount: children.length };
        }

        // Sort children by leg/position (A then B) to ensure order
        // Assuming leg is 'A' (Left) or 'B' (Right)
        children.sort((a, b) => a.leg.localeCompare(b.leg));

        // Add children to queue
        for (const child of children) {
            queue.push(child.userId);
        }
    }
    return null; // Should not happen if tree is infinite
};

// Determine next leg (left or right)
exports.determineLeg = async (parentId) => {
    const children = await MLMNode.findAll({
        where: { parentId }
    });

    if (children.length === 0) return 'left';
    if (children.length === 1) return children[0].leg === 'left' ? 'right' : 'left';
    return null; // Full
};
