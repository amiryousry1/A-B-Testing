"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type GameState =
    | "INTRO"
    | "BETTING"
    | "CONFIRMATION"
    | "RESULT"
    | "LEARNING"
    | "SCORE";

interface GameContextType {
    gameState: GameState;
    setGameState: (state: GameState) => void;
    score: number;
    setScore: (score: (prev: number) => number) => void;
    round: number;
    nextRound: () => void;
    resetGame: () => void;
    selectedOption: "A" | "B" | null;
    setSelectedOption: (option: "A" | "B" | null) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
    const [gameState, setGameState] = useState<GameState>("INTRO");
    const [score, setScore] = useState(0);
    const [round, setRound] = useState(1);
    const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);

    const nextRound = () => {
        setRound((prev) => prev + 1);
        setSelectedOption(null);
    };

    const resetGame = () => {
        setScore(0);
        setRound(1);
        setGameState("INTRO");
        setSelectedOption(null);
    };

    return (
        <GameContext.Provider
            value={{
                gameState,
                setGameState,
                score,
                setScore,
                round,
                nextRound,
                resetGame,
                selectedOption,
                setSelectedOption,
            }}
        >
            {children}
        </GameContext.Provider>
    );
}

export function useGame() {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error("useGame must be used within a GameProvider");
    }
    return context;
}
