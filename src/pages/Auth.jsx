import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUserProgress } from '../context/UserProgressContext';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const { signup, login, googleLogin } = useAuth();
    const { getAllLanguagesProgress } = useUserProgress();
    const allProgress = getAllLanguagesProgress();
    const hasProgress = allProgress.length > 0;

    // Form State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const toggleMode = () => setIsLogin(!isLogin);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const timeout = setTimeout(() => {
            if (loading) {
                setError("Authentication timed out. Please check your internet connection.");
                setLoading(false);
            }
        }, 30000); // 30s timeout

        try {
            if (isLogin) {
                await login(email, password);
                clearTimeout(timeout);
                navigate('/dashboard');
            } else {
                await signup(email, password);
                clearTimeout(timeout);
                navigate('/language');
            }
        } catch (err) {
            clearTimeout(timeout);
            console.error(err);
            let msg = "Authentication failed.";
            if (err.code === 'auth/wrong-password') msg = "Incorrect password.";
            if (err.code === 'auth/user-not-found') msg = "No account found with this email.";
            if (err.code === 'auth/email-already-in-use') msg = "Email already in use.";
            if (err.code === 'auth/invalid-email') msg = "Invalid email address.";
            if (err.code === 'auth/network-request-failed') msg = "Network error. Check your connection.";
            if (err.code === 'auth/popup-blocked') msg = "Login popup was blocked by the browser.";

            // Debug: If generic error, show raw message
            if (msg === "Authentication failed.") {
                msg += ` (Debug: ${err.code || err.message})`;
            }
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);

        const timeout = setTimeout(() => {
            if (loading) {
                setError("Google Login timed out. Try using Email/Password if you're on mobile.");
                setLoading(false);
            }
        }, 30000); // 30s timeout

        try {
            await googleLogin();
            clearTimeout(timeout);
            if (hasProgress) {
                navigate('/dashboard');
            } else {
                navigate('/language');
            }
        } catch (err) {
            clearTimeout(timeout);
            console.error(err);
            let msg = "Google Login failed.";
            if (err.code === 'auth/popup-closed-by-user') msg = "Google popup closed before finishing.";
            if (err.code === 'auth/cancelled-popup-request') msg = "Popup request cancelled.";
            if (err.message?.includes('signInWithPopup')) msg = "Standard Google Login is unsupported on some mobile views. Please use Email/Password.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Header */}
            <div className="p-6 flex items-center">
                <button
                    onClick={() => navigate('/')}
                    className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-8 h-8" />
                </button>
            </div>

            <div className="flex-1 flex flex-col px-6 pb-6 max-w-md mx-auto w-full justify-center">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-black text-white mb-2">
                        {isLogin ? "Welcome Back" : "Start Journey"}
                    </h1>
                    <p className="text-gray-400">
                        {isLogin
                            ? "Master data structures, one level at a time."
                            : "Join the elite league of problem solvers."}
                    </p>
                </motion.div>

                {/* Error Alert */}
                {error && (
                    <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm animate-pulse">
                        {error}
                    </div>
                )}

                {/* Tabs */}
                <div className="flex bg-surface rounded-full p-1 mb-8 relative">
                    <button
                        type="button"
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-3 text-sm font-bold rounded-full relative z-10 transition-colors duration-300 ${isLogin ? 'text-background' : 'text-gray-400'}`}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-3 text-sm font-bold rounded-full relative z-10 transition-colors duration-300 ${!isLogin ? 'text-background' : 'text-gray-400'}`}
                    >
                        Create Account
                    </button>

                    {/* Sliding Pill */}
                    <motion.div
                        className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-full z-0"
                        initial={false}
                        animate={{
                            x: isLogin ? 0 : "100%",
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                </div>

                {/* Form Fields */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <AnimatePresence mode='wait'>
                        {!isLogin && (
                            <motion.div
                                key="username-field"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-4 overflow-hidden"
                            >
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-secondary transition-colors" />
                                    <input
                                        type="text"
                                        placeholder="Username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-surface border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-secondary/50 transition-colors"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-surface border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                        />
                    </div>

                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-primary transition-colors" />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-surface border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full mt-8 shadow-primary/20 disabled:opacity-50 disabled:grayscale transition-all"
                    >
                        {loading ? "PROCESSING..." : (isLogin ? "LOG IN" : "CREATE ACCOUNT")}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        Or continue with
                    </p>
                    <div className="flex gap-4 justify-center mt-4">
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                        >
                            <span className="font-bold text-white">G</span>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Auth;
