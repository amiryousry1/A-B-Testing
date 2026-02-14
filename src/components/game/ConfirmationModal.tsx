"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";

export default function ConfirmationModal() {
    const { setGameState, selectedOption } = useGame();

    if (!selectedOption) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-zinc-900 border border-white/10 p-8 rounded-2xl max-w-md w-full text-center shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" />

                <h2 className="text-3xl font-bold mb-4 text-white">متأكد؟</h2>
                <p className="text-gray-400 mb-8 text-lg">
                    الرهان ده مفيش رجوع فيه 😈
                    <br />
                    انت اخترت <span className="text-primary font-bold">النسخة {selectedOption}</span>
                </p>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => setGameState("RESULT")}
                        className="w-full py-4 bg-primary text-black font-bold text-xl rounded-xl hover:brightness-110 transition-all shadow-[0_0_15px_rgba(0,255,157,0.3)]"
                    >
                        ثابت على قراري
                    </button>

                    <button
                        onClick={() => setGameState("BETTING")}
                        className="w-full py-3 bg-white/5 text-gray-400 font-medium rounded-xl hover:bg-white/10 transition-all"
                    >
                        راجع اختياري
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
