"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { questions, calculateResult, type CityId, type CityResult } from "@/data/quizData";
import StartScreen from "@/components/StartScreen";
import QuizCard from "@/components/QuizCard";
import ResultCard from "@/components/ResultCard";
import CityCarousel from "@/components/CityCarousel";
import FloatingFun from "@/components/FloatingFun";

type Screen = "start" | "quiz" | "result" | "showcase";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Partial<Record<CityId, number>>>({});
  const [result, setResult] = useState<CityResult | null>(null);

  const handleStart = useCallback(() => {
    setScreen("quiz");
    setQuestionIndex(0);
    setScores({});
    setResult(null);
  }, []);

  const handleAnswer = useCallback(
    (answerScores: Partial<Record<CityId, number>>) => {
      const newScores = { ...scores };
      for (const [city, points] of Object.entries(answerScores) as [CityId, number][]) {
        newScores[city] = (newScores[city] || 0) + points;
      }
      setScores(newScores);

      if (questionIndex + 1 < questions.length) {
        setQuestionIndex(questionIndex + 1);
      } else {
        setResult(calculateResult(newScores));
        setScreen("result");
      }
    },
    [scores, questionIndex]
  );

  const handleRetake = useCallback(() => {
    setScreen("start");
    setQuestionIndex(0);
    setScores({});
    setResult(null);
  }, []);

  const handleShowcase = useCallback(() => {
    setScreen("showcase");
  }, []);

  const handleBackToResult = useCallback(() => {
    setScreen("result");
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <FloatingFun />
      <AnimatePresence mode="wait">
        {screen === "start" && <StartScreen key="start" onStart={handleStart} />}
        {screen === "quiz" && (
          <QuizCard
            key={`q-${questionIndex}`}
            question={questions[questionIndex]}
            currentIndex={questionIndex}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {screen === "result" && result && (
          <ResultCard
            key="result"
            result={result}
            onRetake={handleRetake}
            onShowcase={handleShowcase}
          />
        )}
        {screen === "showcase" && (
          <CityCarousel
            key="showcase"
            onBack={handleBackToResult}
            highlightCity={result ?? undefined}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
