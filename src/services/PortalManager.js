

// Customer Portal Manager
export class PortalManager {
    constructor() {
        this.portals = new Map();
        this.loadFromStorage();
    }

    loadFromStorage() {
        try {
            const data = localStorage.getItem('franchify_portals');
            if (data) {
                const parsed = JSON.parse(data);
                // Convert array back to Map
                this.portals = new Map(parsed);
            }
        } catch (error) {
            console.error('Failed to load portals from storage:', error);
        }
    }

    saveToStorage() {
        try {
            // Convert Map to array for JSON serialization
            const data = JSON.stringify(Array.from(this.portals.entries()));
            localStorage.setItem('franchify_portals', data);
        } catch (error) {
            console.error('Failed to save portals to storage:', error);
        }
    }

    createPortal(userId, portalData) {
        this.portals.set(userId, {
            ...portalData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        this.saveToStorage();
        return { success: true };
    }

    updatePortal(userId, portalData) {
        if (!this.portals.has(userId)) {
            return { success: false, error: "Portal not found" };
        }

        this.portals.set(userId, {
            ...this.portals.get(userId),
            ...portalData,
            updatedAt: new Date().toISOString()
        });
        this.saveToStorage();
        return { success: true };
    }

    getPortal(userId) {
        return this.portals.get(userId) || null;
    }

    getPortalByUrl(url) {
        for (const [userId, portal] of this.portals.entries()) {
            if (portal.url === url) {
                return { userId, portal };
            }
        }
        return null;
    }

    getPortalUrl(userId) {
        const portal = this.portals.get(userId);
        return portal ? portal.url : null;
    }
}

// Initialize the portal manager
export const portalManager = new PortalManager();

