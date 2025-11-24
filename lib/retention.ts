/**
 * Retention Strategy Functions
 * Focus on learning depth, habit formation, and perceived value
 */

import type { DailyEntry } from "@/types/daily";

/**
 * Calculate Learning Depth Index (LDI)
 * Higher LDI = more switching cost = higher retention
 */
export function calculateLearningDepthIndex(
  dailyEntries: DailyEntry[],
  environmentBias: number = 0,
  bodyBias: number = 0,
  reflectionBias: number = 0,
  autonomyScore: number = 0,
  identitySurveyCompleted: boolean = false,
  mission1Completed: boolean = false
): number {
  // Base score from entries (each day = 1 point)
  let score = dailyEntries.length;

  // Bonus for onboarding completion
  if (identitySurveyCompleted) score += 10;
  if (mission1Completed) score += 5;

  // Bonus for pattern learning (bias tracking)
  score += Math.floor((environmentBias + bodyBias + reflectionBias) / 3);
  score += Math.floor(autonomyScore / 5);

  // Bonus for consistency (streak bonus)
  const streak = calculateCurrentStreak(dailyEntries);
  if (streak >= 7) score += 10;
  if (streak >= 14) score += 20;
  if (streak >= 30) score += 30;

  return Math.min(100, score); // Cap at 100
}

/**
 * Calculate current streak (consecutive days with entries)
 */
export function calculateCurrentStreak(dailyEntries: DailyEntry[]): number {
  if (dailyEntries.length === 0) return 0;

  // Sort by date (newest first)
  const sorted = [...dailyEntries].sort((a, b) => b.date.localeCompare(a.date));

  let streak = 0;
  const today = new Date().toISOString().split("T")[0];
  let expectedDate = today;

  for (const entry of sorted) {
    // Check if entry matches expected date (allowing for grace days)
    const entryDate = new Date(entry.date);
    const expectedDateObj = new Date(expectedDate);
    const daysDiff = Math.floor((expectedDateObj.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDiff === 0 || daysDiff === 1) {
      // Entry is today or yesterday (grace day)
      streak++;
      // Move expected date back
      const prevDate = new Date(expectedDate);
      prevDate.setDate(prevDate.getDate() - 1);
      expectedDate = prevDate.toISOString().split("T")[0];
    } else if (daysDiff > 1) {
      // Gap too large, streak broken
      break;
    }
  }

  return streak;
}

/**
 * Calculate if user should see weekly snapshot
 * Returns true on Days 7, 14, 21, 30
 */
export function shouldShowWeeklySnapshot(experimentDay: number): boolean {
  return experimentDay === 7 || experimentDay === 14 || experimentDay === 21 || experimentDay === 30;
}

/**
 * Check if user is at risk of churn
 * Risk factors: No activity for 2+ days, low learning depth, no streak
 */
export function isUserAtRisk(
  dailyEntries: DailyEntry[],
  experimentDay: number,
  lastActiveDate?: string
): boolean {
  // Check days since last activity
  if (lastActiveDate) {
    const lastActive = new Date(lastActiveDate);
    const today = new Date();
    const daysSinceActive = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));

    if (daysSinceActive >= 2 && experimentDay <= 7) {
      return true; // Early stage, 2+ days inactive = risk
    }
    if (daysSinceActive >= 4 && experimentDay <= 14) {
      return true; // Mid stage, 4+ days inactive = risk
    }
    if (daysSinceActive >= 7) {
      return true; // Any stage, 7+ days inactive = risk
    }
  }

  // Check learning depth (low LDI = risk)
  const ldi = calculateLearningDepthIndex(dailyEntries);
  if (experimentDay >= 7 && ldi < 5) {
    return true; // Week 1+ but still very low learning depth
  }

  // Check streak (no streak after 3 days = risk)
  const streak = calculateCurrentStreak(dailyEntries);
  if (experimentDay >= 3 && streak === 0) {
    return true; // No streak after 3 days = risk
  }

  return false;
}

/**
 * Get retention message based on risk level
 */
export function getRetentionMessage(
  dailyEntries: DailyEntry[],
  experimentDay: number,
  lastActiveDate?: string
): string | null {
  if (!isUserAtRisk(dailyEntries, experimentDay, lastActiveDate)) {
    return null;
  }

  const streak = calculateCurrentStreak(dailyEntries);
  const ldi = calculateLearningDepthIndex(dailyEntries);

  if (experimentDay <= 3 && dailyEntries.length === 0) {
    return "I'm here when you're ready. Today I can learn something new about you.";
  }

  if (streak > 0 && streak < 3) {
    return `You're on a ${streak}-day streak. One more day and you'll hit your first milestone.`;
  }

  if (ldi > 0) {
    return `I've learned ${Math.floor(ldi)} patterns about you so far. Want to see what I've noticed?`;
  }

  if (experimentDay <= 7) {
    return "I'm still learning about you. Each day you show up teaches me something new.";
  }

  return "I noticed you haven't been around. Here's what I've learned about you so far...";
}

/**
 * Get onboarding completion status
 * Returns completion percentage and missing steps
 */
export function getOnboardingStatus(
  hasOnboardingData: boolean,
  hasCompletedIdentitySurvey: boolean,
  hasCompletedMission1: boolean
): {
  completed: boolean;
  percentage: number;
  missingSteps: string[];
} {
  const steps = [
    { name: "Basic onboarding", completed: hasOnboardingData },
    { name: "Identity survey", completed: hasCompletedIdentitySurvey },
    { name: "Mission 1", completed: hasCompletedMission1 },
  ];

  const completedCount = steps.filter((s) => s.completed).length;
  const percentage = Math.floor((completedCount / steps.length) * 100);
  const missingSteps = steps.filter((s) => !s.completed).map((s) => s.name);

  return {
    completed: completedCount === steps.length,
    percentage,
    missingSteps,
  };
}




