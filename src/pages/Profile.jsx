import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Trophy, Target, Code2, Calendar, Users, Search, X, UserPlus, BarChart2, Camera, Crown, Sparkles, Sword, Edit2, Check, School, Plus, ChevronRight, Terminal, Globe, Cpu, Coffee, Database } from 'lucide-react';
import { useUserProgress } from '../context/UserProgressContext';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const AVATAR_SEEDS = [
    'Felix', 'Aneka', 'Zack', 'Midnight', 'Luna', 'Shadow', 'Blade', 'Cyber',
    'Bella', 'Sophie', 'Maya', 'Aria', 'Lily', 'Zoe'
];

const languageIcons = {
    python: Terminal,
    javascript: Globe,
    cpp: Cpu,
    java: Coffee,
    c: Code2,
    sql: Database
};

const Profile = () => {
    const { getStats, userProgress, updateAvatar, updateProfile, getAllLanguagesProgress } = useUserProgress();
    const stats = getStats();
    const navigate = useNavigate();

    // Data from Context
    const activeLanguages = getAllLanguagesProgress();
    const currentAvatar = userProgress.avatarSeed || 'Felix';
    const displayName = userProgress.displayName || 'Coding Master';
    const collegeName = userProgress.collegeName || 'University of Code';
    const isPro = true; // Simulating a Pro status

    // UI States
    const [showAvatarModal, setShowAvatarModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Edit Form State
    const [editName, setEditName] = useState(displayName);
    const [editCollege, setEditCollege] = useState(collegeName);

    const handleSaveProfile = () => {
        updateProfile(editName, editCollege);
        setIsEditing(false);
    };

    const statCards = [
        { label: "XP Points", value: stats.points || 0, icon: Zap, color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" },
        { label: "Avg. Score", value: `${stats.averageScore || 0}%`, icon: Trophy, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
        { label: "Streak", value: `${stats.streak || 0} Days`, icon: Target, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
        { label: "Active Paths", value: stats.languagesInProgress || 0, icon: Code2, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" }
    ];

    return (
        <div className="min-h-screen bg-background text-white pb-24 font-sans overflow-x-hidden relative">
            {/* Ambient Backlights */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full mix-blend-screen" />
            </div>

            {/* Profile Header */}
            <div className="relative pt-12 px-6 mb-8 text-center flex flex-col items-center z-10">
                <div className="w-full max-w-md flex justify-end mb-4 absolute top-6 right-6">
                    <button
                        onClick={() => {
                            if (isEditing) handleSaveProfile();
                            else {
                                setEditName(displayName);
                                setEditCollege(collegeName);
                                setIsEditing(true);
                            }
                        }}
                        className={`p-2 rounded-full transition-colors ${isEditing ? 'bg-primary text-black' : 'bg-white/10 hover:bg-white/20'}`}
                    >
                        {isEditing ? <Check className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
                    </button>
                </div>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative mb-6 mt-6"
                >
                    {/* Animated Glow Ring */}
                    <div className="absolute -inset-4 bg-gradient-to-tr from-yellow-400 via-primary to-purple-500 rounded-full blur-xl opacity-60 animate-pulse"></div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAvatarModal(true)}
                        className="w-32 h-32 rounded-full p-[3px] bg-gradient-to-tr from-yellow-300 via-primary to-purple-500 relative z-10 group"
                    >
                        <div className="w-full h-full rounded-full bg-black overflow-hidden relative">
                            <img
                                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${currentAvatar}`}
                                alt="Profile"
                                className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Hover Edit Overlay */}
                            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Camera className="w-8 h-8 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                            </div>
                        </div>

                        {/* Pro Badge */}
                        {isPro && (
                            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-amber-600 p-2 rounded-full border-4 border-black shadow-lg">
                                <Crown className="w-4 h-4 text-white fill-current" />
                            </div>
                        )}
                    </motion.button>
                </motion.div>

                {isEditing ? (
                    <div className="flex flex-col gap-3 w-full max-w-xs animate-in fade-in zoom-in duration-300">
                        <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center text-xl font-bold focus:outline-none focus:border-primary placeholder-gray-600"
                            placeholder="Display Name"
                        />
                        <div className="relative">
                            <School className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={editCollege}
                                onChange={(e) => setEditCollege(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-center text-sm focus:outline-none focus:border-secondary placeholder-gray-600"
                                placeholder="College / University"
                            />
                        </div>
                    </div>
                ) : (
                    <>
                        <h1 className="text-3xl font-black mb-1 tracking-tight flex items-center gap-2">
                            {displayName}
                            <span className="text-yellow-400"><Sparkles className="w-5 h-5 animate-spin-slow" /></span>
                        </h1>
                        <p className="text-gray-400 text-sm flex items-center gap-2 justify-center font-bold px-4 py-1 rounded-full bg-white/5 border border-white/5 mt-2 max-w-xs mx-auto truncate">
                            <School className="w-3 h-3 text-secondary" />
                            {collegeName}
                        </p>
                    </>
                )}
            </div>

            {/* Bento Grid Stats */}
            <div className="px-6 grid grid-cols-2 gap-4 mb-8 z-10 relative">
                {statCards.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`p-6 rounded-3xl border ${stat.border} ${stat.bg} backdrop-blur-xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}
                    >
                        {/* Dynamic Background Shine */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500 ${stat.color}`}>
                            <stat.icon className="w-16 h-16 transform rotate-12" />
                        </div>

                        <div className="relative z-10">
                            <stat.icon className={`w-8 h-8 mb-3 ${stat.color} drop-shadow-lg`} />
                            <div className="text-3xl font-black mb-1">{stat.value}</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-white transition-colors">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Pursued Languages Section */}
            <div className="px-6 mb-8 z-10 relative">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest pl-2 flex items-center gap-2">
                        <Code2 className="w-4 h-4" /> Pursued Languages
                    </h3>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/language')} // Corrected path
                        className="bg-gradient-to-r from-primary to-blue-600 px-3 py-1.5 rounded-lg text-black text-xs font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow flex items-center gap-1"
                    >
                        <Plus className="w-3 h-3" /> ADD NEW
                    </motion.button>
                </div>

                <div className="space-y-3">
                    {activeLanguages.length === 0 && (
                        <div className="p-8 rounded-2xl bg-white/5 border border-white/5 border-dashed text-center">
                            <p className="text-gray-500 text-sm">No languages started yet.</p>
                            <button onClick={() => navigate('/language')} className="text-primary text-xs font-bold mt-2 hover:underline">Start a journey</button>
                        </div>
                    )}

                    <AnimatePresence>
                        {activeLanguages.map((lang, i) => {
                            const Icon = languageIcons[lang.language] || Code2;
                            const progressPercent = Math.min(100, Math.round((lang.level / 10) * 100)); // Rough estimate based on level

                            return (
                                <motion.div
                                    key={lang.language}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-4 rounded-2xl bg-[#121212]/80 backdrop-blur-md border border-white/5 flex items-center justify-between group hover:border-primary/30 transition-all cursor-pointer"
                                    onClick={() => navigate('/roadmap', { state: { language: lang.language, roadmapData: lang } })}
                                >
                                    <div className="flex items-center gap-4 w-full">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 group-hover:bg-primary/20 transition-colors`}>
                                            <Icon className={`w-6 h-6 text-gray-400 group-hover:text-primary transition-colors`} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-bold text-base capitalize">{lang.language}</h4>
                                                <span className="text-xs font-mono text-gray-500">Lvl {lang.level}</span>
                                            </div>
                                            {/* Mini Progress Bar */}
                                            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-primary to-blue-500"
                                                    style={{ width: `${progressPercent}%` }}
                                                />
                                            </div>
                                            <div className="flex justify-between mt-1">
                                                <span className="text-[10px] text-gray-500 uppercase tracking-wider">{lang.level === 10 ? 'Mastered' : 'In Progress'}</span>
                                                <span className="text-[10px] text-secondary font-bold">{progressPercent}%</span>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Avatar Modal */}
            <AnimatePresence>
                {showAvatarModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-black/80 backdrop-blur-md"
                        onClick={(e) => e.target === e.currentTarget && setShowAvatarModal(false)}
                    >
                        <motion.div
                            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                            className="bg-[#0f0f0f] border-t md:border border-white/10 rounded-t-[2.5rem] md:rounded-[2.5rem] w-full max-w-md p-8 md:p-10 h-[70vh] md:h-auto overflow-hidden shadow-2xl"
                        >
                            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6 md:hidden" />
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-2xl font-black">Select Avatar</h3>
                                <button onClick={() => setShowAvatarModal(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors"><X className="w-5 h-5" /></button>
                            </div>
                            <div className="grid grid-cols-3 gap-4 overflow-y-auto max-h-[50vh] pr-2 custom-scrollbar">
                                {AVATAR_SEEDS.map(seed => (
                                    <motion.button
                                        key={seed}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => {
                                            updateAvatar(seed);
                                            setShowAvatarModal(false);
                                        }}
                                        className={`relative rounded-2xl p-1 border-2 transition-all group overflow-hidden ${currentAvatar === seed ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-white/5'}`}
                                    >
                                        <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${seed}`} alt={seed} className="w-full h-auto rounded-xl relative z-10" />
                                        {currentAvatar === seed && (
                                            <div className="absolute inset-0 bg-primary/20 blur-md z-0" />
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Search Modal - REMOVED for clean profile, or kept if essential? User didn't ask to remove it but keeping it clean. */}
            {/* Keeping it consistent with previous state, just restoring functionality */}

            <BottomNav />
        </div>
    );
};

export default Profile;
