import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dumbbell, User, LayoutDashboard, TrendingUp, Flame, Settings } from 'lucide-react';
import InstallPrompt from './InstallPrompt';

const Layout = ({ children }) => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'text-primary' : 'text-gray-400 hover:text-white';

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
            <nav className="bg-gray-800 border-b border-gray-700 p-4 sticky top-0 z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold flex items-center gap-2 text-primary">
                        <Dumbbell className="w-6 h-6" />
                        <span>CrossFit Tracker</span>
                    </Link>
                    <div className="flex gap-6">
                        <Link to="/" className={`flex flex-col items-center text-xs ${isActive('/')}`}>
                            <LayoutDashboard className="w-5 h-5 mb-1" />
                            Dashboard
                        </Link>
                        <Link to="/tracker" className={`flex flex-col items-center text-xs ${isActive('/tracker')}`}>
                            <TrendingUp className="w-5 h-5 mb-1" />
                            Strength
                        </Link>
                        <Link to="/wod" className={`flex flex-col items-center text-xs ${isActive('/wod')}`}>
                            <Flame className="w-5 h-5 mb-1" />
                            WODs
                        </Link>
                        <Link to="/profile" className={`flex flex-col items-center text-xs ${isActive('/profile')}`}>
                            <User className="w-5 h-5 mb-1" />
                            Profile
                        </Link>
                        <Link to="/settings" className={`flex flex-col items-center text-xs ${isActive('/settings')}`}>
                            <Settings className="w-5 h-5 mb-1" />
                            Settings
                        </Link>
                    </div>
                </div>
            </nav>
            <main className="container mx-auto p-4 flex-grow">
                {children}
            </main>
            <InstallPrompt />
        </div>
    );
};

export default Layout;
