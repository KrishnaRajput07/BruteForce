import React from 'react';
import { motion } from 'framer-motion';

const SplashScreen = ({ onComplete }) => {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                scale: 1.5, // "Pump out" effect
                transition: { duration: 0.8, ease: "easeInOut" }
            }}
            onAnimationComplete={() => {
                // Optional: Can trigger callback here if needed, but AnimatePresence handles unmount
            }}
        >
            <div className="relative flex flex-col items-center">
                {/* Breathing Logo Container */}
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="relative z-10"
                >
                    <div className="text-6xl font-black text-white tracking-widest drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]">
                        BRUTE
                        <span className="text-primary block text-center text-7xl -mt-2">FORCED</span>
                    </div>
                </motion.div>

                {/* Ambient Glow Pulse */}
                <motion.div
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/30 blur-[100px] rounded-full"
                />

                {/* Loading Indicator */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                    onAnimationComplete={onComplete}
                    className="h-1 bg-gradient-to-r from-primary to-secondary mt-8 rounded-full"
                    style={{ width: 200 }}
                />
            </div>
        </motion.div>
    );
};

export default SplashScreen;
