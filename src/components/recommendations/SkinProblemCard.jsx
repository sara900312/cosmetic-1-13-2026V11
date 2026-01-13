import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles } from "lucide-react";

export const SkinProblemCard = ({ problem, isSelected, onSelect }) => {
  const [hoveredImage, setHoveredImage] = useState(null);

  if (!problem) return null;

  const hasImages = {
    morning: !!problem.morning_image_url,
    evening: !!problem.evening_image_url,
    special: !!problem.special_care_image_url,
  };

  const handleClick = () => {
    onSelect(problem.id);
  };

  const displayName = problem.name_ar || problem.name_en || "منتج";

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`relative w-full rounded-2xl overflow-hidden transition-all duration-300 group ${
        isSelected
          ? "ring-4 ring-pink-500 shadow-xl"
          : "shadow-lg hover:shadow-xl border-2 border-gray-200 hover:border-pink-400"
      }`}
    >
      {/* Card Container */}
      <div className="relative bg-white h-80 flex flex-col overflow-hidden">
        {/* Main Image */}
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-pink-100 to-rose-100">
          {problem.card_image_url ? (
            <img
              src={problem.card_image_url}
              alt={displayName}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              {problem.emoji || "🧴"}
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          {/* Selection Indicator */}
          <AnimatePresence>
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute top-3 right-3 w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          {/* Text Content */}
          <div className="text-left">
            <div className="flex items-start gap-2 mb-2">
              {problem.emoji && (
                <span className="text-2xl flex-shrink-0 mt-1">{problem.emoji}</span>
              )}
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-sm leading-snug">
                  {displayName}
                </h3>
                {problem.name_en && problem.name_ar && (
                  <p className="text-xs text-gray-600 font-medium">
                    {problem.name_en}
                  </p>
                )}
              </div>
            </div>
            {problem.description && (
              <p className="text-xs text-gray-600 line-clamp-2 mt-2">
                {problem.description}
              </p>
            )}
          </div>

          {/* Image indicators */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-200">
            {hasImages.morning && (
              <motion.div
                whileHover={{ scale: 1.2 }}
                title="صورة الصباح"
                className="flex items-center justify-center w-7 h-7 rounded-full bg-yellow-100 text-yellow-700 shadow-sm cursor-help"
                onMouseEnter={() => setHoveredImage("morning")}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <Sun size={14} />
              </motion.div>
            )}
            {hasImages.evening && (
              <motion.div
                whileHover={{ scale: 1.2 }}
                title="صورة المساء"
                className="flex items-center justify-center w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 shadow-sm cursor-help"
                onMouseEnter={() => setHoveredImage("evening")}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <Moon size={14} />
              </motion.div>
            )}
            {hasImages.special && (
              <motion.div
                whileHover={{ scale: 1.2 }}
                title="صورة العناية الخاصة"
                className="flex items-center justify-center w-7 h-7 rounded-full bg-purple-100 text-purple-700 shadow-sm cursor-help"
                onMouseEnter={() => setHoveredImage("special")}
                onMouseLeave={() => setHoveredImage(null)}
              >
                <Sparkles size={14} />
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Hover Image Preview Popover */}
      <AnimatePresence>
        {hoveredImage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50"
          >
            <div className="relative">
              <img
                src={
                  hoveredImage === "morning"
                    ? problem.morning_image_url
                    : hoveredImage === "evening"
                    ? problem.evening_image_url
                    : problem.special_care_image_url
                }
                alt={`${hoveredImage} image`}
                className="w-32 h-32 object-cover rounded-lg shadow-xl border-2 border-white"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
