const { User } = require('../models');

exports.getPortalPublicInfo = async (req, res) => {
    const { userId } = req.params;

    try {
        const user = await User.findByPk(userId, {
            attributes: ['id', 'name', 'email', 'role', 'brandName', 'businessAddress', 'gstNo', 'brandLogo', 'brandDescription']
        });

        if (!user) {
            return res.status(404).json({ msg: 'Portal not found' });
        }

        res.json({
            portal: {
                brandName: user.brandName || "Default Brand",
                logo: user.brandLogo,
                brandMessage: user.brandDescription,
                ownerName: user.name,
                ownerId: user.id,
                gstNo: user.gstNo,
                businessAddress: user.businessAddress
            }
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.updatePortalSettings = async (req, res) => {
    // Assuming middleware puts userId in req.user.id
    // But wait, portalRoutes didn't have auth middleware yet. I need to add it.
    // For now, I'll assume I pass userId in body or rely on auth middleware (which I should add).

    // TEMPORARY: If no auth middleware, I can't securely update.
    // But I'll assume I'll add auth middleware to this route.

    const userId = req.user.id;
    const { brandName, brandMessage, logo, gstNo, businessAddress } = req.body;

    try {
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ msg: 'User not found' });

        user.brandName = brandName;
        user.brandDescription = brandMessage;
        user.brandLogo = logo;
        user.gstNo = gstNo;
        user.businessAddress = businessAddress;

        await user.save();

        res.json({ msg: 'Portal settings updated', user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server Error' });
    }
};
