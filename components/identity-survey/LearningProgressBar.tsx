"use client";

import { Brain, Sparkles } from "lucide-react";

interface LearningProgressBarProps {
  answeredCount: number;
  totalQuestions: number;
}

export default function LearningProgressBar({ answeredCount, totalQuestions }: LearningProgressBarProps) {
  const progressPercentage = (answeredCount / totalQuestions) * 100;
  const isActive = answeredCount > 0;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div className="relative flex-shrink-0">
            {isActive && (
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-lg animate-pulse" />
            )}
            <div className={`relative p-2 rounded-xl transition-all duration-500 ${
              isActive ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-gray-200'
            }`}>
              <Brain className={`h-5 w-5 transition-colors duration-500 ${
                isActive ? 'text-white' : 'text-gray-400'
              }`} />
            </div>
            {isActive && (
              <Sparkles className="h-3 w-3 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
            )}
          </div>

          {/* Progress Bar */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold transition-colors duration-300 ${
                  isActive ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {isActive ? "Evos is learning..." : "Ready to learn"}
                </span>
                {isActive && (
                  <span className="text-xs text-gray-500">
                    {answeredCount} of {totalQuestions} answered
                  </span>
                )}
              </div>
              <span className={`text-sm font-bold transition-colors duration-300 ${
                isActive ? 'text-blue-600' : 'text-gray-400'
              }`}>
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500'
                    : 'bg-gray-300'
                }`}
                style={{ width: `${progressPercentage}%` }}
              >
                {/* Animated shimmer effect */}
                {isActive && (
                  <div className="absolute inset-0 bg-white/30 animate-shimmer" />
                )}
              </div>
              {/* Glow effect when active */}
              {isActive && progressPercentage > 0 && (
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-blue-400/50 blur-md transition-all duration-700"
                  style={{ width: `${progressPercentage}%` }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




