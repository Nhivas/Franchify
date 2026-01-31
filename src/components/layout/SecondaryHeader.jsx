import React from 'react';
import { Menu, X } from 'lucide-react';

const SecondaryHeader = ({ user, isMenuOpen, onMenuClick }) => {
    return (
        <div className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-8xl mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onMenuClick}
                            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        <div className="flex items-center space-x-4">
                            <div className="text-1xl text-gray-600">
                                Welcome, <span className="font-semibold">{user?.name || 'User'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecondaryHeader;
