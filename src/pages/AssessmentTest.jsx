
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Clock, Code, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { generateTest, analyzeAndGenerateRoadmap, analyzeModuleResult } from '../lib/gemini';
import { useUserProgress } from '../context/UserProgressContext';

const AssessmentTest = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Context
    const { saveTestResult, markModuleComplete } = useUserProgress();

    // Props from Navigation State
    const navState = location.state || {};
    const {
        language = 'python',
        mode = 'adaptive',
        module = null,
        reviewMode = false,
        savedQuestions,
        savedAnswers
    } = navState;

    const questionsHash = savedQuestions ? savedQuestions.length : 0;
    const answersHash = savedAnswers ? Object.keys(savedAnswers).length : 0;

    const isModuleMode = mode === 'module-focus';

    const { getProgressByLanguage } = useUserProgress();
    const progressData = getProgressByLanguage(language);

    // Determine SubLevel: passed prop (for replay) OR current active (from context)
    const activeSubLevel = (progressData?.moduleProgress && progressData.moduleProgress[module]) || 1;
    const targetSubLevel = (location.state?.subLevel) || activeSubLevel;

    // State
    const [loading, setLoading] = useState(!reviewMode);
    const [submitted, setSubmitted] = useState(reviewMode);
    const [questions, setQuestions] = useState(savedQuestions || []);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState(savedAnswers || {});
    const [generationNote, setGenerationNote] = useState('');

    // Timer
    const [timeLeft, setTimeLeft] = useState(20 * 60);

    // 1. Fetch Questions (Logic for NEW tests or missing history)
    useEffect(() => {
        // Only skip if we ALREADY have saved ones (Review Mode with history)
        if (reviewMode && savedQuestions && savedQuestions.length > 0) {
            setQuestions(savedQuestions);
            setAnswers(savedAnswers || {});
            setLoading(false);
            return;
        }

        const fetchQuestions = async () => {
            // Prevent multiple parallel fetches if already loading or questions exist
            if (loading && questions.length > 0) return;

            setLoading(true);
            setGenerationNote('');
            const qMode = isModuleMode ? 'module-focus' : mode;
            const targetTopic = isModuleMode ? module : null;

            try {
                const generatedQuestions = await generateTest(language, 'Intermediate', qMode, targetTopic, targetSubLevel);
                if (Array.isArray(generatedQuestions) && generatedQuestions.length > 0) {
                    setQuestions(generatedQuestions);
                    setGenerationNote('');
                } else if (generatedQuestions && generatedQuestions.questions) {
                    setQuestions(generatedQuestions.questions);
                    setGenerationNote('');
                }
            } catch (err) {
                console.error("Error fetching questions", err);
                setGenerationNote('AI generation failed or timed out. Using fallback questions.');
            } finally {
                setLoading(false);
            }
        };

        // Only fetch if we are NOT in review mode OR if review history is truly missing
        if (!reviewMode || (!savedQuestions || savedQuestions.length === 0)) {
            fetchQuestions();
        }
    }, [language, mode, module, isModuleMode, reviewMode, targetSubLevel, questionsHash, answersHash]);

    // 1b. Watchdog: never let "Generating Assessment..." spin forever
    useEffect(() => {
        if (!loading || reviewMode) return;

        const t = setTimeout(() => {
            // If we're still loading after 25s, force-exit loading so user can retry
            setLoading(false);
            setQuestions((prev) => (Array.isArray(prev) ? prev : []));
            setGenerationNote('Generation is taking too long (timeout). This is usually a Gemini key restriction or network block. Please try again.');
        }, 25000);

        return () => clearTimeout(t);
    }, [loading, reviewMode]);

    // 2. Timer Logic (Active Tests Only)
    useEffect(() => {
        if (loading || submitted || isModuleMode || reviewMode) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [loading, submitted, isModuleMode, reviewMode]);

    const handleAnswer = (answer) => {
        if (submitted) return; // Read-only if submitted/review
        const currentQ = questions[currentQuestionIndex];
        if (currentQ) {
            setAnswers({ ...answers, [currentQ.id]: answer });
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    // 3. RETEST Action
    const handleRetest = () => {
        // Navigate to SAME page but reset state to trigger new fetch
        navigate('/test', {
            state: {
                language,
                mode: 'module-focus',
                module: module,
                subLevel: targetSubLevel, // <--- Fixed: Maintain subLevel!
                reviewMode: false
            },
            replace: true
        });
        window.location.reload(); // Force full reset cleanly
    };

    // 4. Submit Action
    const handleSubmit = async () => {
        setLoading(true);
        setSubmitted(true);
        try {
            if (isModuleMode) {
                // Analyze
                const result = await analyzeModuleResult(language, module, answers, questions);

                // Calculate Fraction score
                const totalCount = questions.length;
                let correctCount = 0;
                questions.forEach((q, idx) => {
                    const userAns = answers[q.id] || answers[String(idx + 1)];
                    let isCorrect = false;

                    if (q.type === 'multiple-choice' || q.type === 'mcq') {
                        isCorrect = (userAns === q.correctAnswer);
                    } else if (q.type === 'coding') {
                        const code = String(userAns || "").toLowerCase();
                        isCorrect = code.length > 30 && (code.includes('def') || code.includes('function') || code.includes('{'));
                    } else {
                        // Theory fallback
                        isCorrect = (userAns && String(userAns).length > 20);
                    }
                    if (isCorrect) correctCount++;
                });

                if (result.passed && result.score >= 25) {
                    const isMastery = targetSubLevel === 10;

                    if (markModuleComplete) {
                        markModuleComplete(language, module, result.score, questions, answers);
                    }

                    navigate('/module-levels', {
                        state: {
                            moduleCompleted: true, // Trigger for modal on map
                            subLevelCompleted: !isMastery,
                            moduleMastered: isMastery,
                            module: module,
                            subLevel: targetSubLevel,
                            result: result,
                            language: language,
                            correctCount: correctCount,
                            totalCount: totalCount
                        }
                    });
                } else {
                    // Failed
                    navigate('/module-levels', {
                        state: {
                            moduleCompleted: false,
                            retestNeeded: true,
                            module: module,
                            subLevel: targetSubLevel,
                            result: result,
                            language: language,
                            correctCount: correctCount,
                            totalCount: totalCount
                        }
                    });
                }

            } else {
                // Standard Roadmap Test
                const result = await analyzeAndGenerateRoadmap(language, answers, questions);
                saveTestResult(language, result.level, result.score, result.roadmap);

                navigate('/dashboard', {
                    state: {
                        testCompleted: true,
                        score: result.score,
                        level: result.level,
                        language: language
                    }
                });
            }
        } catch (error) {
            console.error("Analysis Error:", error);
            navigate('/dashboard');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center text-white p-6 text-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <h2 className="text-2xl font-bold mb-2">
                    {reviewMode ? "Loading Review..." : "Generating Assessment..."}
                </h2>
                <p className="text-gray-400 max-w-md">
                    {reviewMode ? "Retrieving your past answers." : `Consulting the AI for ${language} challenges.`}
                </p>
                {generationNote && (
                    <p className="text-xs text-yellow-400/80 mt-4 max-w-md">
                        {generationNote}
                    </p>
                )}
            </div>
        );
    }

    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return <div className="min-h-screen bg-background text-white p-10 flex items-center justify-center">Error loading questions. Please Retest. <button onClick={() => navigate('/roadmap', { state: { language } })} className="ml-4 underline">Go Back</button></div>;

    const formatTime = (s) => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="min-h-screen bg-background text-white p-6 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(isModuleMode ? '/roadmap' : '/assessment-mode', { state: { language } })}
                        className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            {language?.toUpperCase()}
                            {reviewMode && <span className="bg-white/10 text-xs px-2 py-1 rounded">REVIEW MODE</span>}
                        </h1>
                        <span className="text-xs text-primary font-mono uppercase px-2 py-0.5 bg-primary/10 rounded">
                            {module ? `${module.toUpperCase()} MODULE` : `${mode} Mode`}
                        </span>
                    </div>
                </div>

                {!isModuleMode && !reviewMode && (
                    <div className="flex items-center gap-2 bg-surface border border-white/10 px-4 py-2 rounded-full font-mono text-secondary">
                        <Clock className="w-4 h-4" />
                        {formatTime(timeLeft)}
                    </div>
                )}

                <div className="flex items-center gap-2">
                    {reviewMode ? (
                        <button
                            onClick={handleRetest}
                            className="bg-primary/20 hover:bg-primary/30 text-primary px-4 py-2 rounded-lg text-sm font-bold transition-colors border border-primary/50"
                        >
                            Retake Test
                        </button>
                    ) : (
                        <button
                            onClick={() => window.location.reload()}
                            className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1"
                        >
                            <Clock className="w-3 h-3" /> Restart
                        </button>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-surface h-1 rounded-full mb-8 overflow-hidden">
                <div
                    className="bg-primary h-full transition-all duration-300"
                    style={{ width: questions.length > 0 ? `${((currentQuestionIndex + 1) / questions.length) * 100}%` : '0%' }}
                />
            </div>

            {/* Question Card or Error */}
            <div className="flex-1 max-w-4xl mx-auto w-full flex flex-col">
                {(!questions || questions.length === 0) ? (
                    <div className="bg-surface border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4">
                        <AlertCircle className="w-12 h-12 text-red-500 mb-2" />
                        <h2 className="text-2xl font-bold">No Questions Found</h2>
                        <p className="text-gray-400 max-w-sm">
                            We couldn't load questions for the {module || language} module. This might be due to a connection issue with the AI.
                        </p>
                        {generationNote && (
                            <p className="text-xs text-yellow-400/80 max-w-sm">
                                {generationNote}
                            </p>
                        )}
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                        >
                            Try Again
                        </button>
                    </div>
                ) : (
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={currentQuestionIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-surface border border-white/5 rounded-3xl p-8 shadow-2xl flex-1 flex flex-col"
                        >
                            <div className="mb-6 flex items-start justify-between">
                                <h2 className="text-xl md:text-2xl font-bold leading-relaxed">
                                    <span className="text-gray-500 mr-2">#{currentQuestionIndex + 1}</span>
                                    {currentQ.question}
                                </h2>
                                {currentQ.type === 'coding' && (
                                    <Code className="w-6 h-6 text-secondary" />
                                )}
                            </div>

                            <div className="flex-1">
                                {(currentQ.type === 'mcq' || currentQ.type === 'multiple-choice') ? (
                                    <div className="space-y-4">
                                        {currentQ.options.map((opt, idx) => {
                                            const isSelected = answers[currentQ.id] === idx;

                                            // REVIEW MODE FEEDBACK
                                            // If review/submitted: Show Correct Answer (Green) AND User Answer (Red if wrong)
                                            const isCorrect = currentQ.correctAnswer === idx;

                                            let borderClass = 'border-white/5 hover:bg-white/5';
                                            let bgClass = 'bg-background';
                                            let iconColor = 'border-gray-500';
                                            let dotColor = '';

                                            if (submitted) {
                                                if (isCorrect) {
                                                    // Correct Answer -> ALWAYS Green
                                                    borderClass = 'border-green-500 bg-green-500/10';
                                                    iconColor = 'border-green-500';
                                                    dotColor = 'bg-green-500';
                                                } else if (isSelected) {
                                                    // Wrong User Selection -> Red
                                                    borderClass = 'border-red-500 bg-red-500/10';
                                                    iconColor = 'border-red-500';
                                                    dotColor = 'bg-red-500';
                                                }
                                            } else if (isSelected) {
                                                // Active Selection (before submit) -> Soft Primary/White
                                                borderClass = 'border-primary bg-primary/10';
                                                iconColor = 'border-primary';
                                                dotColor = 'bg-primary';
                                            }

                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => handleAnswer(idx)}
                                                    disabled={submitted} // Read only if submitted
                                                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${borderClass} ${bgClass}`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${iconColor}`}>
                                                            {/* Show dot if selected OR if it's the correct answer in review mode */}
                                                            {(isSelected || (submitted && isCorrect)) && (
                                                                <div className={`w-3 h-3 rounded-full ${dotColor}`} />
                                                            )}
                                                        </div>
                                                        <span className={(submitted && isCorrect) ? 'text-green-400 font-bold' : (submitted && isSelected && !isCorrect) ? 'text-red-400 font-bold' : 'text-gray-300'}>
                                                            {opt}
                                                        </span>

                                                        {/* Status Icon */}
                                                        {submitted && isCorrect && (
                                                            <div className="ml-auto">
                                                                <CheckCircle className="w-5 h-5 text-green-500" />
                                                                {isSelected && <span className="text-xs text-green-500 ml-2 font-bold">(YOU)</span>}
                                                            </div>
                                                        )}
                                                        {submitted && !isCorrect && isSelected && (
                                                            <div className="ml-auto">
                                                                <AlertCircle className="w-5 h-5 text-red-500" />
                                                                <span className="text-xs text-red-500 ml-2 font-bold">(YOU)</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <textarea
                                        disabled={submitted}
                                        className="w-full h-64 bg-background border border-white/10 rounded-xl p-4 font-mono text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                        placeholder={currentQ.starterCode || "// Write your solution here..."}
                                        value={answers[currentQ.id] || ''}
                                        onChange={(e) => handleAnswer(e.target.value)}
                                    />
                                )}
                            </div>

                            <div className="mt-8 flex justify-end">
                                {currentQuestionIndex < questions.length - 1 ? (
                                    <button
                                        onClick={handleNext}
                                        className="btn-primary"
                                    >
                                        NEXT QUESTION
                                    </button>
                                ) : (
                                    !reviewMode && (
                                        <button
                                            onClick={handleSubmit}
                                            className="bg-secondary text-black font-black px-8 py-3 rounded-full hover:shadow-[0_0_20px_rgba(0,255,157,0.4)] transition-all"
                                        >
                                            SUBMIT TEST
                                        </button>
                                    )
                                )}

                                {/* Review Mode: Completion Button */}
                                {reviewMode && currentQuestionIndex === questions.length - 1 && (
                                    <button
                                        onClick={() => navigate('/roadmap', { state: { language } })}
                                        className="bg-white/10 text-white font-bold px-8 py-3 rounded-full hover:bg-white/20 transition-all"
                                    >
                                        RETURN TO MAP
                                    </button>
                                )}
                            </div>

                        </motion.div>
                    </AnimatePresence>
                )}
            </div>

        </div>
    );
};

export default AssessmentTest;
