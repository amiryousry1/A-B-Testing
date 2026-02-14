"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { scenarios } from "@/data/scenarios";
import { ArrowLeft } from "lucide-react";

export default function LearningScreen() {
    const { round, nextRound, setGameState } = useGame();

    const scenarioIndex = (round - 1) % scenarios.length;
    const scenario = scenarios[scenarioIndex];

    const handleNext = () => {
        // Check if we finished all rounds.
        // round start at 1. If round >= scenarios.length, it means we just finished the last scenario.
        if (round >= scenarios.length) {
            setGameState("SCORE");
        } else {
            nextRound();
            setGameState("BETTING");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h2 className="text-secondary font-bold text-xl mb-4 uppercase tracking-widest">تحليل النتيجة</h2>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">ليه {scenario.winner === "A" ? "A" : "B"} كسبت؟</h1>

                <div className="grid gap-4 text-right max-w-2xl mx-auto">
                    {scenario.insights.map((insight, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-4"
                        >
                            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                                {idx + 1}
                            </span>
                            <p className="text-lg text-gray-200">{insight}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl mb-12 max-w-2xl w-full">
                <h3 className="text-primary font-bold mb-2 flex items-center gap-2">
                    💡 Expert Tip
                </h3>
                <p className="text-gray-300">
                    "المستخدم الحقيقي مش دايمًا بيفكر زيك. دايما جرب واختبر فرضياتك."
                </p>
            </div>

            <button
                onClick={handleNext}
                className="group relative px-8 py-4 bg-white text-black font-bold text-xl rounded-xl hover:bg-gray-200 transition-all flex items-center gap-2"
            >
                {round >= scenarios.length ? "شوف النتيجة" : "الجولة اللي بعدها"}
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
        </div>
    );
}
