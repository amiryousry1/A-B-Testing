"use client";

import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { ArrowLeft } from "lucide-react";

export default function IntroScreen() {
    const { setGameState } = useGame();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full opacity-50 animate-pulse" />
            </div>

            <div className="z-10 max-w-2xl flex flex-col items-center gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-3 py-1 mb-4 text-sm font-medium border border-primary/30 rounded-full text-primary bg-primary/10">
                        Beta Version
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 tracking-tight">
                        اختبارك الحقيقي في
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            A/B Testing
                        </span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-lg mx-auto leading-relaxed">
                        نسختين. موقع حقيقي. داتا فعلية.
                        <br />
                        اختار صح... أو اخسر الرهان.
                    </p>
                </motion.div>

                <motion.button
                    onClick={() => setGameState("BETTING")}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-8 py-4 bg-primary text-black font-bold text-xl rounded-xl shadow-[0_0_20px_rgba(0,255,157,0.4)] hover:shadow-[0_0_40px_rgba(0,255,157,0.6)] transition-all flex items-center gap-2"
                >
                    ابدأ الرهان
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </motion.button>
            </div>

            {/* Floating Elements Decoration */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 left-20 text-gray-600 font-mono text-sm hidden md:block"
            >
                Conversion Rate: +12.5%
            </motion.div>
            <motion.div
                animate={{
                    y: [0, 20, 0],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-20 right-20 text-gray-600 font-mono text-sm hidden md:block"
            >
                Signups: 2,403
            </motion.div>
        </div>
    );
}
