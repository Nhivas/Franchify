const express = require('express');
const router = express.Router();
const { getWalletBalance, requestWithdrawal } = require('../controllers/walletController');

// @route   GET api/wallet/:userId
router.get('/:userId', getWalletBalance);

// @route   POST api/wallet/withdraw
router.post('/withdraw', requestWithdrawal);

module.exports = router;
