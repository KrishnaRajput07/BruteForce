
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, BookOpen, Search, X, Book, StickyNote, Clock, GraduationCap, Sparkles } from 'lucide-react';
import { useUserProgress } from '../context/UserProgressContext';
import { PYTHON_SYLLABUS } from '../data/pySyllabus';
import { studyNotes } from '../data/studyNotes';
import ReactMarkdown from 'react-markdown';
import BottomNav from '../components/BottomNav';

// Basic mapping for syllabi
const SYLLABI = {
    python: PYTHON_SYLLABUS,
};

const Notes = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { getAllLanguagesProgress } = useUserProgress();

    const availableLangs = getAllLanguagesProgress();
    const defaultLang = availableLangs.length > 0 ? availableLangs[0].language : 'python';

    const [selectedLang, setSelectedLang] = useState(location.state?.language || defaultLang);
    const [selectedModule, setSelectedModule] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const currentLangKey = selectedLang.toLowerCase();

    // Data fetching logic
    let modulesA = [];
    if (SYLLABI[currentLangKey]) {
        modulesA = SYLLABI[currentLangKey];
    } else {
        if (studyNotes[currentLangKey]) {
            modulesA = Object.keys(studyNotes[currentLangKey]).map(key => ({
                id: key,
                module: key.replace(/-/g, ' ').toUpperCase(),
                topics: []
            }));
        } else {
            modulesA = [];
        }
    }

    const filteredModules = modulesA.filter(m =>
        m.module?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.topics?.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleModuleClick = (mod) => {
        setSelectedModule(mod);
    };

    const handleCloseSheet = () => {
        setSelectedModule(null);
    };

    const noteContent = selectedModule
        ? (studyNotes[currentLangKey]?.[selectedModule.id] || "No notes available for this module yet.")
        : "";

    // Calculate approximate read time
    const readTime = Math.max(2, Math.ceil(noteContent.length / 500));

    return (
        <div className="min-h-screen bg-background text-white pb-24 font-sans selection:bg-primary/30 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full" />
                <div className="absolute bottom-[0%] left-[-10%] w-[400px] h-[400px] bg-blue-500/10 blur-[150px] rounded-full" />
            </div>

            {/* Sticky Glass Header */}
            <div className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 pt-8 px-6 pb-4">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <motion.h1
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-3xl font-black text-white flex items-center gap-3 tracking-tighter"
                        >
                            <span className="p-2 bg-gradient-to-br from-primary to-blue-500 rounded-xl text-black shadow-lg shadow-primary/20">
                                <BookOpen className="w-6 h-6" />
                            </span>
                            NOTES
                        </motion.h1>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide mask-fade-right">
                    {['python', 'java', 'cpp', 'javascript', 'c', 'sql'].map(lang => (
                        <button
                            key={lang}
                            onClick={() => setSelectedLang(lang)}
                            className={`px - 5 py - 2.5 rounded - 2xl text - xs font - bold uppercase tracking - wider border transition - all whitespace - nowrap relative overflow - hidden group ${currentLangKey === lang
                                    ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                                } `}
                        >
                            {/* Shiny overlay for active state */}
                            {currentLangKey === lang && (
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]" />
                            )}
                            {lang}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search Bar - Floating */}
            <div className="px-6 my-6 relative z-10">
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur"></div>
                    <div className="relative flex items-center bg-[#121212] border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-primary/50 transition-colors">
                        <Search className="w-5 h-5 text-gray-400 mr-3" />
                        <input
                            type="text"
                            placeholder="Find a topic..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-transparent border-none outline-none text-white text-sm font-medium placeholder:text-gray-600"
                        />
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="px-6 grid gap-4 relative z-0">
                <AnimatePresence mode="popLayout">
                    {filteredModules.length > 0 ? (
                        filteredModules.map((mod, idx) => (
                            <motion.div
                                key={mod.id || idx}
                                layoutId={`card - ${mod.id} `}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                onClick={() => handleModuleClick(mod)}
                                className="group relative bg-[#121212]/50 backdrop-blur-md border border-white/5 rounded-[1.5rem] p-6 cursor-pointer hover:bg-white/5 transition-all duration-300 overflow-hidden"
                            >
                                {/* Hover Gradient Border Effect */}
                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-[1.5rem] transition-colors" />

                                {/* Background Glow */}
                                <div className="absolute right-0 top-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full translate-x-10 translate-y-[-10px] group-hover:bg-primary/20 transition-all duration-500" />

                                <div className="relative z-10 flex items-start justify-between">
                                    <div className="flex-1 mr-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                                Module {idx + 1}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-xl text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                                            {mod.module}
                                        </h3>
                                        <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                                            <span className="flex items-center gap-1">
                                                <StickyNote className="w-3 h-3" />
                                                {mod.topics ? mod.topics.length : '5'} Topics
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                ~10 mins
                                            </span>
                                        </div>
                                    </div>
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-primary/30 transition-all duration-300 shadow-2xl">
                                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                                <Sparkles className="w-8 h-8 text-gray-600" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Nothing found</h3>
                            <p className="text-gray-500 text-sm">Try searching for something else.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Reading Mode Sheet */}
            <AnimatePresence>
                {selectedModule && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={handleCloseSheet}
                            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                        />
                        <motion.div
                            layoutId={`card - ${selectedModule.id} `}
                            className="fixed inset-0 top-[5vh] bg-[#0f0f0f] z-[70] rounded-t-[2.5rem] overflow-hidden flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.8)] border-t border-white/10"
                        >
                            {/* Sheet Header */}
                            <div className="p-8 border-b border-white/5 flex items-start justify-between bg-[#0f0f0f] relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                                            Study Mode
                                        </span>
                                        <span className="flex items-center gap-1 text-xs text-gray-500 font-bold uppercase tracking-wider">
                                            <Clock className="w-3 h-3" /> {readTime} Min Read
                                        </span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight mb-2">
                                        {selectedModule.module}
                                    </h2>
                                </div>

                                <button
                                    onClick={handleCloseSheet}
                                    className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/5 hover:scale-110 active:scale-95 z-20"
                                >
                                    <X className="w-6 h-6 text-white" />
                                </button>
                            </div>

                            {/* Content Area */}
                            <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                                <article className="prose prose-invert prose-lg max-w-3xl mx-auto prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-white prose-p:text-gray-300 prose-p:leading-relaxed prose-li:text-gray-300 prose-pre:bg-[#1a1a1a] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl prose-pre:shadow-xl prose-img:rounded-2xl prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:font-mono prose-code:text-[0.9em] before:prose-code:content-[''] after:prose-code:content-['']">
                                    <ReactMarkdown>
                                        {noteContent}
                                    </ReactMarkdown>
                                </article>

                                {/* Completion Widget */}
                                <div className="max-w-3xl mx-auto mt-16 mb-24 p-6 rounded-3xl bg-surface border border-white/5 flex items-center justify-between group cursor-pointer hover:border-primary/30 transition-all">
                                    <div>
                                        <h4 className="font-bold text-white mb-1">Finished reading?</h4>
                                        <p className="text-sm text-gray-500">Mark this module as reviewed</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                                        <GraduationCap className="w-6 h-6" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <BottomNav />
        </div>
    );
};

export default Notes;
