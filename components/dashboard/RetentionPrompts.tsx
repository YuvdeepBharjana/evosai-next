"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { calculateCurrentStreak, calculateLearningDepthIndex, isUserAtRisk, getRetentionMessage, shouldShowWeeklySnapshot } from "@/lib/retention";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function RetentionPrompts() {
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const experimentDay = useExperimentDay();
  const lastActiveDate = useAppStore((state) => state.lastActiveDate);
  const updateLastActive = useAppStore((state) => state.updateLastActive);
  const hasCompletedIdentitySurvey = useAppStore((state) => state.hasCompletedIdentitySurvey);
  const hasCompletedMission1 = useAppStore((state) => state.hasCompletedMission1);

  const [retentionMessage, setRetentionMessage] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [learningDepth, setLearningDepth] = useState(0);
  const [showWeeklySnapshot, setShowWeeklySnapshot] = useState(false);

  useEffect(() => {
    // Update last active date
    updateLastActive();

    // Calculate retention metrics
    const currentStreak = calculateCurrentStreak(dailyEntries);
    const ldi = calculateLearningDepthIndex(
      dailyEntries,
      0, // TODO: Get from store when implemented
      0,
      0,
      0,
      hasCompletedIdentitySurvey,
      hasCompletedMission1
    );

    setStreak(currentStreak);
    setLearningDepth(Math.floor(ldi));

    // Check if user is at risk
    const message = getRetentionMessage(dailyEntries, experimentDay, lastActiveDate || undefined);
    setRetentionMessage(message);

    // Check if should show weekly snapshot
    setShowWeeklySnapshot(shouldShowWeeklySnapshot(experimentDay));
  }, [dailyEntries, experimentDay, lastActiveDate, hasCompletedIdentitySurvey, hasCompletedMission1, updateLastActive]);

  // Don't show anything if user is active and doing well
  if (!retentionMessage && !showWeeklySnapshot && streak === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* Streak Counter */}
      {streak > 0 && (
        <Card className="p-4 rounded-2xl border border-slate-200/60 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">Current Streak</p>
              <p className="text-2xl font-bold text-gray-900">{streak} {streak === 1 ? "day" : "days"}</p>
            </div>
            {streak >= 7 && (
              <div className="text-xs text-gray-600 bg-white px-3 py-1 rounded-full">
                🔥 Week milestone
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Learning Depth Tracker */}
      {learningDepth > 0 && (
        <Card className="p-4 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
          <p className="text-sm text-gray-900">
            I've learned <span className="font-semibold">{learningDepth}</span> patterns about you so far.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            The more I learn, the better I can help you optimize your processes.
          </p>
        </Card>
      )}

      {/* Retention Message (At Risk) */}
      {retentionMessage && (
        <Card className="p-4 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
          <p className="text-sm text-gray-900 leading-relaxed">{retentionMessage}</p>
        </Card>
      )}

      {/* Weekly Snapshot Prompt */}
      {showWeeklySnapshot && (
        <Card className="p-5 rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md">
          <h3 className="text-base font-semibold text-gray-900 mb-2">Weekly Learning Snapshot</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            I've been studying how you operate this week. Want to see what I've learned about you?
          </p>
          <Button
            variant="default"
            size="sm"
            className="rounded-full"
            onClick={() => {
              // TODO: Navigate to weekly snapshot page
              console.log("Navigate to weekly snapshot");
            }}
          >
            View What I've Learned
          </Button>
        </Card>
      )}
    </div>
  );
}

