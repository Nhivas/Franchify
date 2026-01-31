const { Wallet, Transaction } = require('../models');

// Get Wallet Balance
exports.getWalletBalance = async (req, res) => {
    try {
        const wallets = await Wallet.findAll({ where: { userId: req.params.userId } });
        const walletData = {
            income: 0,
            ewallet: 0,
            credit: 0
        };

        wallets.forEach(w => {
            if (w.type === 'income') walletData.income = w.balance;
            if (w.type === 'ewallet') walletData.ewallet = w.balance;
            if (w.type === 'credit') walletData.credit = w.balance;
        });

        res.json(walletData);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Request Withdrawal (Placeholder for now)
exports.requestWithdrawal = async (req, res) => {
    // Implement withdrawal logic (create Transaction, deduct balance)
    res.json({ msg: 'Withdrawal request initiated' });
};
