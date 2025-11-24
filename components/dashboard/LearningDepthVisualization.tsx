"use client";

import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { Brain, TrendingUp, Sparkles } from "lucide-react";
import { calculateLearningDepthIndex } from "@/lib/retention";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function LearningDepthVisualization() {
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const hasCompletedIdentitySurvey = useAppStore((state) => state.hasCompletedIdentitySurvey);
  const hasCompletedMission1 = useAppStore((state) => state.hasCompletedMission1);
  const experimentDay = useExperimentDay();

  const learningDepth = Math.floor(
    calculateLearningDepthIndex(
      dailyEntries,
      0, // TODO: Get from store
      0,
      0,
      0,
      hasCompletedIdentitySurvey,
      hasCompletedMission1
    )
  );

  const maxDepth = 100;
  const depthPercentage = Math.min(100, (learningDepth / maxDepth) * 100);

  // Learning stages
  const getLearningStage = () => {
    if (learningDepth < 10) return { label: "Getting Started", color: "from-gray-400 to-gray-500" };
    if (learningDepth < 25) return { label: "Learning Basics", color: "from-blue-400 to-blue-500" };
    if (learningDepth < 50) return { label: "Understanding Patterns", color: "from-purple-400 to-purple-500" };
    if (learningDepth < 75) return { label: "Deep Insights", color: "from-indigo-400 to-indigo-500" };
    return { label: "Mastery Level", color: "from-pink-400 to-rose-500" };
  };

  const stage = getLearningStage();

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 shadow-lg backdrop-blur-sm relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 animate-pulse" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="relative">
            <Brain className="h-5 w-5 text-indigo-600 animate-float" />
            <Sparkles className="h-3 w-3 text-purple-500 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <h3 className="text-base font-semibold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            My Learning About You
          </h3>
        </div>

        <div className="space-y-4">
          {/* Depth Score */}
          <div>
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {learningDepth}
                </div>
                <div className="text-xs text-gray-500">out of {maxDepth}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-gray-700">{stage.label}</div>
                <div className="text-xs text-gray-500">Stage {Math.floor(learningDepth / 25) + 1} of 4</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`absolute inset-y-0 left-0 bg-gradient-to-r ${stage.color} rounded-full transition-all duration-1000 ease-out shadow-lg`}
                style={{ width: `${depthPercentage}%` }}
              >
                <div className="absolute inset-0 bg-white/30 animate-shimmer" />
              </div>
            </div>
          </div>

          {/* Learning Breakdown */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-200">
            <div className="text-center p-2 rounded-lg bg-white/50">
              <div className="text-lg font-bold text-indigo-600">{dailyEntries.length}</div>
              <div className="text-xs text-gray-600">Days Active</div>
            </div>
            <div className="text-center p-2 rounded-lg bg-white/50">
              <div className="text-lg font-bold text-purple-600">
                {hasCompletedIdentitySurvey ? "✓" : "—"}
              </div>
              <div className="text-xs text-gray-600">Deep Survey</div>
            </div>
          </div>

          {/* Encouragement Message */}
          {learningDepth < 20 && (
            <div className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
              <p className="text-xs text-gray-700 leading-relaxed">
                <TrendingUp className="h-3 w-3 inline mr-1 text-blue-600" />
                Every action you take helps me understand you better. Keep going!
              </p>
            </div>
          )}

          {learningDepth >= 20 && learningDepth < 50 && (
            <div className="p-3 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
              <p className="text-xs text-gray-700 leading-relaxed">
                <Sparkles className="h-3 w-3 inline mr-1 text-purple-600" />
                I'm starting to see patterns in how you operate. This is getting interesting.
              </p>
            </div>
          )}

          {learningDepth >= 50 && (
            <div className="p-3 rounded-lg bg-gradient-to-r from-indigo-50 to-rose-50 border border-indigo-200">
              <p className="text-xs text-gray-700 leading-relaxed">
                <Brain className="h-3 w-3 inline mr-1 text-indigo-600" />
                I've learned a lot about your patterns. My recommendations are getting more precise.
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

