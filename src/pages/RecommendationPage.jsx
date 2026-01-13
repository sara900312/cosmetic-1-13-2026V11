import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, RotateCcw } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SkinProblemsGrid } from "@/components/recommendations/SkinProblemsGrid";
import { RoutineTypeSelector } from "@/components/recommendations/RoutineTypeSelector";
import { ProductRecommendations } from "@/components/recommendations/ProductRecommendations";
import { useSkinProblems } from "@/hooks/useSkinProblems";
import { useRoutineTypes } from "@/hooks/useRoutineTypes";
import { useRecommendedProducts } from "@/hooks/useRecommendedProducts";
import { Button } from "@/components/ui/button";

const STEPS = {
  SKIN_PROBLEMS: 1,
  ROUTINE_TYPE: 2,
  PRODUCTS: 3,
};

const RecommendationPage = () => {
  const [currentStep, setCurrentStep] = useState(STEPS.SKIN_PROBLEMS);
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [selectedRoutine, setSelectedRoutine] = useState(null);

  // Fetch data
  const { data: skinProblems = [], isLoading: loadingProblems } = useSkinProblems();
  const { data: routineTypes = [], isLoading: loadingRoutines } = useRoutineTypes(
    selectedProblems?.[0]
  );
  const { data: products = [], isLoading: loadingProducts } = useRecommendedProducts(
    selectedProblems?.[0],
    selectedRoutine
  );

  // Get selected problem data for display
  const selectedProblemData = useMemo(() => {
    if (!selectedProblems || selectedProblems.length === 0) return null;
    return skinProblems.find((p) => p.id === selectedProblems[0]);
  }, [selectedProblems, skinProblems]);

  // Handlers
  const handleProblemSelect = useCallback((problemIds) => {
    setSelectedProblems(problemIds);
    if (problemIds && problemIds.length > 0) {
      setSelectedRoutine(null); // Reset routine when changing problem
      setCurrentStep(STEPS.ROUTINE_TYPE);
    }
  }, []);

  const handleRoutineSelect = useCallback((routine) => {
    setSelectedRoutine(routine);
    setCurrentStep(STEPS.PRODUCTS);
  }, []);

  const handleReset = useCallback(() => {
    setCurrentStep(STEPS.SKIN_PROBLEMS);
    setSelectedProblems([]);
    setSelectedRoutine(null);
  }, []);

  const handleBack = useCallback(() => {
    if (currentStep === STEPS.ROUTINE_TYPE) {
      setCurrentStep(STEPS.SKIN_PROBLEMS);
      setSelectedRoutine(null);
    } else if (currentStep === STEPS.PRODUCTS) {
      setCurrentStep(STEPS.ROUTINE_TYPE);
      setSelectedRoutine(null);
    }
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Header />

      <AnimatePresence mode="wait">
        {currentStep === STEPS.SKIN_PROBLEMS ? (
          <motion.div
            key="skin-problems"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[calc(100vh-80px)] py-12 px-4 md:px-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Hero Section */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-16"
              >
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                  🧴 أداة التوصيات الذكية
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  اختاري مشكلة بشرتك وسنساعدك في إيجاد أفضل المنتجات المناسبة لك
                </p>
              </motion.div>

              {/* Step indicator */}
              <div className="flex justify-center items-center gap-4 mb-12">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="h-1 w-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full"
                />
                <span className="text-sm font-semibold text-pink-600">
                  الخطوة 1: مشكلة البشرة
                </span>
              </div>

              {/* Skin Problems Grid */}
              <SkinProblemsGrid
                problems={skinProblems}
                selectedProblems={selectedProblems}
                onSelect={handleProblemSelect}
                isLoading={loadingProblems}
                allowMultiSelect={false}
              />
            </div>
          </motion.div>
        ) : currentStep === STEPS.ROUTINE_TYPE ? (
          <motion.div
            key="routine-type"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-[calc(100vh-80px)] py-12 px-4 md:px-6"
          >
            <div className="max-w-6xl mx-auto">
              {/* Back Button */}
              <motion.button
                onClick={handleBack}
                whileHover={{ x: -4 }}
                className="mb-8 text-pink-600 hover:text-pink-700 font-semibold flex items-center gap-2 transition-colors"
              >
                <ChevronRight className="h-5 w-5 rotate-180" />
                عودة
              </motion.button>

              {/* Selected Problem Info */}
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mb-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-pink-100 to-rose-100 border-2 border-pink-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                  {selectedProblemData?.emoji && (
                    <span className="text-5xl mb-4 md:mb-0">
                      {selectedProblemData.emoji}
                    </span>
                  )}
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      {selectedProblemData?.name_ar || selectedProblemData?.name_en}
                    </h2>
                    {selectedProblemData?.description && (
                      <p className="text-gray-700">
                        {selectedProblemData.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Step indicator */}
              <div className="flex justify-center items-center gap-4 mb-12">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  className="h-1 w-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full"
                />
                <span className="text-sm font-semibold text-pink-600">
                  الخطوة 2: نوع الروتين
                </span>
              </div>

              {/* Routine Type Selector */}
              <RoutineTypeSelector
                routines={routineTypes}
                selected={selectedRoutine}
                onSelect={handleRoutineSelect}
                isLoading={loadingRoutines}
                selectedProblem={selectedProblemData}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="products"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="min-h-[calc(100vh-80px)] py-12 px-4 md:px-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button
                  onClick={handleBack}
                  whileHover={{ x: -4 }}
                  className="text-pink-600 hover:text-pink-700 font-semibold flex items-center gap-2 transition-colors"
                >
                  <ChevronRight className="h-5 w-5 rotate-180" />
                  عودة
                </motion.button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  ابدأ من جديد
                </Button>
              </div>

              {/* Selection Summary */}
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mb-12"
              >
                <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-pink-100 to-rose-100 border-2 border-pink-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="flex items-center gap-4">
                      {selectedProblemData?.emoji && (
                        <span className="text-4xl">
                          {selectedProblemData.emoji}
                        </span>
                      )}
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          {selectedProblemData?.name_ar || selectedProblemData?.name_en}
                        </h2>
                        <p className="text-pink-700 font-medium mt-1">
                          روتين {selectedRoutine === "morning" ? "صباحي" : selectedRoutine === "night" ? "ليلي" : "خاص"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-700 font-medium">
                        المنتجات المناسبة:
                      </p>
                      <p className="text-4xl font-bold text-pink-600">
                        {products.length}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Products Grid */}
              <ProductRecommendations
                products={products}
                skinProblem={selectedProblemData?.name_ar}
                routineType={selectedRoutine}
                isLoading={loadingProducts}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default RecommendationPage;
