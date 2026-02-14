"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { RotateCcw, Share2 } from "lucide-react";

export default function ScoreScreen() {
    const { score, resetGame } = useGame();

    // Simple ranking logic
    let rank = "Beginner Tester";
    if (score >= 100) rank = "Growth Thinker";
    if (score >= 200) rank = "Conversion Beast 🔥";

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center max-w-lg mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
            >
                <h1 className="text-4xl font-bold mb-8 text-white">النتيجة النهائية</h1>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

                    <p className="text-gray-400 mb-2 uppercase tracking-widest text-sm">رصيدك النهائي</p>
                    <div className="text-6xl font-mono font-bold text-primary mb-6 shadow-primary drop-shadow-[0_0_15px_rgba(0,255,157,0.3)]">
                        {score}
                    </div>

                    <div className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 text-gray-300 text-sm mb-2">
                        Game Rank
                    </div>
                    <h2 className="text-2xl font-bold text-secondary">{rank}</h2>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={resetGame}
                        className="w-full py-4 bg-primary text-black font-bold text-xl rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                    >
                        <RotateCcw className="w-5 h-5" />
                        رهان جديد
                    </button>

                    <button
                        className="w-full py-4 bg-white/5 text-white font-bold text-xl rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                    >
                        <Share2 className="w-5 h-5" />
                        شارك نتيجتك
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
