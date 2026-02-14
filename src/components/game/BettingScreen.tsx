"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { scenarios } from "@/data/scenarios";
import { clsx } from "clsx";

export default function BettingScreen() {
    const { round, setGameState, setSelectedOption, score } = useGame();

    // Get current scenario based on round (looping logic handles index)
    const scenarioIndex = (round - 1) % scenarios.length;
    const scenario = scenarios[scenarioIndex];

    const handleBet = (option: "A" | "B") => {
        setSelectedOption(option);
        setGameState("CONFIRMATION");
    };

    return (
        <div className="flex flex-col min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header */}
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-xl font-bold text-gray-400">Round {round}</h2>
                    <h1 className="text-2xl font-bold text-white">{scenario.title}</h1>
                </div>
                <div className="glass px-4 py-2 rounded-lg">
                    <span className="text-sm text-gray-400">Current Score: </span>
                    <span className="font-mono text-primary font-bold">{score}</span>
                </div>
            </header>

            {/* Main Arena */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.15,
                            delayChildren: 0.2
                        }
                    }
                }}
                className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 relative min-h-[400px]"
            >
                <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-black/80 backdrop-blur border border-white/10 w-12 h-12 items-center justify-center rounded-full text-sm font-bold text-gray-300 shadow-xl">
                    VS
                </div>

                {/* Option A */}
                <BetCard
                    variant="A"
                    label={scenario.variantA.label}
                    onClick={() => handleBet("A")}
                />

                {/* Option B */}
                <BetCard
                    variant="B"
                    label={scenario.variantB.label}
                    onClick={() => handleBet("B")}
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 text-center text-gray-500 text-sm"
            >
                "اختار بعقلك... مش بذوقك."
            </motion.div>
        </div>
    );
}

function BetCard({ variant, label, onClick }: { variant: "A" | "B"; label: string; onClick: () => void }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { type: "spring", stiffness: 100 }
                }
            }}
            whileHover={{ scale: 1.02 }}
            className="group relative flex flex-col h-full"
        >
            <div className="absolute -top-3 left-4 z-20 px-3 py-1 bg-black border border-white/20 rounded text-xs font-bold uppercase tracking-wider text-gray-300">
                Version {variant}
            </div>

            <div className="flex-1 glass group-hover:border-primary/50 transition-colors min-h-[300px] flex flex-col rounded-2xl overflow-hidden relative">
                {/* Mock Content for now */}
                <div className="flex-1 flex items-center justify-center text-gray-600 p-4">
                    <div className="text-center">
                        <div className="text-6xl mb-4 opacity-20 font-black">{variant}</div>
                        <div className="text-lg font-medium text-gray-400">{label}</div>
                    </div>
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 cursor-pointer" onClick={onClick}>
                    <span className="text-primary font-bold bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">Click to Select</span>
                </div>
            </div>

            <button
                onClick={onClick}
                className={clsx(
                    "mt-4 w-full py-4 rounded-xl font-bold text-lg transition-all",
                    "glass hover:bg-primary hover:text-black hover:border-primary text-gray-300"
                )}
            >
                أراهن على {variant}
            </button>
        </motion.div>
    );
}
