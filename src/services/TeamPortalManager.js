
// Team Portal Data Management Class
export class TeamPortalManager {
    constructor() {
        this.teamPortals = new Map();
    }

    createPortal(userId, portalData) {
        this.teamPortals.set(userId, {
            ...portalData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return { success: true };
    }

    updatePortal(userId, portalData) {
        if (!this.teamPortals.has(userId)) {
            return { success: false, error: "Portal not found" };
        }

        this.teamPortals.set(userId, {
            ...this.teamPortals.get(userId),
            ...portalData,
            updatedAt: new Date().toISOString()
        });
        return { success: true };
    }

    getPortal(userId) {
        return this.teamPortals.get(userId) || null;
    }

    getPortalUrl(userId) {
        const portal = this.teamPortals.get(userId);
        return portal ? portal.url : null;
    }
}

// Initialize the team portal manager
export const teamPortalManager = new TeamPortalManager();
