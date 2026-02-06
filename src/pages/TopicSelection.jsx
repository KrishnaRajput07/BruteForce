import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle, Circle, Layers } from 'lucide-react';

// Import Syllabuses
import { PYTHON_SYLLABUS } from '../data/pySyllabus';
import { JAVASCRIPT_SYLLABUS } from '../data/javascriptSyllabus';
import { JAVA_SYLLABUS } from '../data/javaSyllabus';
import { CPP_SYLLABUS } from '../data/cppSyllabus';
import { C_SYLLABUS } from '../data/cSyllabus';
import { MYSQL_SYLLABUS } from '../data/mysqlSyllabus';

const syllabusMap = {
    python: PYTHON_SYLLABUS,
    javascript: JAVASCRIPT_SYLLABUS,
    java: JAVA_SYLLABUS,
    cpp: CPP_SYLLABUS,
    c: C_SYLLABUS,
    sql: MYSQL_SYLLABUS,
};

const TopicSelection = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { language } = location.state || { language: 'python' }; // Default

    const syllabus = syllabusMap[language] || [];

    const [selectedModules, setSelectedModules] = useState([]);

    useEffect(() => {
        if (syllabus.length > 0) {
            setSelectedModules(syllabus.slice(0, 3).map(m => m.id));
        }
    }, [language, syllabus]);

    const toggleModule = (id) => {
        setSelectedModules(prev =>
            prev.includes(id)
                ? prev.filter(m => m !== id)
                : [...prev, id]
        );
    };

    const handleCreateRoadmap = () => {
        const customRoadmap = syllabus.map((item) => {
            const isSelected = selectedModules.includes(item.id);
            return {
                ...item,
                status: isSelected ? 'unlocked' : 'locked',
                score: 0
            };
        }).filter(item => item.status === 'unlocked');

        if (customRoadmap.length === 0) {
            alert("Please select at least one module.");
            return;
        }

        navigate('/roadmap', {
            state: {
                roadmapData: {
                    level: 'Custom',
                    score: 0,
                    language: language,
                    roadmap: customRoadmap
                },
                language: language
            }
        });
    };

    // Helper to get topics regardless of structure
    const getDisplayTopics = (moduleItem) => {
        if (moduleItem.topics) return moduleItem.topics;
        if (moduleItem.levels) {
            // Extract topics from the first few levels for display
            return moduleItem.levels.flatMap(l => l.topics).slice(0, 5);
        }
        return [];
    };

    return (
        <div className="min-h-screen bg-background text-white p-6 relative overflow-hidden flex flex-col items-center">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="w-full max-w-4xl z-10 mb-8 flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="text-center">
                    <h1 className="text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        {language} Modules
                    </h1>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                        Select topics to include
                    </p>
                </div>
                <div className="w-8" />
            </div>

            {/* List */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-4xl flex-1 space-y-4 mb-24 overflow-y-auto pb-4 custom-scrollbar"
            >
                {syllabus.length === 0 ? (
                    <div className="text-center text-gray-500 mt-20">
                        Syllabus not found for {language}.
                    </div>
                ) : (
                    syllabus.map((item, index) => {
                        const isSelected = selectedModules.includes(item.id);
                        const displayTopics = getDisplayTopics(item);

                        return (
                            <motion.div
                                key={item.id}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => toggleModule(item.id)}
                                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${isSelected
                                    ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(124,58,237,0.2)]'
                                    : 'bg-surface border-white/5 hover:bg-white/5'
                                    }`}
                            >
                                <div className={`mt-1 transition-colors ${isSelected ? 'text-primary' : 'text-gray-600'}`}>
                                    {isSelected ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                                </div>
                                <div className="flex-1">
                                    <h3 className={`text-lg font-bold mb-1 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                                        {item.module}
                                    </h3>
                                    {item.description && (
                                        <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                                    )}
                                    <div className="flex flex-wrap gap-2">
                                        {displayTopics.slice(0, 3).map((t, i) => (
                                            <span key={i} className="text-xs px-2 py-1 rounded bg-black/30 text-gray-500">
                                                {t}
                                            </span>
                                        ))}
                                        {displayTopics.length > 3 && (
                                            <span className="text-xs px-2 py-1 rounded bg-black/30 text-gray-500">
                                                +{displayTopics.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })
                )}
            </motion.div>

            {/* Bottom Action */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent z-20 flex justify-center">
                <button
                    onClick={handleCreateRoadmap}
                    disabled={selectedModules.length === 0}
                    className="btn-primary max-w-md w-full py-4 text-lg shadow-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Layers className="w-5 h-5" />
                    BUILD ROADMAP ({selectedModules.length})
                </button>
            </div>
        </div>
    );
};

export default TopicSelection;
