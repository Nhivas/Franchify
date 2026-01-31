const express = require('express');
const router = express.Router();
const { getTree, fetchNextParent } = require('../controllers/treeController');

// @route   GET api/tree/next-parent
// @desc    Get next available parent for auto-placement
// @access  Public
router.get('/next-parent', fetchNextParent);

// @route   GET api/tree/:userId
// @desc    Get tree structure for visualization
// @access  Public (or Protected later)
router.get('/:userId', getTree);

module.exports = router;
