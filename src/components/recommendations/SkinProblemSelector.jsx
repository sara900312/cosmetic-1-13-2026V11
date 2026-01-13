import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export const SkinProblemSelector = ({
  problems = [],
  selected = null,
  onSelect = () => {},
  isLoading = false,
}) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [localSelected, setLocalSelected] = useState(selected || (problems.length > 0 ? problems[0].id : null));

  const selectedProblem = problems.find(p => p.id === localSelected) || problems[0];

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        <div className="w-full aspect-video rounded-2xl bg-gray-200 animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-gray-200 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-gray-600">لم يتم العثور على مشاكل بشرة</p>
      </div>
    );
  }

  const handleProblemSelect = (problem) => {
    setLocalSelected(problem.id);
    onSelect(problem.id);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Large Featured Image */}
      <motion.div
        key={selectedProblem?.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full relative rounded-3xl overflow-hidden border-4 border-pink-300 shadow-2xl group"
        style={{ aspectRatio: "16 / 9" }}
      >
        {selectedProblem && selectedProblem.morning_image_url && (
          <>
            <img
              src={selectedProblem.morning_image_url}
              alt={selectedProblem.name_ar || selectedProblem.name_en}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="max-w-2xl"
              >
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                  {selectedProblem.name_ar || selectedProblem.name_en}
                </h2>
                {selectedProblem.name_en && (
                  <p className="text-xl md:text-2xl text-gray-100 drop-shadow-md">
                    {selectedProblem.name_en}
                  </p>
                )}
                {selectedProblem.description && (
                  <p className="text-base md:text-lg text-gray-200 mt-4 drop-shadow-md max-w-xl mx-auto">
                    {selectedProblem.description}
                  </p>
                )}
              </motion.div>
            </div>
          </>
        )}
      </motion.div>

      {/* Small Selector Buttons */}
      <div className="w-full">
        <p className="text-gray-600 text-sm font-medium mb-4">اختاري مشكلة أخرى:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {problems.map((problem, index) => {
            const isSelected = localSelected === problem.id;
            const hasImage = problem.morning_image_url || problem.evening_image_url;

            return (
              <motion.button
                key={problem.id}
                onClick={() => handleProblemSelect(problem)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setHoveredId(problem.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative w-full aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer group ${
                  isSelected
                    ? "border-pink-500 shadow-lg shadow-pink-300 ring-2 ring-pink-400"
                    : "border-gray-300 hover:border-pink-300 hover:shadow-md"
                }`}
              >
                {/* Background image */}
                {hasImage && (
                  <>
                    <img
                      src={problem.morning_image_url || problem.evening_image_url}
                      alt={problem.name_ar || problem.name_en}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </>
                )}

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-end p-2">
                  <p className="font-semibold text-white text-xs drop-shadow-lg text-center line-clamp-2">
                    {problem.name_ar || problem.name_en}
                  </p>
                </div>

                {/* Morning/Evening indicators */}
                <AnimatePresence>
                  {hoveredId === problem.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-1 right-1 flex gap-0.5"
                    >
                      {problem.morning_image_url && (
                        <div
                          title="صورة الصباح"
                          className="bg-yellow-400 text-white rounded-full p-0.5 shadow-lg"
                        >
                          <Sun size={12} />
                        </div>
                      )}
                      {problem.evening_image_url && (
                        <div
                          title="صورة المساء"
                          className="bg-indigo-600 text-white rounded-full p-0.5 shadow-lg"
                        >
                          <Moon size={12} />
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Selection checkmark */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 left-1 w-5 h-5 bg-pink-600 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
