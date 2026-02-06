import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Check, Lock, Star, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LevelMap = ({ modules = [], currentLevelIndex = 0, language, onStartModule }) => {
    // Generate the winding path
    const pathRef = useRef(null);
    const containerRef = useRef(null);

    // Create a curvy path using Cubic Bezier curves
    // We'll alternate left and right curves down the page
    const generatePathData = () => {
        const width = 400; // Virtual width of the SVG
        const startX = width / 2;
        let d = `M ${startX} 20`; // Start at top center

        const spacing = 160; // Vertical space between nodes matching the loop

        // We need points for the path to pass through
        // The nodes will sit on these points
        // We'll generate a smooth curve connecting them

        let currentY = 20;
        let side = 1; // 1 for right, -1 for left

        // We pre-calculate node positions based on the path logic
        // This is a simplified "snake" path logic
        // M startX startY 
        // C cp1x cp1y, cp2x cp2y, endx endy

        const pathPoints = []; // To store where to place the nodes

        modules.forEach((_, i) => {
            // Calculate target point for this node
            // Zig-zag pattern
            const xOffset = 120 * side;
            const nextX = startX + xOffset;
            const nextY = currentY + spacing;

            // First node is always center top (handled by move to)
            if (i === 0) {
                pathPoints.push({ x: startX, y: currentY });
            } else {
                pathPoints.push({ x: i % 2 === 0 ? startX + 80 : startX - 80, y: currentY }); // Slight irregular zig zag
            }

            // Update for next loop
            currentY = nextY;
            side *= -1;
        });

        // Actually, let's just make a simpler snake for the SVG path itself
        // M center top -> curve to right -> curve back to center -> curve to left -> back to center

        return { d, pathPoints };
    };

    // Better Approach: Fixed alternating positions
    const getSnakePositions = (count) => {
        const positions = [];
        const xCenter = 45; // Shifted left to address "too much on right" feedback
        const xAmplitude = 20; // Reduced amplitude for tighter mobile view
        const yStart = 50; // 50px top padding
        const yGap = 180; // Distance between levels

        for (let i = 0; i < count; i++) {
            const isCenter = i === 0 || i === count - 1; // Start/End center? No, let's just wave.

            // Wave function: sin wave
            // i=0 -> sin(0) = 0 (Check if we want start centered or offset)
            // Let's make i=0 centered.
            const wave = Math.sin(i * Math.PI / 2); // 0, 1, 0, -1, 0...

            // Adjust so it's not too extreme
            const x = xCenter + (wave * xAmplitude * (i === 0 ? 0 : 1));

            positions.push({
                left: `${x}%`,
                top: yStart + (i * yGap)
            });
        }
        return { positions, totalHeight: yStart + (count * yGap) + 100 };
    };

    const { positions, totalHeight } = getSnakePositions(modules.length);

    // Pre-calculate the ONE true active level index for single blinking/pointer
    // It is the FIRST level that is 'unlocked' but not 'completed'
    // If all are completed, trueActiveIndex will be -1 (no blink)
    const trueActiveIndex = modules.findIndex(m => m.status === 'unlocked' && m.status !== 'completed');

    // Generate Path String connecting these percentages
    // We need to convert % to approximate SVG coordinate space 0-100 for X
    const generateSVGPath = () => {
        if (positions.length < 2) return "";

        let d = `M ${parseFloat(positions[0].left)} ${parseFloat(positions[0].top)}`;

        for (let i = 0; i < positions.length - 1; i++) {
            const curr = positions[i];
            const next = positions[i + 1];

            const currX = parseFloat(curr.left);
            const currY = curr.top;
            const nextX = parseFloat(next.left);
            const nextY = next.top;

            const midY = (currY + nextY) / 2;

            // Cubic Bezier: Start -> Control1 -> Control2 -> End
            // Control points create the curve. 
            // CP1: Keep X same as Start, move Y down
            // CP2: Keep X same as End, move Y up

            d += ` C ${currX} ${midY}, ${nextX} ${midY}, ${nextX} ${nextY}`;
        }
        return d;
    };

    const svgPath = generateSVGPath();

    // --- AUTO START NEXT LEVEL LOGIC ---
    // If autoStartNext prop is true, we find the "trueActiveIndex" and launch it immediately
    useEffect(() => {
        // We need a prop or check for this. It might be better handled in the parent page (Roadmap.jsx)
        // But let's export a helper or just rely on parent to do it.
        // Actually, let's keep it simple: The parent Roadmap.jsx handles the autoStart.
        // We just focus on the click logic here.
    }, []);

    // --- CLICK HANDLER ---
    const handleNodeClick = (module, index) => {
        const isLocked = module.status === 'locked';
        const isCompleted = module.status === 'completed';

        // Visual Logic (Same as render)
        const isFuture = trueActiveIndex !== -1 && index > trueActiveIndex;
        if (isLocked || isFuture) return;

        if (isCompleted) {
            // OPEN REVIEW MODE
            // Check if we have history for this module
            // We need to access context or passed prop. 
            // Expectation: onStartModule handles "Review" vs "Start" based on status or we pass history here.
            // Let's pass the CLICK to parent, parent decides.
            onStartModule(module, true); // true = isReview request
        } else {
            // START NEW
            onStartModule(module, false);
        }
    };

    return (
        <div className="relative w-full max-w-lg mx-auto" style={{ height: totalHeight }}>
            {/* The Winding Path SVG */}
            <svg
                className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible"
                viewBox={`0 0 100 ${totalHeight}`}
                preserveAspectRatio="none"
            >
                {/* Background Path (Dark Trace) */}
                <path
                    d={svgPath}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* Progress Path (Colored) - Optional: Could animate this based on scroll */}
                <path
                    d={svgPath}
                    fill="none"
                    stroke="url(#gradientPath)"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    strokeOpacity="0.3"
                >
                    <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
                </path>

                <defs>
                    <linearGradient id="gradientPath" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#00ff9d" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Level Nodes */}
            {modules.map((module, index) => {
                const isLocked = module.status === 'locked';
                const isCompleted = module.status === 'completed';
                // STRICT Active Check: Must match the found index
                const isCurrent = index === trueActiveIndex;

                // VISUAL FORCING: If we are past the active index, it MUST be locked (even if data says otherwise)
                // This prevents "future completion" glitches visually
                const isFuture = trueActiveIndex !== -1 && index > trueActiveIndex;

                // If isFuture is true, force lock status visually
                const visualLocked = isLocked || isFuture;
                const visualCompleted = !isFuture && isCompleted;

                // Determine styling
                const isActiveScale = isCurrent ? 1.1 : 1;

                return (
                    <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: isActiveScale, opacity: 1 }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                        style={{ left: positions[index].left, top: positions[index].top }}
                    >
                        {/* The Node Button */}
                        <div className="relative group">
                            {/* Pulse Effect -> ONLY for Current (Unlocked but not done) */}
                            {isCurrent && (
                                <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75 duration-1000" />
                            )}

                            {/* Halo for Current */}
                            {isCurrent && (
                                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl scale-150 animate-pulse" />
                            )}

                            <button
                                onClick={() => handleNodeClick(module, index)}
                                className={`
                                    w-20 h-20 rounded-[2rem] flex flex-col items-center justify-center border-[6px] shadow-2xl transition-all duration-300 transform relative z-10
                                    ${visualCompleted
                                        ? 'bg-surface border-secondary/50 text-secondary shadow-secondary/20 cursor-pointer' // Completed (Green Accent)
                                        : isCurrent
                                            ? 'bg-primary border-white text-black shadow-primary/50 hover:scale-105 cursor-pointer' // Current
                                            : 'bg-surface border-white/10 text-gray-500 cursor-not-allowed opacity-100' // Locked
                                    }
                                `}
                            >
                                {visualCompleted ? (
                                    <div className="relative flex flex-col items-center pointer-events-none">
                                        <Check className="w-8 h-8 text-secondary drop-shadow-[0_0_8px_rgba(0,255,157,0.5)] font-bold mb-1" strokeWidth={4} />
                                        <span className="text-[8px] font-bold uppercase tracking-widest text-secondary opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4">Review</span>
                                    </div>
                                ) : visualLocked ? (
                                    <Lock className="w-6 h-6 opacity-40 pointer-events-none" />
                                ) : (
                                    <Play className="w-8 h-8 fill-white text-white ml-1 pointer-events-none" />
                                )}
                            </button>

                            {/* Stars for Completed Levels - CROWN POSITIONING */}
                            {visualCompleted && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 z-20 pointer-events-none">
                                    {/* Arched Crown Effect */}
                                    {[1, 2, 3].map((s) => {
                                        const earned = s <= (module.stars || 3);
                                        // Middle star sits higher
                                        const yOffset = s === 2 ? '-mb-2' : 'mb-0';
                                        const size = s === 2 ? 'w-6 h-6' : 'w-4 h-4';

                                        return (
                                            <Star
                                                key={s}
                                                className={`
                                                    ${size} ${yOffset} drop-shadow-lg transition-all
                                                    ${earned ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-800 text-gray-800 opacity-50'}
                                                `}
                                            />
                                        );
                                    })}
                                </div>
                            )}

                            {/* Tooltip Label */}
                            <div className={`
                                absolute top-full mt-3 left-1/2 -translate-x-1/2 w-40 text-center transition-all duration-300 z-30
                                ${isCurrent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}
                            `}>
                                <div className={`
                                    px-3 py-1.5 rounded-xl text-xs font-bold shadow-xl border backdrop-blur-md
                                    ${isCurrent ? 'bg-primary text-black border-primary' : 'bg-surface/90 text-white border-white/10'}
                                `}>
                                    {module.module}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                );
            })
            }

            {/* Character Avatar (The Fox) */}
            {/* We place the avatar next to the current level */}
            {/* Logic: Find the node that is active (unlocked but not completed, OR last completed) */}
        </div>
    );
};

export default LevelMap;
