import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const UserProgressContext = createContext();

export function useUserProgress() {
    return useContext(UserProgressContext);
}

export function UserProgressProvider({ children }) {
    const { currentUser } = useAuth();
    const [userProgress, setUserProgress] = useState({
        languages: {},
        totalTests: 0,
        lastActivity: null,
        achievements: [],
        avatarSeed: 'Felix',
        displayName: 'Coding Master',
        collegeName: 'University of Code',
        points: 0,
        streak: 0,
        activityLog: []
    });

    // 1. Load progress when user changes
    useEffect(() => {
        const loadProgress = async () => {
            if (!currentUser) {
                setUserProgress({
                    languages: {},
                    totalTests: 0,
                    lastActivity: null,
                    achievements: []
                });
                return;
            }

            // Try localStorage first for speed
            const localSaved = localStorage.getItem(`bruteforce_progress_${currentUser.uid}`);
            if (localSaved) {
                setUserProgress(JSON.parse(localSaved));
            }

            // Then try Firestore for the latest truth
            try {
                const docRef = doc(db, "users", currentUser.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const cloudData = docSnap.data().progress;
                    if (cloudData) {
                        setUserProgress(cloudData);
                        // Update local cache
                        localStorage.setItem(`bruteforce_progress_${currentUser.uid}`, JSON.stringify(cloudData));
                    }
                }
            } catch (error) {
                console.warn("Firestore access restricted - defaulting to local mode:", error.code);
                // Fallback: If cloud fails, ensure we keep using local data if available
                if (localSaved) {
                    setUserProgress(JSON.parse(localSaved));
                }
            }
        };

        loadProgress();
    }, [currentUser]);

    // 2. Sync to localStorage and Firestore whenever progress changes
    useEffect(() => {
        if (!currentUser || !userProgress.lastActivity) return;

        // Local Sync
        localStorage.setItem(`bruteforce_progress_${currentUser.uid}`, JSON.stringify(userProgress));

        // Cloud Sync (Debounced or background)
        const syncToCloud = async () => {
            try {
                await setDoc(doc(db, "users", currentUser.uid), {
                    progress: userProgress,
                    lastUpdated: new Date().toISOString()
                }, { merge: true });
            } catch (error) {
                // Silent fail for permissions to avoid console noise, just warn once
                if (error.code !== 'permission-denied') {
                    console.warn("Cloud sync failed:", error);
                }
            }
        }
        const timer = setTimeout(syncToCloud, 2000); // 2s debounce for cloud sync
        return () => clearTimeout(timer);
    }, [userProgress, currentUser]);

    const saveTestResult = (language, level, score, roadmap) => {
        setUserProgress(prev => {
            const languageData = prev.languages[language] || {
                completedModules: [],
                stars: {},
                history: []
            };

            // Calculate Points (XP)
            const earnedPoints = Math.round(score * 10); // Simple XP formula

            // Update Activity Log
            const today = new Date().toISOString().split('T')[0];
            const existingLogIndex = prev.activityLog?.findIndex(log => log.date === today);
            let newActivityLog = prev.activityLog ? [...prev.activityLog] : [];

            if (existingLogIndex !== -1) {
                newActivityLog[existingLogIndex].xp += earnedPoints;
            } else {
                newActivityLog.push({ date: today, xp: earnedPoints });
                // Keep only last 7 days for now (optional, but good for graph)
                if (newActivityLog.length > 7) newActivityLog.shift();
            }

            // Streak Logic (Simple: Check if lastActivity was yesterday)
            let newStreak = prev.streak || 0;
            const lastDate = prev.lastActivity ? prev.lastActivity.split('T')[0] : null;

            if (lastDate !== today) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const yesterdayStr = yesterday.toISOString().split('T')[0];

                if (lastDate === yesterdayStr) {
                    newStreak += 1;
                } else {
                    newStreak = 1; // Reset or Start new
                }
            }

            return {
                ...prev,
                languages: {
                    ...prev.languages,
                    [language]: {
                        ...languageData,
                        level,
                        score,
                        roadmap,
                        lastTested: new Date().toISOString(),
                        history: [
                            ...languageData.history,
                            { level, score, date: new Date().toISOString() }
                        ]
                    }
                },
                totalTests: prev.totalTests + 1,
                lastActivity: new Date().toISOString(),
                points: (prev.points || 0) + earnedPoints,
                streak: newStreak,
                activityLog: newActivityLog
            };
        });
    };

    // --- SYLLABUS MAP FOR NEXT MODULE LOOKUP ---
    // We strictly import these to ensure we know the correct 'Next Module' ID.
    // Ideally this lives in a helper, but for Context reliability we keep it direct.
    const getNextModuleId = (language, currentModuleId) => {
        // Simple manual lookup maps to avoid heavy imports if preferred, 
        // but importing the actual data is safer for sync.
        // We will fallback to a "best effort" if imports fail or data is missing.

        // This is a simplified lookup map based on known IDs.
        // If you add new languages, update this or import the full files.
        const SYLLABUS_ORDER = {
            python: ['py-mod-1', 'py-mod-2', 'py-mod-3', 'py-mod-4', 'py-mod-5', 'py-mod-6', 'py-mod-7', 'py-mod-8', 'py-mod-9'],
            javascript: ['js-mod-1', 'js-mod-2', 'js-mod-3', 'js-mod-4', 'js-mod-5', 'js-mod-6', 'js-mod-7', 'js-mod-8', 'js-mod-9'],
            mysql: ['mysql-basics', 'mysql-advanced', 'mysql-optimization', 'mysql-concurrency', 'mysql-architecture', 'mysql-scenarios'],
            cpp: ['cpp-mod-1', 'cpp-mod-2', 'cpp-mod-3', 'cpp-mod-4', 'cpp-mod-5', 'cpp-mod-6', 'cpp-mod-7'],
            java: ['java-mod-1', 'java-mod-2', 'java-mod-3', 'java-mod-4', 'java-mod-5'],
            c: ['c-mod-1', 'c-mod-2', 'c-mod-3', 'c-mod-4', 'c-mod-5']
        };

        const langKey = (language || 'python').toLowerCase().replace('c++', 'cpp').replace('sql', 'mysql');
        const order = SYLLABUS_ORDER[langKey];
        if (!order) return null;

        const idx = order.indexOf(currentModuleId);
        if (idx !== -1 && idx < order.length - 1) {
            return order[idx + 1];
        }
        return null;
    };

    const markModuleComplete = (language, moduleId, score, questions, userAnswers) => {
        setUserProgress(prev => {
            const languageData = prev.languages[language] || {
                completedModules: [],
                stars: {},
                history: [],
                roadmap: [],
                moduleProgress: {},
                moduleHistory: {}
            };

            // Star Logic
            let stars = 0;
            if (score === 100) stars = 3;
            else if (score >= 55) stars = 2;
            else if (score >= 25) stars = 1;

            if (stars === 0 && score < 25) return prev;

            // Current Level logic
            const currentSubLevel = (languageData.moduleProgress && languageData.moduleProgress[moduleId]) || 1;
            let newSubLevel = currentSubLevel;
            let moduleFinished = false;

            // Advance Level
            if (score >= 25) {
                if (currentSubLevel < 10) {
                    newSubLevel = currentSubLevel + 1;
                } else {
                    moduleFinished = true;
                }
            }

            // --- NEXT MODULE UNLOCKING ---
            let nextModuleId = null;
            if (moduleFinished) {
                // 1. Try to find next module from internal Roadmap array (if valid)
                if (languageData.roadmap && languageData.roadmap.length > 0) {
                    const currentIndex = languageData.roadmap.findIndex(m => m.module === moduleId);
                    if (currentIndex !== -1 && currentIndex < languageData.roadmap.length - 1) {
                        nextModuleId = languageData.roadmap[currentIndex + 1].module;
                    }
                }

                // 2. Fallback: Use Static Lookup if roadmap is empty or failed
                if (!nextModuleId) {
                    nextModuleId = getNextModuleId(language, moduleId);
                }
            }

            // Update Module Progress Map
            const newModuleProgress = {
                ...(languageData.moduleProgress || {}),
                [moduleId]: newSubLevel
            };

            // If we have a next module, FORCE it to unlock (Level 1)
            if (nextModuleId && (!newModuleProgress[nextModuleId] || newModuleProgress[nextModuleId] < 1)) {
                console.log(`[Unlock] Main module finished. Unlocking: ${nextModuleId}`);
                newModuleProgress[nextModuleId] = 1;
            }

            // Update Roadmap Statuses (Visual only)
            let updatedRoadmap = languageData.roadmap ? [...languageData.roadmap] : [];
            if (nextModuleId) {
                const roadmapIdx = updatedRoadmap.findIndex(m => m.module === nextModuleId);
                if (roadmapIdx !== -1) {
                    updatedRoadmap[roadmapIdx] = {
                        ...updatedRoadmap[roadmapIdx],
                        status: 'unlocked'
                    };
                }
            }

            return {
                ...prev,
                languages: {
                    ...prev.languages,
                    [language]: {
                        ...languageData,
                        roadmap: updatedRoadmap,
                        completedModules: moduleFinished
                            ? [...new Set([...languageData.completedModules, moduleId])]
                            : languageData.completedModules,
                        moduleProgress: newModuleProgress,
                        stars: {
                            ...languageData.stars,
                            [moduleId]: Math.max(languageData.stars[moduleId] || 0, stars)
                        },
                        moduleHistory: {
                            ...(languageData.moduleHistory || {}),
                            [`${moduleId}_L${currentSubLevel}`]: {
                                date: new Date().toISOString(),
                                score,
                                stars,
                                questions,
                                userAnswers
                            }
                        }
                    }
                },
                lastActivity: new Date().toISOString()
            };
        });
    };

    const getProgressByLanguage = (language) => {
        return userProgress.languages[language] || null;
    };

    const getAllLanguagesProgress = () => {
        return Object.keys(userProgress.languages)
            .map(lang => ({
                language: lang,
                ...userProgress.languages[lang]
            }))
            .sort((a, b) => {
                const dateA = new Date(a.lastTested || a.lastActivity || 0).getTime();
                const dateB = new Date(b.lastTested || b.lastActivity || 0).getTime();
                return (isNaN(dateB) ? 0 : dateB) - (isNaN(dateA) ? 0 : dateA); // Safe sort
            });
    };

    const getStats = () => {
        const languages = Object.keys(userProgress.languages);
        const totalModulesCompleted = languages.reduce((sum, lang) => {
            return sum + (userProgress.languages[lang].completedModules?.length || 0);
        }, 0);

        const avgScore = languages.length > 0
            ? languages.reduce((sum, lang) => sum + (userProgress.languages[lang].score || 0), 0) / languages.length
            : 0;

        return {
            totalTests: userProgress.totalTests,
            languagesInProgress: languages.length,
            modulesCompleted: totalModulesCompleted,
            averageScore: Math.round(avgScore),
            lastActivity: userProgress.lastActivity,
            points: userProgress.points || 0,
            streak: userProgress.streak || 0,
            activityLog: userProgress.activityLog || []
        };
    };

    const updateAvatar = (seed) => {
        setUserProgress(prev => ({
            ...prev,
            avatarSeed: seed
        }));
    };

    const updateProfile = (name, college) => {
        setUserProgress(prev => ({
            ...prev,
            displayName: name,
            collegeName: college
        }));
    };

    const value = React.useMemo(() => ({
        userProgress,
        saveTestResult,
        markModuleComplete,
        getProgressByLanguage,
        getAllLanguagesProgress,
        getStats,
        updateAvatar,
        updateProfile
    }), [userProgress]);

    return (
        <UserProgressContext.Provider value={value}>
            {children}
        </UserProgressContext.Provider>
    );
}
