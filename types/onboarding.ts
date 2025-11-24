export type FocusArea =
  | "Productivity & Focus"
  | "Mental Clarity / Emotional Balance"
  | "Financial Growth"
  | "Relationship / Communication"
  | "Health & Fitness"
  | "Career or Academic Success"
  | "Self-Discipline & Fitness";

export type DecisionStyle =
  | "I trust my instincts"
  | "I analyze data and logic"
  | "I ask for advice from people I trust"
  | "I procrastinate until I have no choice"
  | "I act fast and fix things later";

export type GuidanceStyle =
  | "Direct and honest – I prefer tough love"
  | "Balanced – challenge me, but with encouragement"
  | "Gentle and reflective – I need empathy first";

export interface OnboardingData {
  focusArea?: FocusArea;
  decisionStyle?: DecisionStyle;
  nightThoughts?: string;
  ninetyDayMilestone?: string;
  guidanceStyle?: GuidanceStyle;
}

