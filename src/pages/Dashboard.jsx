import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
    Zap, Trophy, Target, TrendingUp, ChevronRight, Code2,
    Terminal, Cpu, Database, Globe, Coffee, Star, Play, Flame,
    Activity, Shield, AlertCircle
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { useUserProgress } from '../context/UserProgressContext';
import BottomNav from '../components/BottomNav';

const languageIcons = {
    python: Terminal,
    javascript: Globe,
    cpp: Cpu,
    java: Coffee,
    c: Code2,
    sql: Database
};

const greetings = [
    { text: "Hello", lang: "English" },
    { text: "Hola", lang: "Spanish" },
    { text: "Namaste", lang: "Hindi" },
    { text: "Bonjour", lang: "French" },
    { text: "Konnichiwa", lang: "Japanese" },
    { text: "Ciao", lang: "Italian" }
];

const Dashboard = () => {
    const navigate = useNavigate();
    const { getStats, getAllLanguagesProgress } = useUserProgress();
    const stats = getStats();
    const languagesProgress = getAllLanguagesProgress();
    const recentLanguage = languagesProgress.length > 0 ? languagesProgress[0] : null;

    // Greeting Animation State
    const [greetingIndex, setGreetingIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setGreetingIndex((prev) => (prev + 1) % greetings.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    // Real Data from Context
    const { userProgress } = useUserProgress();
    const currentAvatar = userProgress.avatarSeed || 'Felix';

    // Transform Activity Log for Chart - MEMOIZED
    const chartData = React.useMemo(() => {
        if (stats.activityLog && stats.activityLog.length > 0) {
            // Map real log to chart format
            // We want last 7 days. If missing, fill with 0.
            const result = [];
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const today = new Date();

            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(today.getDate() - i);
                const dateStr = d.toISOString().split('T')[0];
                const dayName = days[d.getDay()];

                const log = stats.activityLog.find(l => l.date === dateStr);
                result.push({ day: dayName, xp: log ? log.xp : 0 });
            }
            return result;
        } else {
            // Empty state or default empty graph
            return [
                { day: 'Mon', xp: 0 }, { day: 'Tue', xp: 0 }, { day: 'Wed', xp: 0 },
                { day: 'Thu', xp: 0 }, { day: 'Fri', xp: 0 }, { day: 'Sat', xp: 0 }, { day: 'Sun', xp: 0 }
            ];
        }
    }, [stats.activityLog]);

    // Keep skillData mock for now as we don't have granular skill tracking yet
    const [skillData] = useState([
        { subject: 'Algorithms', A: 80, fullMark: 100 },
        { subject: 'System Design', A: 65, fullMark: 100 },
        { subject: 'Coding', A: 90, fullMark: 100 },
        { subject: 'Debugging', A: 75, fullMark: 100 },
        { subject: 'Database', A: 60, fullMark: 100 },
        { subject: 'Security', A: 70, fullMark: 100 },
    ]);

    // Parallax
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 300], [0, 100]);
    const y2 = useTransform(scrollY, [0, 300], [0, -50]);

    return (
        <div className="min-h-screen bg-background text-white pb-24 font-sans selection:bg-primary/30 overflow-hidden">
            {/* --- Ambient Background --- */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div style={{ y: y1 }} className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full opacity-60" />
                {/* User requested slight green effect blending */}
                <motion.div style={{ y: y2 }} className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 blur-[180px] rounded-full opacity-50" />
            </div>

            {/* --- Header Section --- */}
            <div className="relative pt-8 px-6 mb-8">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex-1 min-w-0">
                        <div className="h-16 relative flex items-center">
                            <AnimatePresence mode="wait">
                                <motion.h1
                                    key={greetingIndex}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-400 italic tracking-tighter truncate w-full"
                                    style={{ fontFamily: '"Outfit", sans-serif' }}
                                >
                                    {greetings[greetingIndex]?.text || "Hello"}
                                </motion.h1>
                            </AnimatePresence>
                        </div>
                        <p className="text-secondary/80 font-bold tracking-widest text-sm uppercase mt-2">
                            Welcome Back, Coder
                        </p>
                    </div>
                    {/* Profile Option */}
                    <button
                        onClick={() => navigate('/profile')}
                        className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center relative group overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-secondary/20 blur-md group-hover:bg-secondary/40 transition-colors" />
                        <img
                            src={`https://api.dicebear.com/7.x/notionists/svg?seed=${currentAvatar || 'Felix'}`}
                            alt="Profile"
                            className="w-full h-full object-cover p-1 rounded-full relative z-10"
                        />
                    </button>
                </div>

                {/* --- Hero / Primary Action --- */}
                {recentLanguage ? (
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => navigate('/roadmap', {
                            state: {
                                roadmapData: { ...recentLanguage, summary: `Continue your ${recentLanguage.language} mastery` },
                                language: recentLanguage.language,
                                autoStartNext: true // <--- Direct to Level View
                            }
                        })}
                        className="relative w-full aspect-[2/1] md:aspect-[3/1] rounded-[2.5rem] overflow-hidden bg-surface border border-white/10 group cursor-pointer shadow-2xl shadow-primary/5 mb-8"
                    >
                        {/* Dynamic Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-black z-0 opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary border border-secondary/20 flex items-center gap-1">
                                    <Activity className="w-3 h-3" />
                                    RESUME
                                </span>
                                <span className="text-white/60 text-xs font-bold tracking-wider uppercase">Level {recentLanguage?.level || 1}</span>
                            </div>

                            <h2 className="text-3xl md:text-7xl font-black text-white leading-none uppercase mb-2 tracking-tighter break-words">
                                {recentLanguage?.language || 'Continuining...'}
                            </h2>
                            <p className="text-white/70 font-medium text-lg max-w-sm line-clamp-1 mb-6">
                                Mastering Algorithms & Structures
                            </p>

                            <button className="bg-white text-black font-black px-8 py-4 rounded-full flex items-center gap-3 hover:gap-5 transition-all w-fit shadow-xl group-hover:shadow-2xl">
                                CONTINUE <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        onClick={() => navigate('/language')}
                        className="relative w-full aspect-[2/1] rounded-[2.5rem] bg-gradient-to-br from-surface to-black border border-white/5 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary/50 transition-all mb-8 shadow-xl"
                    >
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                            <Play className="w-6 h-6 text-white ml-1" />
                        </div>
                        <h2 className="text-2xl font-bold">Start Journey</h2>
                        <p className="text-gray-400">Select a language to begin</p>
                    </motion.div>
                )}

                {/* --- Charts Section (Populate Slowly) --- */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {/* Activity Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-surface/30 border border-white/5 rounded-[2rem] p-6 backdrop-blur-sm"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-secondary" />
                                Weekly Activity
                            </h3>
                            <span className="text-xs text-green-400 font-mono">+12% vs last week</span>
                        </div>
                        <div className="h-[200px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#00ff9d" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '12px' }}
                                        itemStyle={{ color: '#00ff9d' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="xp"
                                        stroke="#00ff9d"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorXp)"
                                        animationDuration={2000}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Skills Radar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-surface/30 border border-white/5 rounded-[2rem] p-6 backdrop-blur-sm"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold flex items-center gap-2">
                                <Shield className="w-5 h-5 text-primary" />
                                Skill Analysis
                            </h3>
                        </div>
                        <div className="h-[220px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}>
                                    <PolarGrid gridType="circle" stroke="rgba(255,255,255,0.1)" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10, fontWeight: 600 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name="Skills"
                                        dataKey="A"
                                        stroke="#7c3aed"
                                        strokeWidth={3}
                                        fill="#7c3aed"
                                        fillOpacity={0.4}
                                        animationDuration={2000}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* --- Success Modal (Module Completion) --- */}
            <AnimatePresence>
                {location.state?.moduleCompleted && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-[#1a1a1a] border border-white/10 rounded-[2rem] p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl shadow-primary/20"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />

                            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                                <Trophy className="w-10 h-10 text-primary drop-shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
                                <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full animate-pulse" />
                            </div>

                            <h2 className="text-3xl font-black mb-2 text-white">
                                {location.state?.moduleMastered ? "MODULE MASTERED!" : "LEVEL CLEARED!"}
                            </h2>
                            <p className="text-gray-400 mb-6">
                                {location.state?.moduleMastered
                                    ? `You have officially mastered the ${location.state?.module} module!`
                                    : `You passed Level ${location.state?.subLevel} of ${location.state?.module} with ${location.state?.result?.score}%!`
                                }
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => {
                                        navigate('/dashboard', { replace: true, state: {} });
                                        window.location.reload();
                                    }}
                                    className="px-6 py-4 rounded-xl font-bold bg-white/5 hover:bg-white/10 text-gray-300 transition-all"
                                >
                                    Dashboard
                                </button>

                                <button
                                    onClick={() => {
                                        if (location.state?.moduleMastered) {
                                            // Go to ROADMAP for next module
                                            navigate('/roadmap', {
                                                state: {
                                                    language: location.state?.language,
                                                    autoStartNext: true
                                                }
                                            });
                                        } else {
                                            // Go to MODULE VIEW for next level
                                            navigate('/module-levels', {
                                                state: {
                                                    language: location.state?.language,
                                                    module: location.state?.module,
                                                    autoStartNext: true
                                                }
                                            });
                                        }
                                    }}
                                    className="px-6 py-4 rounded-xl font-black bg-primary text-black hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
                                >
                                    NEXT {location.state?.moduleMastered ? 'CHAPTER' : 'LEVEL'} <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Other Languages List (Compact) --- */}
            {languagesProgress.length > 1 && (
                <div className="px-6 mb-8">
                    <h3 className="text-xs font-bold mb-4 text-gray-500 uppercase tracking-widest pl-2">Other Paths</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {languagesProgress.slice(1).map((lang, idx) => {
                            const Icon = languageIcons[lang.language] || Code2;
                            return (
                                <motion.div
                                    key={lang.language}
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-center gap-3 p-4 bg-surface/50 border border-white/5 rounded-2xl cursor-pointer hover:bg-white/5 transition-colors"
                                    onClick={() => navigate('/roadmap', { state: { roadmapData: lang, language: lang.language } })}
                                >
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                        <Icon className="w-4 h-4 text-gray-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold capitalize text-sm">{lang?.language || 'Unknown'}</h4>
                                        <div className="text-[10px] text-gray-500 font-bold uppercase">{lang?.level ? `Level ${lang.level}` : 'Start'}</div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* --- Stats Summary ("Downside") --- */}
            <div className="px-6 mb-8">
                <h3 className="text-xs font-bold mb-4 text-gray-500 uppercase tracking-widest pl-2">Your Progress</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface/30 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-amber-400/10 flex items-center justify-center text-amber-400">
                            <Zap className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xl font-black text-white">{stats.points || 0}</div>
                            <div className="text-[10px] text-gray-500 font-bold uppercase">XP Points</div>
                        </div>
                    </div>
                    <div className="bg-surface/30 border border-white/5 rounded-2xl p-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-red-400/10 flex items-center justify-center text-red-400">
                            <Flame className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="text-xl font-black text-white">{stats.streak || 0}</div>
                            <div className="text-[10px] text-gray-500 font-bold uppercase">Day Streak</div>
                        </div>
                    </div>
                </div>
            </div>

            <BottomNav />

            {/* Modal Removed as per user request */}
        </div>
    );
};

export default Dashboard;
