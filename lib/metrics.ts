import type { DailyEntry, Metrics } from "@/types/daily";

/**
 * Calculate Identity Alignment Score (0-100)
 * Based on protocol adherence, consistency, and identity alignment
 */
export function calculateIAS(entries: DailyEntry[]): number {
  let score = 50; // Base score

  if (entries.length === 0) return score;

  const recentEntries = entries.slice(-7); // Last 7 days
  const today = entries[entries.length - 1];

  if (!today) return score;

  // Protocol completion bonus (15 points)
  if (today.eveningReflection?.protocolFollowed) {
    score += 15;
  }

  // Morning intent bonus (10 points)
  if (today.morningIntent && today.morningIntent.length > 0) {
    score += 10;
  }

  // Streak bonus (up to 20 points)
  let streak = 0;
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i];
    if (entry && entry.morningIntent && entry.morningIntent.length > 0) {
      streak++;
    } else {
      break;
    }
  }
  score += Math.min(20, Math.log(streak + 1) * 5);

  // Consistency bonus (up to 15 points)
  const completedDays = recentEntries.filter(
    (e) => e.eveningReflection?.protocolFollowed
  ).length;
  score += Math.min(15, (completedDays / 7) * 15);

  return Math.min(100, Math.round(score));
}

/**
 * Calculate Decision Quality Index (0-10)
 * Based on process ratings from midday decisions
 */
export function calculateDQI(entries: DailyEntry[]): number {
  const decisions = entries
    .filter((e) => e.middayDecision)
    .map((e) => e.middayDecision!);

  if (decisions.length === 0) return 5.0; // Neutral baseline

  const recentDecisions = decisions.slice(-5); // Last 5 decisions

  let totalScore = 0;
  for (const decision of recentDecisions) {
    const { clarity, options, facts, emotion, rushedPenalty } =
      decision.processRatings;
    // Weighted average: clarity and facts matter more
    const score =
      (clarity * 0.3 + options * 0.2 + facts * 0.3 + emotion * 0.2) -
      rushedPenalty;
    totalScore += Math.max(0, Math.min(10, score));
  }

  return Math.round((totalScore / recentDecisions.length) * 10) / 10;
}

/**
 * Calculate Consistency Execution Rate (0-100%)
 * Based on protocol adherence, especially after setbacks
 */
export function calculateCXR(entries: DailyEntry[]): number {
  if (entries.length === 0) return 0;

  const recentEntries = entries.slice(-14); // Last 14 days

  if (recentEntries.length === 0) return 0;

  let completed = 0;
  let afterSetbackCompleted = 0;
  let setbacks = 0;

  for (let i = 0; i < recentEntries.length; i++) {
    const entry = recentEntries[i];
    const prevEntry = i > 0 ? recentEntries[i - 1] : null;

    // Check if previous day had high stress (setback)
    const hadSetback =
      prevEntry &&
      prevEntry.eveningReflection &&
      prevEntry.eveningReflection.spike >= 7;

    if (hadSetback) {
      setbacks++;
      if (entry.eveningReflection?.protocolFollowed) {
        afterSetbackCompleted++;
      }
    }

    if (entry.eveningReflection?.protocolFollowed) {
      completed++;
    }
  }

  const baseRate = (completed / recentEntries.length) * 100;

  // Bonus for consistency after setbacks (up to 20% boost)
  let setbackBonus = 0;
  if (setbacks > 0) {
    const setbackRecoveryRate = (afterSetbackCompleted / setbacks) * 100;
    setbackBonus = Math.min(20, setbackRecoveryRate * 0.2);
  }

  return Math.min(100, Math.round(baseRate + setbackBonus));
}

/**
 * Calculate all metrics from daily entries
 */
export function calculateAllMetrics(entries: DailyEntry[]): Metrics {
  return {
    ias: calculateIAS(entries),
    dqi: calculateDQI(entries),
    cxr: calculateCXR(entries),
    lastUpdated: new Date().toISOString(),
  };
}

