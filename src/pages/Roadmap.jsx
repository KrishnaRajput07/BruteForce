import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Flag, Layers, Map as MapIcon, RotateCcw } from 'lucide-react';
import LevelMap from '../components/LevelMap';
import BottomNav from '../components/BottomNav';
import { useUserProgress } from '../context/UserProgressContext';

// Import Static Syllabuses
import { PYTHON_SYLLABUS } from '../data/pySyllabus';
import { JAVA_SYLLABUS } from '../data/javaSyllabus';
import { CPP_SYLLABUS } from '../data/cppSyllabus';
import { C_SYLLABUS } from '../data/cSyllabus';
import { JAVASCRIPT_SYLLABUS } from '../data/javascriptSyllabus';
import { MYSQL_SYLLABUS } from '../data/mysqlSyllabus';

const syllabusMap = {
    python: PYTHON_SYLLABUS,
    java: JAVA_SYLLABUS,
    cpp: CPP_SYLLABUS,
    "c++": CPP_SYLLABUS, // Handle variations
    c: C_SYLLABUS,
    javascript: JAVASCRIPT_SYLLABUS,
    js: JAVASCRIPT_SYLLABUS,
    mysql: MYSQL_SYLLABUS,
    sql: MYSQL_SYLLABUS
};

const Roadmap = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { getProgressByLanguage, getAllLanguagesProgress } = useUserProgress();

    // 1. Resolve Active Language & Progress
    let { roadmapData: initialRoadmap, language: initialLang } = location.state || {};

    // Fallback if no state
    if (!initialRoadmap && !initialLang) {
        // 1. Try LocalStorage
        const savedLang = localStorage.getItem('bruteforce_last_lang');
        if (savedLang) {
            initialLang = savedLang;
        } else {
            // 2. Try Context History
            const all = getAllLanguagesProgress();
            if (all.length > 0) {
                initialLang = all[0].language;
                initialRoadmap = all[0];
            } else {
                // 3. Default
                initialLang = 'python';
            }
        }
    }

    const language = initialLang || 'python';

    // Save to LocalStorage for persistence
    useEffect(() => {
        if (language) {
            localStorage.setItem('bruteforce_last_lang', language);
        }
    }, [language]);
    // Progress Data from Context (Dynamic)
    const progressData = getProgressByLanguage(language) || initialRoadmap;

    // Static Syllabus Data (Structure)
    const syllabus = syllabusMap[language] || PYTHON_SYLLABUS; // Fallback to python if missing

    const [selectedModule, setSelectedModule] = useState(null);

    const { scrollY } = useScroll();
    const bgY = useTransform(scrollY, [0, 500], [0, 200]);

    useEffect(() => {
        if (!progressData && !language) {
            navigate('/language');
        }
    }, [progressData, language, navigate]);

    // --- DATA TRANSFORMATION ---
    // We need to merge Static (Structure) + Dynamic (Status)

    // A. High Level Modules Nodes
    const moduleNodes = syllabus.map((mod, index) => {
        // Find status from progressData
        // progressData.roadmap is the list of modules with status 'locked', 'unlocked', 'completed'
        // But our new progress logic might be different. 
        // Existing logic: roadmap is array of { module: "Name", status: "..." }

        const dynamicMod = progressData?.roadmap?.find(m => m.module === mod.module);

        // Default to locked if not found in progress (unless index 0)
        let status = dynamicMod?.status || (index === 0 ? 'unlocked' : 'locked');

        // Override: If we have moduleProgress for this module, it's at least 'current' (unlocked)
        if (progressData?.moduleProgress?.[mod.module]) {
            status = 'unlocked';
            // Check if fully complete? (Level 10 reached)
            // if (progressData.moduleProgress[mod.module] >= 10) status = 'completed'; // handled in context
        }

        // If it's completed in 'completedModules' array
        if (progressData?.completedModules?.includes(mod.module)) {
            status = 'completed';
        }

        return {
            ...mod,
            status,
            stars: progressData?.stars?.[mod.module] || 0
        };
    });

    // B. Level Nodes (For Selected Module)
    const getLevelNodes = (module) => {
        if (!module || !module.levels) return [];

        // Get current level from progress
        // e.g. 1 means we are on Level 1. 
        // So Level 1 is 'unlocked' (current). 
        // Levels < 1 are 'completed'.
        // Levels > 1 are 'locked'.

        const currentLevelNum = progressData?.moduleProgress?.[module.module] || 1;
        const isModuleComplete = progressData?.completedModules?.includes(module.module);

        return module.levels.map(lvl => {
            let status = 'locked';

            if (isModuleComplete) {
                status = 'completed';
            } else {
                if (lvl.level < currentLevelNum) status = 'completed';
                else if (lvl.level === currentLevelNum) status = 'unlocked'; // This makes it blink as "Next"
                else status = 'locked';
            }

            return {
                ...lvl, // has title, topics
                module: `${lvl.level}. ${lvl.title}`, // LevelMap expects .module for label
                status,
                stars: 0 // We could track stars per level if we want
            };
        });
    };

    // --- HANDLERS ---

    const handleNodeClick = (node, isReview) => {
        if (selectedModule) {
            // We are Clicking a LEVEL
            // Start the Level
            navigate('/module-levels', { // We probably need a specific 'Level' runner now, or reuse existing
                state: {
                    language,
                    module: selectedModule.module, // Parent Module
                    subLevel: node.level,          // 1-9
                    isReview
                }
            });
        } else {
            // We are Clicking a MODULE
            // Drill down into levels
            setSelectedModule(node);
        }
    };

    const handleBackToModules = () => {
        setSelectedModule(null);
    };

    // Auto-Start Logic (from Dashboard)
    useEffect(() => {
        if (location.state?.autoStartNext && !selectedModule) {
            // Find active module
            const nextMod = moduleNodes.find(m => m.status === 'unlocked' && m.status !== 'completed');
            if (nextMod) {
                setSelectedModule(nextMod);
                // Optionally auto-scroll or something?
            }
        }
    }, [location.state, selectedModule]);

    if (!syllabus) return <div className="text-white text-center pt-20">Loading Syllabus...</div>;

    const currentNodes = selectedModule ? getLevelNodes(selectedModule) : moduleNodes;
    const activeLevelTitle = selectedModule
        ? `Levels: ${selectedModule.module}`
        : `Map: ${language} World`;

    // Calculate score for Header
    const score = progressData?.score || 0;

    return (
        <div className="min-h-screen bg-background text-white relative overflow-hidden pb-24">

            {/* --- Parallax Background --- */}
            <motion.div style={{ y: bgY }} className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-primary/10 blur-[150px] rounded-full" />
                <div className="absolute top-[40%] left-[-20%] w-[70vw] h-[70vw] bg-secondary/5 blur-[180px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[10%] w-[50vw] h-[50vw] bg-primary/10 blur-[130px] rounded-full" />
            </motion.div>

            {/* --- Header --- */}
            <div className="sticky top-0 z-50 px-6 py-6 bg-background/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between">
                <button
                    onClick={() => selectedModule ? handleBackToModules() : navigate('/dashboard')}
                    className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                >
                    <ChevronLeft className="w-6 h-6" />
                    {selectedModule && <span className="text-xs font-bold uppercase">Back</span>}
                </button>

                <div className="text-center">
                    <h2 className="text-base font-bold tracking-wider text-premium-gradient uppercase">
                        {selectedModule ? "Module Detail" : `${language} Journey`}
                    </h2>
                </div>

                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-surface">
                    <span className="text-xs font-black text-secondary">{score}%</span>
                </div>
            </div>

            {/* --- Main Content --- */}
            <div className="relative z-10 pt-10 pb-20">
                <div className="mb-10 text-center px-6">
                    <motion.div
                        key={selectedModule ? "lvl" : "mod"}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {selectedModule ? (
                            <div className="flex flex-col items-center">
                                <div className="text-secondary text-xs font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                                    <Layers className="w-4 h-4" /> 9-Step Mastery
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter text-white drop-shadow-xl max-w-2xl">
                                    {selectedModule.module}
                                </h1>
                                <p className="text-gray-400 text-sm max-w-sm mx-auto">
                                    {selectedModule.description}
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <div className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                                    <MapIcon className="w-4 h-4" /> World Map
                                </div>
                                <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                                    CHOOSE PATH
                                </h1>
                                <p className="text-gray-300 text-sm font-medium max-w-sm mx-auto">
                                    Select a domain to conquer.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* --- Map Renderer --- */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedModule ? `module-${selectedModule.id}` : "main-map"}
                        initial={{ opacity: 0, x: selectedModule ? 50 : -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: selectedModule ? 50 : -50 }} // Slide opposite way
                        transition={{ duration: 0.4, ease: "anticipate" }}
                    >
                        <LevelMap
                            modules={currentNodes}
                            language={language}
                            onStartModule={handleNodeClick}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* --- Footer Decoration --- */}
                <div className="flex flex-col items-center justify-center mt-20 opacity-30">
                    <Flag className="w-12 h-12 text-gray-600 mb-2" />
                    <span className="text-sm font-bold tracking-widest uppercase text-gray-700">
                        {selectedModule ? "Complete all levels" : "Mastery Awaits"}
                    </span>
                </div>
            </div>

            <BottomNav />
        </div>
    );
};

export default Roadmap;
