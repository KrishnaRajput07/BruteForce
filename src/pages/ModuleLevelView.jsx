import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Flag, Layers, Trophy, ChevronRight, AlertCircle, Zap, Star, Flame } from 'lucide-react';
import LevelMap from '../components/LevelMap';
import BottomNav from '../components/BottomNav';
import { useUserProgress } from '../context/UserProgressContext';

const ModuleLevelView = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { getProgressByLanguage, getStats } = useUserProgress();

    // Persist Language/Module to LocalStorage to handle Refresh
    const [state, setState] = React.useState(() => {
        const saved = localStorage.getItem('last_viewed_module');
        const parsed = saved ? JSON.parse(saved) : null;
        return location.state || parsed || {};
    });

    React.useEffect(() => {
        if (state.module && state.language) {
            localStorage.setItem('last_viewed_module', JSON.stringify(state));
        }
    }, [state]);

    const { language, module } = state;
    const stats = getStats();

    // Get Realtime Progress
    const progressData = getProgressByLanguage(language || 'python');
    const moduleProgress = progressData?.moduleProgress || {};
    const moduleHistory = progressData?.moduleHistory || {};

    // Current Level in this Module (1-10)
    const currentSubLevel = moduleProgress[module] || 1;

    // Generate 10 Levels Protocol
    const levels = Array.from({ length: 10 }, (_, i) => {
        const levelNum = i + 1;
        let status = 'locked';

        // Determine Status based on currentSubLevel
        // If currentSubLevel is 10 and we finished it? context handles this?
        // Note: moduleProgress stores "current active level". So if it's 4, then 1,2,3 are done. 4 is unlocked.
        // If module is "completed" in roadmap, then all 10 are done?
        // Actually context sets moduleProgress[id] = 10 (max) when done?
        // Let's assume standard logic: 
        if (levelNum < currentSubLevel) status = 'completed';
        else if (levelNum === currentSubLevel) status = 'unlocked';

        // If the module itself is FULLY completed (in roadmap), all should be completed/unlocked?
        // But for granular review, we rely on levelNum.
        // Special Case: If currentSubLevel is 10 and we passed it, it might stay 10?
        // Context Logic: "If level < 10 increment. Else moduleFinished".
        // If moduleFinished, maybe we show 10 as completed?
        // Let's check history. If L10 has history, it is completed.
        if (moduleHistory[`${module}_L${levelNum}`]) {
            status = 'completed'; // Force complete if history exists (e.g. L10 done)
        }

        return {
            module: `Level ${levelNum}`, // Label
            originalModule: module, // Reference
            subLevel: levelNum,
            status: status,
            stars: moduleHistory[`${module}_L${levelNum}`]?.stars || 0
        };
    });

    const { scrollY } = useScroll();
    const bgY = useTransform(scrollY, [0, 500], [0, 200]);

    if (!module) {
        return <div className="p-10 text-white">Error: Module not found. <button onClick={() => navigate('/roadmap', { state: { language } })}>Back</button></div>;
    }

    const [showChoiceModal, setShowChoiceModal] = React.useState(null); // { levelData }

    const handleStartLevel = (levelData, isReview = false) => {
        if (isReview) {
            const history = moduleHistory[`${module}_L${levelData.subLevel}`];
            navigate('/test', {
                state: {
                    language,
                    mode: 'module-focus',
                    module: module,
                    subLevel: levelData.subLevel,
                    reviewMode: true,
                    savedQuestions: history?.questions || [],
                    savedAnswers: history?.userAnswers || {}
                }
            });
        } else {
            navigate('/test', {
                state: {
                    language,
                    mode: 'module-focus',
                    module: module,
                    subLevel: levelData.subLevel,
                    reviewMode: false
                }
            });
        }
        setShowChoiceModal(null);
    };

    const onLevelNodeClick = (levelData, isReviewRequest) => {
        if (isReviewRequest) {
            // If user clicked a completed level, show options
            setShowChoiceModal(levelData);
        } else {
            handleStartLevel(levelData, false);
        }
    }

    // Auto-Start Level Logic
    React.useEffect(() => {
        if (location.state?.autoStartNext) {
            const nextLevel = levels.find(l => l.status === 'unlocked');
            if (nextLevel) {
                const timer = setTimeout(() => {
                    handleStartLevel(nextLevel);
                }, 500);
                return () => clearTimeout(timer);
            }
        }
    }, [location.state?.autoStartNext, levels]);

    return (
        <div className="min-h-screen bg-background text-white relative overflow-hidden pb-24">
            {/* --- Parallax Background --- */}
            <motion.div style={{ y: bgY }} className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(124,58,237,0.1),transparent_70%)]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[100px] rounded-full" />
            </motion.div>

            {/* --- Header --- */}
            <div className="sticky top-0 z-50 px-6 py-6 bg-background/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between">
                <button onClick={() => navigate('/roadmap', { state: { language } })} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-center">
                    <h2 className="text-xs font-bold tracking-widest text-primary uppercase mb-1">
                        {language} Mastery
                    </h2>
                    <h1 className="text-xl font-black text-white uppercase tracking-tighter leading-none">
                        {module}
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 text-yellow-400">
                            <Star className="w-3 h-3 fill-current" />
                            <span className="text-xs font-bold">{progressData?.stars[module] || 0}</span>
                        </div>
                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Level {currentSubLevel}/10</div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-surface relative">
                        <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse" />
                        <Layers className="w-5 h-5 text-primary relative z-10" />
                    </div>
                </div>
            </div>

            {/* --- Level Map --- */}
            <div className="relative z-10 pt-10 pb-20">
                <div className="mb-12 text-center px-6">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                        {module}
                    </h2>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 mb-4">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span className="text-xs font-bold text-gray-300">Target: FAANG Level Mastery</span>
                    </div>
                    <p className="text-gray-300 text-sm font-medium max-w-xs mx-auto">
                        Complete all 10 levels to master this module and unlock the next chapter.
                    </p>
                </div>

                <LevelMap
                    modules={levels}
                    currentLevelIndex={currentSubLevel - 1}
                    language={language}
                    onStartModule={onLevelNodeClick}
                />

                <div className="flex flex-col items-center justify-center mt-10 opacity-50">
                    <Flag className="w-12 h-12 text-gray-600 mb-2" />
                    <span className="text-sm font-bold tracking-widest uppercase text-gray-700">Module Mastery</span>
                </div>
            </div>

            {/* --- Choice Modal (Review vs Retake) --- */}
            <AnimatePresence>
                {showChoiceModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-[#1a1a1a] border border-white/10 rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl"
                        >
                            <h2 className="text-2xl font-black mb-2 text-white uppercase italic">
                                {showChoiceModal.module}
                            </h2>
                            <p className="text-gray-400 mb-8 text-sm">
                                Level completed! Would you like to review your past answers or retake the test for practice?
                            </p>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => handleStartLevel(showChoiceModal, true)}
                                    className="w-full py-4 rounded-xl font-bold bg-primary text-black hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                                >
                                    <Trophy className="w-5 h-5" /> REVIEW PAST EXAM
                                </button>
                                <button
                                    onClick={() => handleStartLevel(showChoiceModal, false)}
                                    className="w-full py-4 rounded-xl font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                                >
                                    <Zap className="w-5 h-5 text-secondary" /> RETAKE FRESH TEST
                                </button>
                                <button
                                    onClick={() => setShowChoiceModal(null)}
                                    className="text-gray-500 font-bold text-sm mt-4 hover:text-white transition-colors"
                                >
                                    CANCEL
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Success Modal (Ported from Dashboard) --- */}
            <AnimatePresence>
                {location.state?.moduleCompleted !== undefined && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-[#1a1a1a] border border-white/10 rounded-[2rem] p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl shadow-primary/20"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />

                            <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                                {location.state?.moduleCompleted ? (
                                    <Trophy className="w-10 h-10 text-secondary drop-shadow-[0_0_15px_rgba(0,255,157,0.6)]" />
                                ) : (
                                    <AlertCircle className="w-10 h-10 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
                                )}
                                <div className={`absolute inset-0 ${location.state?.moduleCompleted ? 'bg-secondary/30' : 'bg-red-500/30'} blur-xl rounded-full animate-pulse`} />
                            </div>

                            <h2 className="text-3xl font-black mb-2 text-white">
                                {location.state?.moduleMastered ? "MODULE MASTERED!" :
                                    location.state?.moduleCompleted ? "LEVEL CLEARED!" : "RETRY NEEDED"}
                            </h2>
                            <div className="flex items-center justify-center gap-1 mb-4">
                                {[1, 2, 3].map((s) => (
                                    <Star
                                        key={s}
                                        className={`w-6 h-6 ${s <= (location.state?.result?.stars || 0) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-400 mb-6">
                                {location.state?.moduleMastered
                                    ? `You have officially mastered the ${location.state?.module} module!`
                                    : location.state?.moduleCompleted
                                        ? `You passed Level ${location.state?.subLevel} of ${location.state?.module} with ${location.state?.correctCount}/${location.state?.totalCount} (${location.state?.result?.score}%)!`
                                        : `Level ${location.state?.subLevel} was tough (${location.state?.correctCount}/${location.state?.totalCount}). Review concepts and try again!`
                                }
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => {
                                        // Pass cleared state to avoid modal loop
                                        navigate('/module-levels', {
                                            replace: true,
                                            state: {
                                                language,
                                                module,
                                                moduleCompleted: undefined,
                                                moduleMastered: undefined,
                                                retestNeeded: undefined
                                            }
                                        });
                                    }}
                                    className="px-6 py-4 rounded-xl font-bold bg-white/5 hover:bg-white/10 text-gray-300 transition-all"
                                >
                                    Dismiss
                                </button>

                                <button
                                    onClick={() => {
                                        if (location.state?.moduleMastered) {
                                            navigate('/roadmap', { state: { language, autoStartNext: true } });
                                        } else {
                                            // Start next level immediately or re-start current
                                            const subLvl = location.state?.moduleCompleted ? location.state.subLevel + 1 : location.state.subLevel;
                                            handleStartLevel({ subLevel: Math.min(10, subLvl) });
                                        }
                                    }}
                                    className="px-6 py-4 rounded-xl font-black bg-primary text-black hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
                                >
                                    {location.state?.moduleMastered ? 'NEXT CHAPTER' :
                                        location.state?.moduleCompleted ? 'NEXT LEVEL' : 'RETRY'} <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <BottomNav />
        </div>
    );
};

export default ModuleLevelView;
