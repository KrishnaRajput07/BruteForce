import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Code2, Terminal, Cpu, Database, Globe, Coffee } from 'lucide-react';

const languages = [
    { id: 'python', name: 'Python', icon: Terminal, color: '#306998', desc: 'Data Science & AI' },
    { id: 'javascript', name: 'JavaScript', icon: Globe, color: '#F7DF1E', desc: 'Web Development' },
    { id: 'cpp', name: 'C++', icon: Cpu, color: '#00599C', desc: 'System Programming' },
    { id: 'java', name: 'Java', icon: Coffee, color: '#007396', desc: 'Enterprise Apps' },
    { id: 'c', name: 'C', icon: Code2, color: '#A8B9CC', desc: 'Embedded Systems' },
    { id: 'sql', name: 'MySQL', icon: Database, color: '#4479A1', desc: 'Database Management' },
];

const LanguageSelection = () => {
    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState(null);

    const handleNext = () => {
        if (selectedId) {
            // Navigate to Assessment Mode with selected language
            navigate('/assessment-mode', { state: { language: selectedId } });
        }
    };

    return (
        <div className="min-h-screen bg-background text-white p-6 relative overflow-hidden flex flex-col items-center">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="z-10 w-full max-w-4xl flex-1 flex flex-col"
            >
                <div className="mb-10 text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Weapon</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-xl mx-auto">
                        Select the language you want to master. We'll adapt the challenge level to your expertise.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {languages.map((lang) => {
                        const isSelected = selectedId === lang.id;
                        const Icon = lang.icon;

                        return (
                            <motion.button
                                key={lang.id}
                                onClick={() => setSelectedId(lang.id)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`relative group p-6 rounded-3xl border-2 text-left transition-all duration-300 ${isSelected
                                    ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(124,58,237,0.3)]'
                                    : 'border-white/5 bg-surface hover:border-white/10 hover:bg-white/5'
                                    }`}
                            >
                                <div
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-2xl"
                                    style={{ backgroundColor: isSelected ? lang.color : 'rgba(255,255,255,0.05)', color: isSelected ? 'white' : lang.color }}
                                >
                                    <Icon className="w-6 h-6" />
                                </div>

                                <h3 className="text-xl font-bold mb-1">{lang.name}</h3>
                                <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                                    {lang.desc}
                                </p>

                                {/* Selection Ring Animation */}
                                {isSelected && (
                                    <motion.div
                                        layoutId="outline"
                                        className="absolute inset-0 border-2 border-primary rounded-3xl"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </motion.div>

            {/* Bottom Action Bar */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-4xl backdrop-blur-xl bg-background/80 border-t border-white/10 p-6 -mx-6 fixed bottom-0 z-20 md:relative md:bg-transparent md:border-none md:p-0"
            >
                <button
                    onClick={handleNext}
                    disabled={!selectedId}
                    className="btn-primary w-full flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    CONTINUE TO ASSESSMENT
                    <ChevronRight className="w-5 h-5" />
                </button>
            </motion.div>

        </div>
    );
};

export default LanguageSelection;
