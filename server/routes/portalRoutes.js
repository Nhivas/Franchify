const express = require('express');
const router = express.Router();
const { getPortalPublicInfo, updatePortalSettings } = require('../controllers/portalController');

// @route   GET /api/portal/:userId
// @desc    Get public portal info for a brand owner
// @access  Public
router.get('/:userId', getPortalPublicInfo);

const auth = require('../middleware/authMiddleware');

// @route   PUT /api/portal/settings
// @desc    Update portal settings (brand, logo, etc.)
// @access  Private
router.put('/settings', auth, updatePortalSettings);

module.exports = router;
