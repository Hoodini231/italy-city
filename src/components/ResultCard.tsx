"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import type { CityResult } from "@/data/quizData";
import ItalyMap from "./ItalyMap";

interface ResultCardProps {
  result: CityResult;
  onRetake: () => void;
  onShowcase: () => void;
}

interface FoodConfettiPiece {
  id: number;
  emoji: string;
  x: number;
  rotation: number;
  delay: number;
  size: number;
  wobble: number;
}

function FoodConfetti() {
  const [pieces, setPieces] = useState<FoodConfettiPiece[]>([]);

  useEffect(() => {
    const foodEmojis = [
      "🍕", "🍝", "🍦", "🍕", "🍨", "🍝", "🍕", "🍦",
      "🍝", "🍕", "🍨", "🍦", "🍕", "🍝", "🍦", "🍕",
      "🍨", "🍝", "🍕", "🍦", "🍝", "🍨", "🍕", "🍦",
      "🍕", "🍝", "🍦", "🍨", "🍕", "🍝", "🍦", "🍕",
      "🍝", "🍨", "🍦", "🍕", "🍝", "🍦", "🍨", "🍕",
    ];
    const generated: FoodConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      emoji: foodEmojis[i % foodEmojis.length],
      x: Math.random() * 100,
      rotation: Math.random() * 360,
      delay: Math.random() * 1.5,
      size: Math.random() * 14 + 18,
      wobble: (Math.random() - 0.5) * 100,
    }));
    setPieces(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute select-none"
          style={{
            left: `${piece.x}%`,
            top: -40,
            fontSize: piece.size,
          }}
          initial={{ y: -40, rotate: 0, opacity: 1 }}
          animate={{
            y: typeof window !== "undefined" ? window.innerHeight + 40 : 900,
            x: [0, piece.wobble, -piece.wobble / 2, piece.wobble / 3, 0],
            rotate: piece.rotation + 720,
            opacity: [1, 1, 1, 0.8, 0],
          }}
          transition={{
            duration: 3.5 + Math.random() * 1.5,
            delay: piece.delay,
            ease: "easeIn",
          }}
        >
          {piece.emoji}
        </motion.div>
      ))}
    </div>
  );
}

export default function ResultCard({ result, onRetake, onShowcase }: ResultCardProps) {
  const [showMap, setShowMap] = useState(false);
  const openMap = useCallback(() => setShowMap(true), []);
  const closeMap = useCallback(() => setShowMap(false), []);

  return (
    <>
      <FoodConfetti />
      <motion.div
        className="flex flex-col items-center justify-center min-h-screen px-6 text-center py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-8xl mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
        >
          {result.emoji}
        </motion.div>

        <motion.p
          className="text-lg mb-2"
          style={{ color: "#a0a89e" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          You should visit...
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-7xl font-bold mb-3 bg-gradient-to-r from-[#7cb89e] to-[#7aaec5] bg-clip-text text-transparent"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {result.name}
        </motion.h1>

        <motion.p
          className="text-xl font-medium mb-6"
          style={{ color: "#6a7a6a" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {result.tagline}
        </motion.p>

        <motion.p
          className="max-w-md mb-8 leading-relaxed"
          style={{ color: "#8a9088" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {result.description}
        </motion.p>

        <motion.div
          className="rounded-2xl p-6 max-w-md w-full mb-8"
          style={{ backgroundColor: "#f2efe5" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <h3 className="font-semibold mb-3" style={{ color: "#5a6a5a" }}>
            Fun Facts
          </h3>
          <ul className="text-left space-y-2">
            {result.funFacts.map((fact, i) => (
              <motion.li
                key={i}
                className="text-sm flex gap-2"
                style={{ color: "#8a9088" }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 + i * 0.15 }}
              >
                <span style={{ color: "#a8d5ba" }}>✦</span>
                <span>{fact}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <motion.button
            onClick={onRetake}
            className="px-8 py-3 font-semibold rounded-2xl cursor-pointer border-2"
            style={{ borderColor: "#d4e2c8", color: "#5a6a5a", backgroundColor: "#f7f4eb" }}
            whileHover={{ scale: 1.04, backgroundColor: "#eef3e8" }}
            whileTap={{ scale: 0.97 }}
          >
            Retake Quiz
          </motion.button>

          <motion.button
            onClick={onShowcase}
            className="px-8 py-3 bg-gradient-to-r from-[#8bbca0] to-[#8ab5cf] text-white font-semibold rounded-2xl cursor-pointer"
            whileHover={{ scale: 1.04, boxShadow: "0 10px 28px rgba(168,213,186,0.3)" }}
            whileTap={{ scale: 0.97 }}
          >
            Explore All Cities
          </motion.button>
        </motion.div>

        {/* View on map button */}
        <motion.button
          onClick={openMap}
          className="mt-4 px-5 py-2 rounded-xl text-sm font-medium cursor-pointer border"
          style={{ borderColor: "#d4e2c8", color: "#7a8a7a", backgroundColor: "transparent" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          whileHover={{ scale: 1.03, backgroundColor: "#eef3e8" }}
          whileTap={{ scale: 0.97 }}
        >
          View on the map
        </motion.button>
      </motion.div>

      <ItalyMap isOpen={showMap} onClose={closeMap} highlightCity={result} />
    </>
  );
}
