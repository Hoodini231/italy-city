"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ItalyMap from "./ItalyMap";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [showMap, setShowMap] = useState(false);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cat mascot */}
      <motion.img
        src="/cat.png"
        alt="MeowMeowMia mascot"
        className="w-28 h-28 sm:w-36 sm:h-36 mb-4 drop-shadow-md"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
      />

      {/* App title */}
      <motion.h1
        className="text-5xl sm:text-7xl font-bold mb-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.6 }}
      >
        <span className="bg-gradient-to-r from-[#e87d4e] via-[#d4553a] to-[#7cb89e] bg-clip-text text-transparent">
          MeowMeowMia
        </span>
      </motion.h1>

      <motion.h2
        className="text-2xl sm:text-3xl font-bold mb-4 leading-tight"
        style={{ color: "#4a5a4a" }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.6 }}
      >
        Which Italian City{" "}
        <span className="bg-gradient-to-r from-[#7cb89e] to-[#8bbdd4] bg-clip-text text-transparent">
          Should You Visit?
        </span>
      </motion.h2>

      <motion.p
        className="text-lg sm:text-xl max-w-md mb-8"
        style={{ color: "#8a9088" }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Answer 23 fun questions and discover your perfect Italian destination
        this May. Andiamo!
      </motion.p>

      {/* Start button */}
      <motion.button
        onClick={onStart}
        className="px-10 py-4 bg-gradient-to-r from-[#8bbca0] to-[#8ab5cf] text-white text-xl font-semibold rounded-2xl shadow-md cursor-pointer mb-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        whileHover={{ scale: 1.04, boxShadow: "0 12px 32px rgba(168,213,186,0.35)" }}
        whileTap={{ scale: 0.97 }}
      >
        Start the Quiz
      </motion.button>

      {/* View map button */}
      <motion.button
        onClick={() => setShowMap(true)}
        className="px-5 py-2 rounded-xl text-sm font-medium cursor-pointer border"
        style={{ borderColor: "#d4e2c8", color: "#7a8a7a", backgroundColor: "transparent" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.03, backgroundColor: "#eef3e8" }}
        whileTap={{ scale: 0.97 }}
      >
        View all 15 cities on the map
      </motion.button>

      <motion.div
        className="mt-10 flex gap-4 text-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {["🐱", "🍕", "🏛️", "🍝", "🍦", "😺"].map((emoji, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>

      <ItalyMap isOpen={showMap} onClose={() => setShowMap(false)} />
    </motion.div>
  );
}
