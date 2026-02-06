import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { BrainCircuit, BookOpen, ChevronLeft, Zap, Sparkles } from 'lucide-react';

const AssessmentMode = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const selectedLanguage = location.state?.language || 'python'; // Default if direct access

    const handleModeSelect = (mode) => {
        if (mode === 'adaptive') {
            navigate('/test', { state: { language: selectedLanguage, mode: 'adaptive' } });
        } else {
            navigate('/topics', { state: { language: selectedLanguage, mode: 'manual' } });
        }
    };

    return (
        <div className="min-h-screen bg-background text-white p-6 relative overflow-hidden flex flex-col items-center justify-center">
            {/* Background Ambience */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="absolute top-6 left-6 z-20">
                <button
                    onClick={() => navigate('/language')}
                    className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 w-full max-w-5xl"
            >
                <div className="text-center mb-16 space-y-4">
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight drop-shadow-2xl">
                        CHOOSE YOUR <span className="text-secondary">PATH</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        We can verify your {selectedLanguage.toUpperCase()} skills with a rapid AI test, or you can manually build your roadmap.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Option 1: AI Adaptive Test */}
                    <motion.button
                        onClick={() => handleModeSelect('adaptive')}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative bg-surface/50 border-2 border-primary/50 hover:border-primary p-8 rounded-3xl text-left transition-all duration-300 overflow-hidden"
                    >
                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                                <Zap className="w-8 h-8" />
                            </div>

                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-2xl font-black italic">20 MIN BLITZ</h3>
                                <span className="bg-primary text-black text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                    <Sparkles className="w-3 h-3" /> AI POWERED
                                </span>
                            </div>

                            <ul className="text-gray-400 text-sm space-y-2 mb-6">
                                <li className="flex items-center gap-2">• Fits to your skill level dynamically</li>
                                <li className="flex items-center gap-2">• 10 MCQs + 3 Coding Challenges</li>
                                <li className="flex items-center gap-2">• Instant Roadmap generation</li>
                            </ul>

                            <span className="text-primary font-bold tracking-wider group-hover:underline">START ASSESSMENT &rarr;</span>
                        </div>
                    </motion.button>

                    {/* Option 2: Manual Selection */}
                    <motion.button
                        onClick={() => handleModeSelect('manual')}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative bg-surface border-2 border-white/5 hover:border-white/20 p-8 rounded-3xl text-left transition-all duration-300"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-gray-300 group-hover:scale-110 transition-transform duration-300">
                            <BookOpen className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-black italic mb-2">MANUAL SELECT</h3>

                        <ul className="text-gray-400 text-sm space-y-2 mb-6">
                            <li className="flex items-center gap-2">• Pick specific topics you know</li>
                            <li className="flex items-center gap-2">• Build your own curriculum</li>
                            <li className="flex items-center gap-2">• Skip the stress test</li>
                        </ul>

                        <span className="text-white font-bold tracking-wider group-hover:underline">BROWSE TOPICS &rarr;</span>
                    </motion.button>
                </div>

            </motion.div>
        </div>
    );
};

export default AssessmentMode;
