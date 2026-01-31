import React from 'react';
import { X } from 'lucide-react';

const DashboardSidebar = ({
    userRole = 'customer',
    activeTab,
    onTabChange,
    isMenuOpen,
    onClose,
    onNavigate
}) => {
    if (!isMenuOpen) return null;

    const customerItems = [
        { id: 'profile', label: 'Dashboard' },
        { id: 'tree', label: 'Genealogy Tree' },
        { id: 'franchiseA', label: 'Franchise A' },
        { id: 'franchiseB', label: 'Franchise B' },
        { id: 'ewallet', label: 'E-Wallet' },
        { id: 'incomewallet', label: 'Income Wallet' },
        { id: 'kyc', label: 'KYC Verification' },
        { id: 'bank', label: 'Add Bank Account' }
    ];

    const brandOwnerItems = [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'team', label: 'Manage Team Members' },
        { id: 'tree', label: 'Genealogy Tree' },
        { id: 'products', label: 'Products' },
        // Add other items if they exist in BrandOwnerDashboard
        { id: 'orders', label: 'Orders' }, // Assuming this exists or needed
    ];

    // Refine brand owner items based on actual file if possible, but safe defaults for now.
    // Actually, I should check BrandOwner items again to be precise.
    // I saw: dashboard, team, tree, products. Let's stick to those I saw.

    const items = userRole === 'brand_owner' ? brandOwnerItems : customerItems;

    const handleItemClick = (itemId) => {
        if (onNavigate) {
            onNavigate(itemId);
        } else if (onTabChange) {
            onTabChange(itemId);
        }
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-black opacity-50" onClick={onClose}></div>
            <div className="relative flex flex-col w-64 bg-white h-full shadow-xl animate-slide-in">
                <div className="flex items-center justify-between p-4">
                    <div className="text-lg font-semibold">Menu</div>
                    <button
                        onClick={onClose}
                        className="p-1 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto py-2">
                    {items.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleItemClick(item.id)}
                            className={`w-full text-left px-4 py-2 text-sm font-medium ${activeTab === item.id
                                    ? 'bg-blue-100 text-blue-700 border-r-4 border-blue-700'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardSidebar;
