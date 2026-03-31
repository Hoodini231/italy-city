"use client";

import { motion } from "framer-motion";
import type { Question, CityId } from "@/data/quizData";

interface QuizCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (scores: Partial<Record<CityId, number>>) => void;
}

export default function QuizCard({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
}: QuizCardProps) {
  const progress = ((currentIndex) / totalQuestions) * 100;

  return (
    <motion.div
      key={question.id}
      className="flex flex-col items-center justify-center min-h-screen px-6"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -80 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {/* Progress bar */}
      <div className="w-full max-w-lg mb-10">
        <div className="flex justify-between text-sm mb-2" style={{ color: "#a0a89e" }}>
          <span>Question {currentIndex + 1} of {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#ece8dc" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(to right, #a8d5ba, #8bbdd4)" }}
            initial={{ width: `${((currentIndex) / totalQuestions) * 100}%` }}
            animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question */}
      <motion.h2
        className="text-2xl sm:text-4xl font-bold text-center mb-2"
        style={{ color: "#4a5a4a" }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        {question.question}
      </motion.h2>
      <motion.p
        className="mb-8 text-lg"
        style={{ color: "#a0a89e" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        {question.subtitle}
      </motion.p>

      {/* Answer grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
        {question.answers.map((answer, i) => (
          <motion.button
            key={i}
            onClick={() => onAnswer(answer.scores)}
            className="flex items-center gap-3 p-5 rounded-2xl text-left cursor-pointer border-2 transition-colors"
            style={{
              backgroundColor: "#f7f4eb",
              borderColor: "#ece8dc",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            whileHover={{
              scale: 1.03,
              borderColor: "#a8d5ba",
              backgroundColor: "#f0f5ee",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="text-3xl">{answer.emoji}</span>
            <span className="text-base font-medium" style={{ color: "#5a6a5a" }}>
              {answer.text}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
