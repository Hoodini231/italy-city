"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { allCities, type CityResult, type CityId } from "@/data/quizData";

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

interface CityCarouselProps {
  onBack: () => void;
  highlightCity?: CityResult;
}

function ImageGallery({ city }: { city: CityResult }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Main image */}
      <motion.div
        className="relative w-full h-56 sm:h-72 rounded-3xl overflow-hidden mb-3"
        style={{ boxShadow: "0 8px 32px rgba(140, 160, 140, 0.15)" }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImg}
            src={city.images[activeImg].url}
            alt={city.images[activeImg].caption}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />

        {/* Caption overlay */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeImg}
            className="absolute bottom-4 left-4 right-4 text-white text-sm font-medium z-20 drop-shadow-lg"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {city.images[activeImg].caption}
          </motion.p>
        </AnimatePresence>

        {/* Image counter */}
        <div
          className="absolute top-3 right-3 px-2 py-0.5 rounded-lg text-xs font-medium z-20"
          style={{ backgroundColor: "rgba(0,0,0,0.4)", color: "rgba(255,255,255,0.8)" }}
        >
          {activeImg + 1} / {city.images.length}
        </div>

        {/* Prev/Next arrows on image */}
        {activeImg > 0 && (
          <motion.button
            onClick={() => setActiveImg(activeImg - 1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center z-20 cursor-pointer text-2xl font-bold"
            style={{ backgroundColor: "rgba(255,255,255,0.85)", color: "#4a5a4a" }}
            whileHover={{ scale: 1.15, backgroundColor: "rgba(255,255,255,0.95)" }}
            whileTap={{ scale: 0.9 }}
          >
            ‹
          </motion.button>
        )}
        {activeImg < city.images.length - 1 && (
          <motion.button
            onClick={() => setActiveImg(activeImg + 1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center z-20 cursor-pointer text-2xl font-bold"
            style={{ backgroundColor: "rgba(255,255,255,0.85)", color: "#4a5a4a" }}
            whileHover={{ scale: 1.15, backgroundColor: "rgba(255,255,255,0.95)" }}
            whileTap={{ scale: 0.9 }}
          >
            ›
          </motion.button>
        )}
      </motion.div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 justify-center">
        {city.images.map((img, i) => (
          <motion.button
            key={i}
            onClick={() => setActiveImg(i)}
            className="relative rounded-xl overflow-hidden cursor-pointer"
            style={{
              width: 80,
              height: 56,
              border: i === activeImg ? "2px solid #8bbca0" : "2px solid transparent",
              opacity: i === activeImg ? 1 : 0.5,
            }}
            whileHover={{ opacity: 1, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function CitySlide({ city, isActive }: { city: CityResult; isActive: boolean }) {
  const geminiUrl = `https://gemini.google.com/app?q=${encodeURIComponent(`I'm planning a trip to ${city.name}, Italy. List the key districts and neighborhoods of ${city.name}, and for each one tell me the top activities, must-see attractions, best local restaurants, and any hidden gems. Also suggest the best time of day to visit each district.`)}`;

  return (
    <motion.div
      className="flex flex-col items-center w-full min-h-screen px-2 sm:px-4 py-8 sm:py-12"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: isActive ? 1 : 0.3, scale: isActive ? 1 : 0.97 }}
      transition={{ duration: 0.4 }}
    >
      {/* Image gallery */}
      <motion.div
        className="w-full"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <ImageGallery city={city} />
      </motion.div>

      {/* Cat mascot + City name & tagline row */}
      <div className="flex items-center gap-4 sm:gap-6 mt-5 mb-4 max-w-2xl w-full justify-center">
        <motion.div
          className="shrink-0"
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.15 }}
        >
          <img
            src={catImages[city.id]}
            alt={`${city.name} cat mascot`}
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain drop-shadow-lg"
          />
        </motion.div>

        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">{city.emoji}</span>
            <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "#4a5a4a" }}>
              {city.name}
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-lg" style={{ backgroundColor: "#eef5ee", color: "#5a7a5a" }}>
              {city.region}
            </span>
          </div>
          <p
            className="text-lg font-semibold bg-gradient-to-r from-[#7cb89e] to-[#7aaec5] bg-clip-text text-transparent"
          >
            {city.tagline}
          </p>
        </motion.div>
      </div>

      {/* Description */}
      <motion.p
        className="max-w-xl text-center leading-relaxed mb-5 text-sm sm:text-base"
        style={{ color: "#7a857a" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {city.showcaseDescription}
      </motion.p>

      {/* Highlights */}
      <motion.div
        className="flex flex-wrap justify-center gap-2 mb-5 max-w-xl"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {city.highlights.map((h) => (
          <span
            key={h}
            className="px-3 py-1 rounded-xl text-xs sm:text-sm font-medium"
            style={{
              backgroundColor: "#eef5ee",
              color: "#5a7a5a",
              border: "1px solid #d4e2c8",
            }}
          >
            {h}
          </span>
        ))}
      </motion.div>

      {/* Fun facts */}
      <motion.div
        className="rounded-2xl p-5 max-w-xl w-full mb-5"
        style={{
          backgroundColor: "#f2efe5",
          border: "1px solid #e8e3d6",
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="font-semibold mb-3 text-sm" style={{ color: "#5a6a5a" }}>
          Fun Facts
        </h3>
        <ul className="space-y-2">
          {city.funFacts.map((fact, i) => (
            <li key={i} className="text-sm flex gap-2" style={{ color: "#8a9088" }}>
              <span style={{ color: "#a8d5ba" }}>✦</span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Best time + Learn more */}
      <motion.div
        className="flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-xs" style={{ color: "#b0b8ae" }}>
          Best time to visit: {city.bestTime}
        </p>

        <motion.a
          href={geminiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-2.5 bg-gradient-to-r from-[#8bbca0] to-[#8ab5cf] text-white text-sm font-semibold rounded-2xl cursor-pointer inline-flex items-center gap-2"
          whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(168,213,186,0.3)" }}
          whileTap={{ scale: 0.97 }}
        >
          Ask Gemini about {city.name}
          <span className="text-base">✨</span>
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default function CityCarousel({ onBack, highlightCity }: CityCarouselProps) {
  const cities = highlightCity
    ? [highlightCity, ...allCities.filter((c) => c.id !== highlightCity.id)]
    : allCities;

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const dragOpacity = useTransform(dragX, [-150, 0, 150], [0.5, 1, 0.5]);

  const goTo = (index: number) => {
    if (index >= 0 && index < cities.length) {
      setCurrentIndex(index);
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x < -threshold && currentIndex < cities.length - 1) {
      goTo(currentIndex + 1);
    } else if (info.offset.x > threshold && currentIndex > 0) {
      goTo(currentIndex - 1);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Top bar */}
      <div
        className="sticky top-0 z-40 backdrop-blur-lg"
        style={{
          backgroundColor: "rgba(250, 248, 242, 0.85)",
          borderBottom: "1px solid #e8e3d6",
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-1 text-sm font-medium cursor-pointer"
            style={{ color: "#8a9a88" }}
            whileHover={{ x: -3, color: "#5a6a5a" }}
            whileTap={{ scale: 0.95 }}
          >
            <span>←</span> Back to Result
          </motion.button>
          <span className="text-sm font-medium" style={{ color: "#b0b8ae" }}>
            {currentIndex + 1} / {cities.length}
          </span>
        </div>

        {/* City dots */}
        <div className="flex justify-center gap-1.5 pb-3 px-4 overflow-x-auto">
          {cities.map((city, i) => (
            <button
              key={city.id}
              onClick={() => goTo(i)}
              className="h-2 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: i === currentIndex ? "24px" : "8px",
                backgroundColor: i === currentIndex ? "#8bbca0" : "#d4e2c8",
              }}
              aria-label={`Go to ${city.name}`}
            />
          ))}
        </div>
      </div>

      {/* Carousel area */}
      <div className="flex-1 overflow-hidden" ref={containerRef}>
        <motion.div
          className="cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          style={{ x: dragX, opacity: dragOpacity }}
        >
          <AnimatePresence mode="wait">
            <CitySlide key={cities[currentIndex].id} city={cities[currentIndex]} isActive />
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom nav arrows */}
      <div
        className="sticky bottom-0 backdrop-blur-lg py-4"
        style={{
          backgroundColor: "rgba(250, 248, 242, 0.85)",
          borderTop: "1px solid #e8e3d6",
        }}
      >
        <div className="flex items-center justify-center gap-8">
          <motion.button
            onClick={() => goTo(currentIndex - 1)}
            disabled={currentIndex === 0}
            className="w-14 h-14 rounded-2xl flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-xl font-bold"
            style={{ backgroundColor: "#eef5ee", color: "#5a7a5a" }}
            whileHover={{ scale: currentIndex > 0 ? 1.1 : 1 }}
            whileTap={{ scale: 0.9 }}
          >
            ←
          </motion.button>

          <div className="text-center min-w-[140px]">
            <p className="text-base font-semibold" style={{ color: "#4a5a4a" }}>
              {cities[currentIndex].name}
            </p>
            <p className="text-sm" style={{ color: "#b0b8ae" }}>
              {cities[currentIndex].emoji}
            </p>
          </div>

          <motion.button
            onClick={() => goTo(currentIndex + 1)}
            disabled={currentIndex === cities.length - 1}
            className="w-14 h-14 rounded-2xl flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-xl font-bold"
            style={{ backgroundColor: "#eef5ee", color: "#5a7a5a" }}
            whileHover={{ scale: currentIndex < cities.length - 1 ? 1.1 : 1 }}
            whileTap={{ scale: 0.9 }}
          >
            →
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
