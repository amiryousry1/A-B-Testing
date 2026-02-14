"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GameProvider, useGame } from "@/context/GameContext";
import IntroScreen from "@/components/game/IntroScreen";
import BettingScreen from "@/components/game/BettingScreen";
import ConfirmationModal from "@/components/game/ConfirmationModal";
import ResultScreen from "@/components/game/ResultScreen";
import LearningScreen from "@/components/game/LearningScreen";
import ScoreScreen from "@/components/game/ScoreScreen";

function GameContainer() {
  const { gameState } = useGame();

  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 relative overflow-x-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <AnimatePresence mode="wait">
        {gameState === "INTRO" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="w-full absolute inset-0"
          >
            <IntroScreen />
          </motion.div>
        )}

        {(gameState === "BETTING" || gameState === "CONFIRMATION") && (
          <motion.div
            key="betting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full min-h-screen relative"
          >
            <BettingScreen />
            <AnimatePresence>
              {gameState === "CONFIRMATION" && <ConfirmationModal />}
            </AnimatePresence>
          </motion.div>
        )}

        {gameState === "RESULT" && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="w-full min-h-screen relative"
          >
            <ResultScreen />
          </motion.div>
        )}

        {gameState === "LEARNING" && (
          <motion.div
            key="learning"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="w-full min-h-screen relative"
          >
            <LearningScreen />
          </motion.div>
        )}

        {gameState === "SCORE" && (
          <motion.div
            key="score"
            initial={{ opacity: 0, rotateX: 90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="w-full min-h-screen relative"
          >
            <ScoreScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function Home() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  );
}
