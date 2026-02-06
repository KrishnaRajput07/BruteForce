import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SplashScreen from '../components/SplashScreen';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    useEffect(() => {
        if (!isLoading && currentUser) {
            navigate('/dashboard', { replace: true });
        }
    }, [isLoading, currentUser, navigate]);

    const handleStart = () => {
        if (currentUser) {
            navigate('/dashboard');
        } else {
            navigate('/auth');
        }
    };

    return (
        <div className="min-h-screen bg-background font-sans relative overflow-hidden">
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <SplashScreen key="splash" onComplete={() => setIsLoading(false)} />
                ) : (
                    <motion.div
                        key="landing"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="min-h-screen flex flex-col items-center justify-center p-6 relative"
                    >
                        {/* Background Ambience */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

                        <div className="z-10 text-center max-w-sm w-full space-y-8">
                            <div className="space-y-2">
                                <h1 className="text-6xl font-black text-white tracking-tighter drop-shadow-2xl">
                                    BRUTE<br /><span className="text-primary">FORCED</span>
                                </h1>
                                <p className="text-lg text-gray-400 font-medium tracking-wide uppercase">
                                    Master the Interview
                                </p>
                            </div>

                            <button
                                onClick={handleStart}
                                className="btn-primary w-full text-lg tracking-wider"
                            >
                                START CODING
                            </button>

                            <p className="text-xs text-gray-600">
                                v0.1.0 • Early Access
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Home;
