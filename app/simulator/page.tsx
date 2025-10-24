"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import MRIViewer from "@/components/MRIViewer";
import ParameterSliders from "@/components/ParameterSliders";

interface Case {
  id: string;
  title: string;
  targets: {
    TR: number;
    TE: number;
    FlipAngle: number;
  };
  weights: {
    TR: number;
    TE: number;
    FlipAngle: number;
  };
  difficulty: string;
  bodyRegion: string;
}

function SimulatorContent() {
  const searchParams = useSearchParams();
  const caseId = searchParams.get("caseId") || "brain_t1";
  
  const [currentCase, setCurrentCase] = useState<Case | null>(null);
  const [tr, setTR] = useState(1000);
  const [te, setTE] = useState(50);
  const [flipAngle, setFlipAngle] = useState(90);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [score, setScore] = useState(0);

  // Load case data
  useEffect(() => {
    async function loadCase() {
      try {
        const response = await fetch("/cases.json");
        const cases: Case[] = await response.json();
        const foundCase = cases.find((c) => c.id === caseId);
        if (foundCase) {
          setCurrentCase(foundCase);
        }
      } catch (error) {
        console.error("Error loading case:", error);
      }
    }
    loadCase();
  }, [caseId]);

  // Reset parameters
  const handleReset = () => {
    setTR(1000);
    setTE(50);
    setFlipAngle(90);
  };

  // Calculate score
  const handleSubmit = () => {
    if (!currentCase) return;

    const { targets, weights } = currentCase;
    const trError = Math.abs(tr - targets.TR) * weights.TR;
    const teError = Math.abs(te - targets.TE) * weights.TE;
    const faError = Math.abs(flipAngle - targets.FlipAngle) * weights.FlipAngle;
    
    const totalError = trError + teError + faError;
    const calculatedScore = Math.max(0, Math.min(100, 100 - totalError));
    
    setScore(Math.round(calculatedScore * 10) / 10);
    setShowScoreModal(true);
  };

  if (!currentCase) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl font-semibold text-gray-900">Loading case...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {currentCase.title}
          </h1>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {currentCase.bodyRegion}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
              {currentCase.difficulty}
            </span>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - MRI Viewer (2/3 width) */}
          <div className="lg:col-span-2 space-y-6">
            <MRIViewer caseId={caseId} tr={tr} te={te} flipAngle={flipAngle} />

            {/* Target Parameters Display */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                🎯 Target Parameters
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="text-3xl font-bold text-green-700">
                    {currentCase.targets.TR}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">TR (ms)</div>
                </div>
                <div className="text-center p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="text-3xl font-bold text-green-700">
                    {currentCase.targets.TE}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">TE (ms)</div>
                </div>
                <div className="text-center p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="text-3xl font-bold text-green-700">
                    {currentCase.targets.FlipAngle}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Flip Angle (°)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Parameter Controls (1/3 width) */}
          <div className="lg:col-span-1">
            <ParameterSliders
              tr={tr}
              te={te}
              flipAngle={flipAngle}
              onTRChange={setTR}
              onTEChange={setTE}
              onFlipAngleChange={setFlipAngle}
              onReset={handleReset}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      </div>

      {/* Score Modal */}
      {showScoreModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 animate-[fadeIn_0.3s_ease-out]">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
              Your Score
            </h3>
            
            <div className="text-center mb-6">
              <div className={`text-7xl font-bold mb-2 ${
                score >= 90 ? "text-green-600" :
                score >= 70 ? "text-blue-600" :
                score >= 50 ? "text-yellow-600" :
                "text-red-600"
              }`}>
                {score}
              </div>
              <div className="text-gray-600 text-lg">out of 100</div>
            </div>

            {/* Parameter Comparison */}
            <div className="mb-6 space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">TR</span>
                <div className="text-right">
                  <div className="text-base font-bold text-gray-900">
                    {tr} ms
                  </div>
                  <div className="text-xs text-gray-500">
                    Target: {currentCase.targets.TR} ms
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">TE</span>
                <div className="text-right">
                  <div className="text-base font-bold text-gray-900">
                    {te} ms
                  </div>
                  <div className="text-xs text-gray-500">
                    Target: {currentCase.targets.TE} ms
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                <span className="text-sm font-semibold text-gray-700">
                  Flip Angle
                </span>
                <div className="text-right">
                  <div className="text-base font-bold text-gray-900">
                    {flipAngle}°
                  </div>
                  <div className="text-xs text-gray-500">
                    Target: {currentCase.targets.FlipAngle}°
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Message */}
            <div className={`p-4 rounded-lg mb-6 border-2 ${
              score >= 90 ? "bg-green-50 border-green-300" :
              score >= 70 ? "bg-blue-50 border-blue-300" :
              score >= 50 ? "bg-yellow-50 border-yellow-300" :
              "bg-red-50 border-red-300"
            }`}>
              <p className={`text-base font-semibold text-center ${
                score >= 90 ? "text-green-800" :
                score >= 70 ? "text-blue-800" :
                score >= 50 ? "text-yellow-800" :
                "text-red-800"
              }`}>
                {score >= 90
                  ? "🎉 Excellent! You nailed the parameters!"
                  : score >= 70
                  ? "👍 Good job! Close to optimal parameters."
                  : score >= 50
                  ? "📚 Keep practicing! Review the target values."
                  : "💪 Try again! Check the target parameters."}
              </p>
            </div>

            <button
              onClick={() => setShowScoreModal(false)}
              className="w-full bg-teslamr-blue text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-md"
            >
              Continue Practicing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SimulatorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xl font-semibold text-gray-900">
              Loading simulator...
            </div>
          </div>
        </div>
      }
    >
      <SimulatorContent />
    </Suspense>
  );
}
