const { User, Wallet, MLMNode } = require('../models');
const { Op } = require('sequelize');
const { findNextAvailableParent, determineLeg } = require('../utils/mlmUtils');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register User
exports.register = async (req, res) => {
    const {
        name, email, password, mobile, parentId, role = 'customer',
        brandName, businessRegNo, gstNo, businessAddress
    } = req.body;

    try {
        // Check if user exists
        let user = await User.findOne({ where: { email } });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create User ID (Simple generation for now, match MLMTreeManager logic later)
        const userId = role === 'brand_owner'
            ? `BO${Math.floor(1000 + Math.random() * 9000)}`
            : `CUST${Math.floor(1000 + Math.random() * 9000)}`;

        user = await User.create({
            id: userId,
            name,
            email,
            password: hashedPassword,
            mobile,
            role,
            brandName,
            businessRegNo,
            gstNo,
            businessAddress
        });

        // Create Wallets
        await Wallet.bulkCreate([
            { userId, type: 'income', balance: 0 },
            { userId, type: 'ewallet', balance: 0 },
            { userId, type: 'credit', balance: 0 }
        ]);

        // Create MLM Node (Detailed placement logic needed here later)
        // For now, simple placement
        // Create MLM Node
        let node = null;
        let parentName = "";

        if (role !== 'admin') {
            let placementId = null;
            let nodeLeg = 'left';
            let nodeLevel = 0;

            if (parentId) {
                // Determine Placement Parent using BFS from the Sponsor (parentId)
                const placementInfo = await findNextAvailableParent(parentId);
                if (placementInfo) {
                    placementId = placementInfo.parentId;
                    nodeLeg = await determineLeg(placementId);

                    // Calculate Level (Simple fetch for now)
                    const parentNode = await MLMNode.findByPk(placementId);
                    if (parentNode) nodeLevel = parentNode.level + 1;
                } else {
                    // Fallback (Should typically be found via BFS)
                    placementId = parentId;
                    nodeLeg = await determineLeg(placementId) || 'left';
                }
            }

            const newNode = await MLMNode.create({
                userId,
                parentId: placementId,
                leg: nodeLeg,
                level: nodeLevel
            });
            node = newNode;

            if (placementId) {
                const parent = await User.findByPk(placementId);
                if (parent) parentName = parent.name;
            }
        }

        // Create Token
        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5d' },
            (err, token) => {
                if (err) throw err;
                res.json({
                    token,
                    user: { id: user.id, name: user.name, role: user.role },
                    node: node ? {
                        parentId: node.parentId,
                        parentName: parentName,
                        leg: node.leg,
                        level: node.level,
                        position: node.leg === 'left' ? 'A' : 'B' // Map for frontend if needed, or send raw
                    } : null
                });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Login User
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check for user by email OR id (for "User ID" login)
        let user = await User.findOne({
            where: {
                [Op.or]: [
                    { email: email },
                    { id: email } // In case 'email' field actually contains the User ID
                ]
            }
        });

        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5d' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Check User (for parent validation)
exports.checkUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json({ name: user.name });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
