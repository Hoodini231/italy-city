"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import type { CityResult, CityId } from "@/data/quizData";
import ItalyMap from "./ItalyMap";

const catImages: Record<CityId, string> = {
  rome: "/cats/rome.png",
  florence: "/cats/florence.png",
  venice: "/cats/venice.png",
  naples: "/cats/naples.png",
  milan: "/cats/milan.png",
  amalfi: "/cats/amalfi_coast.png",
  "cinque-terre": "/cats/cinque_terre.png",
  siena: "/cats/siena.png",
  bologna: "/cats/bologna.png",
  verona: "/cats/verona.png",
  palermo: "/cats/palermo.png",
  "lake-como": "/cats/lake_como.png",
  turin: "/cats/turin.png",
  capri: "/cats/capri.png",
  matera: "/cats/matera.png",
};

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
          className="mb-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
        >
          <img
            src={catImages[result.id]}
            alt={`${result.name} cat mascot`}
            className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-lg"
          />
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

        {/* Share to Telegram */}
        <motion.a
          href={`https://t.me/share/url?url=${encodeURIComponent(typeof window !== "undefined" ? `${window.location.origin}${catImages[result.id]}` : "")}&text=${encodeURIComponent(`Meow-meow-mia, here we go again! I just got ${result.name}! ${result.emoji}\n\nApparently my soul is made of ${result.name === "Naples" ? "pizza dough and chaos" : result.name === "Rome" ? "ancient ruins and espresso" : result.name === "Venice" ? "canal water and romance" : result.name === "Milan" ? "fashion and overpriced coffee" : result.name === "Florence" ? "Renaissance art and leather goods" : result.name === "Bologna" ? "pasta and strong opinions" : result.name === "Amalfi Coast" ? "lemon zest and cliffside vibes" : result.name === "Cinque Terre" ? "colorful houses and hiking sweat" : result.name === "Verona" ? "Shakespeare drama and wine" : result.name === "Palermo" ? "cannoli and controlled chaos" : result.name === "Lake Como" ? "George Clooney energy and boat rides" : result.name === "Turin" ? "chocolate and mystery" : result.name === "Capri" ? "sunscreen and main character energy" : result.name === "Matera" ? "cave dwellings and ancient wisdom" : "vibes and carbs"}. I don't make the rules.\n\nFind your Italian city: ${typeof window !== "undefined" ? window.location.origin : ""}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 px-4 py-1.5 rounded-xl text-xs font-medium cursor-pointer inline-flex items-center gap-1.5"
          style={{ backgroundColor: "#d4eef8", color: "#5a8a9a" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.04, boxShadow: "0 4px 12px rgba(0,136,204,0.15)" }}
          whileTap={{ scale: 0.97 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          Share to Telegram
        </motion.a>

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
