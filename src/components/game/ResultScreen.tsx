"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { scenarios } from "@/data/scenarios";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti"; // We need to install this or implement simple confetti

export default function ResultScreen() {
    const { round, selectedOption, setGameState, setScore } = useGame();

    const scenarioIndex = (round - 1) % scenarios.length;
    const scenario = scenarios[scenarioIndex];

    const isWin = selectedOption === scenario.winner;

    useEffect(() => {
        if (isWin) {
            setScore((prev) => prev + 100);
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#00ff9d', '#bd00ff', '#ffffff']
            });
        }
    }, [isWin, setScore]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="mb-8"
            >
                <span className="text-8xl block mb-4">
                    {isWin ? "🎉" : "💀"}
                </span>
                <h1 className={`text-5xl md:text-7xl font-bold mb-2 ${isWin ? "text-primary drop-shadow-[0_0_20px_rgba(0,255,157,0.5)]" : "text-destructive drop-shadow-[0_0_20px_rgba(255,0,85,0.5)]"}`}>
                    {isWin ? "كسبت!" : "خسرت!"}
                </h1>
                <p className="text-2xl text-gray-300 font-medium">
                    {isWin ? "عاش يا وحش، جبتها صح." : "حظ أوفر المرة الجاية..."}
                </p>
            </motion.div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl max-w-2xl w-full backdrop-blur-sm">
                <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-2">الحقيقة</h2>
                <div className="text-4xl font-bold mb-4">
                    <span className={scenario.winner === "A" ? "text-primary" : "text-white"}>
                        نسخة A
                    </span>
                    <span className="mx-4 text-gray-600">vs</span>
                    <span className={scenario.winner === "B" ? "text-primary" : "text-white"}>
                        نسخة B
                    </span>
                </div>

                <p className="text-2xl mb-6">
                    الفايز هو <span className="text-primary font-bold text-3xl">نسخة {scenario.winner}</span>
                </p>

                <div className="bg-black/40 p-6 rounded-xl border border-white/5 mb-8">
                    <p className="text-xl">
                        حققت <span className="text-primary font-bold">{scenario.stats.conversionDiff}</span> زيادة في
                        <br />
                        <span className="text-secondary">{scenario.stats.metric}</span>
                    </p>
                </div>

                <button
                    onClick={() => setGameState("LEARNING")}
                    className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors w-full md:w-auto"
                >
                    اعرف السبب 👇
                </button>
            </div>
        </div>
    );
}
