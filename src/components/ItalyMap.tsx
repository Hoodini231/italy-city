"use client";

import { motion, AnimatePresence } from "framer-motion";
import { allCities, type CityResult } from "@/data/quizData";

interface ItalyMapProps {
  highlightCity?: CityResult;
  isOpen: boolean;
  onClose: () => void;
}

export default function ItalyMap({ highlightCity, isOpen, onClose }: ItalyMapProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100]"
            style={{ backgroundColor: "rgba(250,248,242,0.85)", backdropFilter: "blur(8px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg rounded-3xl p-6 pt-4 overflow-hidden"
              style={{
                backgroundColor: "#f7f4eb",
                border: "1px solid #e0ddd2",
                boxShadow: "0 20px 60px rgba(100,120,100,0.15)",
              }}
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold" style={{ color: "#4a5a4a" }}>
                  15 Cities to Explore
                </h2>
                <motion.button
                  onClick={onClose}
                  className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer text-sm"
                  style={{ backgroundColor: "#ece8dc", color: "#7a857a" }}
                  whileHover={{ scale: 1.1, backgroundColor: "#e0ddd2" }}
                  whileTap={{ scale: 0.9 }}
                >
                  ✕
                </motion.button>
              </div>

              {/* Map container */}
              <div className="relative w-full mx-auto" style={{ aspectRatio: "0.85" }}>
                <svg
                  viewBox="0 0 400 470"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Detailed Italy mainland */}
                  <motion.path
                    d="
                      M 108 20 C 115 15, 125 12, 140 10 C 155 8, 165 15, 175 12
                      C 185 9, 195 14, 205 10 C 215 6, 230 8, 240 15
                      C 248 20, 255 18, 262 22 C 270 28, 265 35, 258 38
                      C 252 40, 260 48, 268 52 C 278 58, 285 50, 292 55
                      C 298 60, 290 68, 282 72 C 275 75, 280 82, 275 88
                      C 270 95, 260 90, 255 96 C 248 104, 240 100, 235 108
                      C 228 118, 222 112, 218 120 C 212 130, 220 136, 225 142
                      C 232 150, 238 158, 245 165 C 252 172, 260 178, 265 188
                      C 270 198, 275 208, 280 218 C 285 228, 292 238, 295 248
                      C 298 258, 290 265, 285 272 C 280 280, 278 288, 282 296
                      C 286 304, 290 312, 285 320 C 280 328, 272 332, 268 340
                      C 264 348, 258 355, 250 358 C 242 361, 236 356, 232 348
                      C 228 340, 222 335, 216 330 C 210 325, 204 320, 200 328
                      C 196 336, 190 330, 185 325 C 180 320, 175 312, 168 305
                      C 160 296, 155 288, 150 278 C 145 268, 148 256, 155 246
                      C 162 236, 158 224, 152 214 C 146 204, 138 194, 132 184
                      C 126 174, 120 164, 115 152 C 110 140, 108 128, 110 116
                      C 112 104, 108 92, 104 80 C 100 68, 96 56, 100 44
                      C 104 32, 104 26, 108 20 Z
                    "
                    fill="#d4e2c8"
                    fillOpacity={0.5}
                    stroke="#92bfa0"
                    strokeWidth={1.5}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                  />

                  {/* Sicily */}
                  <motion.path
                    d="
                      M 185 405 C 195 395, 215 390, 235 392
                      C 255 394, 270 400, 275 410
                      C 280 420, 270 430, 255 435
                      C 240 440, 220 438, 205 432
                      C 190 426, 180 415, 185 405 Z
                    "
                    fill="#d4e2c8"
                    fillOpacity={0.45}
                    stroke="#92bfa0"
                    strokeWidth={1.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  />

                  {/* Sardinia */}
                  <motion.path
                    d="
                      M 72 240 C 78 225, 92 220, 100 228
                      C 108 236, 110 252, 108 268
                      C 106 284, 98 298, 88 300
                      C 78 302, 68 290, 66 274
                      C 64 258, 66 248, 72 240 Z
                    "
                    fill="#d4e2c8"
                    fillOpacity={0.4}
                    stroke="#92bfa0"
                    strokeWidth={1.5}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  />

                  {/* Subtle grid lines for reference */}
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#d4e2c8" strokeWidth={0.3} strokeDasharray="4 8" />
                  <line x1="200" y1="0" x2="200" y2="470" stroke="#d4e2c8" strokeWidth={0.3} strokeDasharray="4 8" />
                </svg>

                {/* City pins with labels */}
                {allCities.map((city, i) => {
                  const isHighlighted = highlightCity?.id === city.id;
                  // Map positions scaled to 400x470 viewbox
                  const px = city.mapPosition.x;
                  const py = city.mapPosition.y;
                  return (
                    <motion.div
                      key={city.id}
                      className="absolute group"
                      style={{
                        left: `${px}%`,
                        top: `${py}%`,
                        transform: "translate(-50%, -50%)",
                        zIndex: isHighlighted ? 30 : 10,
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.06, type: "spring", stiffness: 400, damping: 20 }}
                    >
                      {/* Pulse ring for highlighted */}
                      {isHighlighted && (
                        <motion.div
                          className="absolute rounded-full"
                          style={{
                            width: 32,
                            height: 32,
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)",
                            backgroundColor: "#7cb89e",
                          }}
                          animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Pin */}
                      <div
                        className="relative z-10 flex items-center justify-center"
                        style={{
                          width: isHighlighted ? 14 : 10,
                          height: isHighlighted ? 14 : 10,
                          borderRadius: "50%",
                          backgroundColor: isHighlighted ? "#5a9e78" : "#8bbca0",
                          border: `2px solid ${isHighlighted ? "#4a8a68" : "#f7f4eb"}`,
                          boxShadow: isHighlighted
                            ? "0 0 12px rgba(90,158,120,0.5)"
                            : "0 1px 4px rgba(0,0,0,0.12)",
                        }}
                      />

                      {/* Always-visible label */}
                      <div
                        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap"
                        style={{
                          top: isHighlighted ? -22 : -18,
                          fontSize: isHighlighted ? 11 : 9,
                          fontWeight: isHighlighted ? 700 : 500,
                          color: isHighlighted ? "#3a6a4a" : "#6a7a6a",
                          textShadow: "0 0 4px rgba(247,244,235,0.9), 0 0 8px rgba(247,244,235,0.7)",
                        }}
                      >
                        {city.name}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Legend */}
              {highlightCity && (
                <motion.div
                  className="mt-3 flex items-center justify-center gap-4 text-xs"
                  style={{ color: "#8a9088" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#5a9e78" }} />
                    Your result
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#8bbca0" }} />
                    Other cities
                  </span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
