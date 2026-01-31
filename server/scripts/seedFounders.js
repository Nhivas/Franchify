const { User, Wallet, MLMNode } = require('../models');
const sequelize = require('../config/database');
const bcrypt = require('bcryptjs');

const seedFounders = async () => {
    try {
        console.log('Connecting to database...');
        await sequelize.authenticate();
        console.log('Database connected.');

        // 1. Create Root Founder
        const rootId = 'FOUNDER01';
        const salt = await bcrypt.genSalt(10);
        const password = await bcrypt.hash('admin123', salt); // Default password

        const [_rootUser, created] = await User.findOrCreate({
            where: { id: rootId },
            defaults: {
                name: 'Root Founder',
                email: 'root@franchify.com',
                password: password,
                mobile: '9999999999',
                role: 'admin'
            }
        });

        if (created) {
            console.log(`Created Root User: ${rootId}`);
            // Create Wallets
            await Wallet.bulkCreate([
                { userId: rootId, type: 'income', balance: 0 },
                { userId: rootId, type: 'ewallet', balance: 0 },
                { userId: rootId, type: 'credit', balance: 0 }
            ]);
            // Create Trunk Node
            await MLMNode.create({
                userId: rootId,
                parentId: null,
                leg: 'left', // Root is abstractly left or null
                level: 0
            });
        } else {
            console.log(`Root User ${rootId} already exists.`);
        }

        // 2. Create Second Level Founders
        const founders = [
            { id: 'FOUNDER02', name: 'Co-Founder A', email: 'founder2@franchify.com', leg: 'left', parentId: rootId },
            { id: 'FOUNDER03', name: 'Co-Founder B', email: 'founder3@franchify.com', leg: 'right', parentId: rootId }
        ];

        for (const f of founders) {
            const [_user, wasCreated] = await User.findOrCreate({
                where: { id: f.id },
                defaults: {
                    name: f.name,
                    email: f.email,
                    password: password,
                    mobile: '9999999998',
                    role: 'brand_owner' // Treating them as top-level brand owners
                }
            });

            if (wasCreated) {
                console.log(`Created ${f.name} (${f.id})`);
                await Wallet.bulkCreate([
                    { userId: f.id, type: 'income', balance: 0 },
                    { userId: f.id, type: 'ewallet', balance: 0 },
                    { userId: f.id, type: 'credit', balance: 0 }
                ]);

                await MLMNode.create({
                    userId: f.id,
                    parentId: f.parentId,
                    leg: f.leg,
                    level: 1
                });
            } else {
                console.log(`${f.name} already exists.`);
            }
        }

        console.log('Seeding complete.');
        process.exit(0);

    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedFounders();
