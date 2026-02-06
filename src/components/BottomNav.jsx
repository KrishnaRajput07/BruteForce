import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Map, BarChart3, User, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const tabs = [
        { id: 'home', label: 'Home', icon: Home, path: '/dashboard' },
        { id: 'map', label: 'Map', icon: Map, path: '/roadmap' },
        { id: 'notes', label: 'Notes', icon: BookOpen, path: '/notes' }, // Replaced Stats with Notes
        { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
    ];

    return (
        // Added 'bottom-4' and 'mx-4 rounded-2xl' to move it up and make it float slightly
        <nav className="fixed bottom-4 left-4 right-4 bg-surface/95 backdrop-blur-xl border border-white/10 z-50 md:hidden rounded-2xl shadow-2xl shadow-black/50">
            <div className="flex items-center justify-around px-2 py-3">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = location.pathname === tab.path;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => navigate(tab.path)}
                            className="relative flex flex-col items-center gap-1 py-1 px-2 min-w-[60px]"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-primary/20 rounded-xl"
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                            <Icon
                                className={`w-5 h-5 relative z-10 transition-colors ${isActive ? 'text-primary' : 'text-gray-500'
                                    }`}
                            />
                            <span
                                className={`text-[10px] font-bold relative z-10 transition-colors ${isActive ? 'text-primary' : 'text-gray-500'
                                    }`}
                            >
                                {tab.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
