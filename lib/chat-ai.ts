import type { OnboardingData } from "@/types/onboarding";
import type { Metrics, DailyEntry } from "@/types/daily";

/**
 * Send message to backend API
 */
export type EvosResponse = {
  message: string;
  task: string;
  actionSteps?: string[]; // Step 1, Step 2, Step 3
  insight: string;
  nextStep: string;
};

/**
 * Send message to assistant (operator mode - plain text)
 */
export async function sendMessageToAssistant(
  message: string,
  onboardingData?: OnboardingData,
  metrics?: Metrics,
  todayEntry?: DailyEntry | null,
  cognitiveMap?: Array<{
    situation: string;
    autopilotReaction: string;
    desiredIdentityBehavior: string;
    hiddenCost: string;
  }>,
  identitySurveyAnswers?: Array<{
    id: string;
    section: string;
    question: string;
    answer: string;
  }>,
  sessionId?: string
): Promise<{ reply: string; sessionId?: string; messages?: Array<{ id: string; role: string; content: string; timestamp: string }> }> {
  const context: Record<string, unknown> = {};

  if (onboardingData) {
    if (onboardingData.focusArea) context.focusArea = onboardingData.focusArea;
    if (onboardingData.ninetyDayMilestone) context.ninetyDayMilestone = onboardingData.ninetyDayMilestone;
    if (onboardingData.guidanceStyle) context.guidanceStyle = onboardingData.guidanceStyle;
    if (onboardingData.decisionStyle) context.decisionStyle = onboardingData.decisionStyle;
  }

  if (metrics) {
    context.ias = metrics.ias;
    context.dqi = metrics.dqi;
    context.cxr = metrics.cxr;
  }

  if (todayEntry) {
    if (todayEntry.morningIntent) context.morningIntent = todayEntry.morningIntent;
    if (todayEntry.eveningReflection) {
      context.protocolCompleted = todayEntry.eveningReflection.protocolFollowed;
      context.spike = todayEntry.eveningReflection.spike;
      context.timeToBaseline = todayEntry.eveningReflection.baselineHours;
    }
  }

  if (cognitiveMap && cognitiveMap.length > 0) {
    context.cognitiveMap = cognitiveMap;
  }

  if (identitySurveyAnswers && identitySurveyAnswers.length > 0) {
    context.identitySurveyAnswers = identitySurveyAnswers;
  }

  try {
    // Get CSRF token from cookie
    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("evos_csrf="))
      ?.split("=")[1];

    const response = await fetch("/api/assistant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
      body: JSON.stringify({ input: message, context, sessionId }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Request failed");
      let error;
      try {
        error = JSON.parse(errorText);
      } catch {
        error = { error: errorText || "Request failed" };
      }
      console.error("Assistant API error:", error, "Status:", response.status);
      throw new Error(error.error || error.details || "Failed to get response");
    }

    const data = await response.json();
    
    // Assistant mode returns { reply, sessionId, messages }
    if (data.reply) {
      return data;
    }
    
    throw new Error("Invalid response format");
  } catch (error) {
    console.error("Assistant API error:", error);
    throw error;
  }
}

/**
 * Send message to mentor (structured cognitive session - JSON format)
 */
export async function sendMessageToServer(
  message: string,
  onboardingData?: OnboardingData,
  metrics?: Metrics,
  todayEntry?: DailyEntry | null,
  cognitiveMap?: Array<{
    situation: string;
    autopilotReaction: string;
    desiredIdentityBehavior: string;
    hiddenCost: string;
  }>,
  identitySurveyAnswers?: Array<{
    id: string;
    section: string;
    question: string;
    answer: string;
  }>,
  sessionId?: string
): Promise<EvosResponse & { sessionId?: string; messages?: Array<{ id: string; role: string; content: string; timestamp: string }> }> {
  const context: Record<string, unknown> = {};

  if (onboardingData) {
    if (onboardingData.focusArea) context.focusArea = onboardingData.focusArea;
    if (onboardingData.ninetyDayMilestone) context.ninetyDayMilestone = onboardingData.ninetyDayMilestone;
    if (onboardingData.guidanceStyle) context.guidanceStyle = onboardingData.guidanceStyle;
    if (onboardingData.decisionStyle) context.decisionStyle = onboardingData.decisionStyle;
  }

  if (metrics) {
    context.ias = metrics.ias;
    context.dqi = metrics.dqi;
    context.cxr = metrics.cxr;
  }

  if (todayEntry) {
    if (todayEntry.morningIntent) context.morningIntent = todayEntry.morningIntent;
    if (todayEntry.eveningReflection) {
      context.protocolCompleted = todayEntry.eveningReflection.protocolFollowed;
      context.spike = todayEntry.eveningReflection.spike;
      context.timeToBaseline = todayEntry.eveningReflection.baselineHours;
    }
  }

  if (cognitiveMap && cognitiveMap.length > 0) {
    context.cognitiveMap = cognitiveMap;
  }

  if (identitySurveyAnswers && identitySurveyAnswers.length > 0) {
    context.identitySurveyAnswers = identitySurveyAnswers;
  }

  try {
    // Get CSRF token from cookie
    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("evos_csrf="))
      ?.split("=")[1];

    const response = await fetch("/api/mentor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
      body: JSON.stringify({ input: message, context, sessionId }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Request failed" }));
      throw new Error(error.error || "Failed to get response");
    }

    const data = await response.json();
    
    // Handle new structured response format
    if (data.message && data.task && data.insight && data.nextStep) {
      return data as EvosResponse;
    }
    
    // Fallback for old format (backward compatibility)
    if (data.reply) {
      return {
        message: data.reply,
        task: "Take one small action that matters to you today.",
        insight: "Every choice you make teaches me something about your patterns.",
        nextStep: "I'll observe what you choose and adjust accordingly.",
      };
    }
    
    throw new Error("Invalid response format");
  } catch (error) {
    console.error("Chat API error:", error);
    throw error;
  }
}

/**
 * Simulated AI responses based on user data (fallback)
 * TODO: Remove once backend is fully integrated
 */
export function getAIMessage(
  userMessage: string,
  onboardingData?: OnboardingData,
  metrics?: Metrics
): string {
  const message = userMessage.toLowerCase();

  // Check for greeting patterns
  if (message.match(/^(hi|hello|hey|good morning|good afternoon)/)) {
    return "Hello. Let's focus on what matters today. What decision do you need to make?";
  }

  // Check for metrics questions
  if (message.match(/score|metrics|ias|dqi|cxr|how.*doing|walking.*talk|how.*decide|rhythm/)) {
    if (!metrics) {
      return "I'm still learning about you. Complete a few days of actions so I can see your patterns.";
    }

    const { ias, dqi, cxr } = metrics;

    if (ias >= 80) {
      return `I've noticed you're walking your talk — your actions match who you want to become. That's ${ias} out of 100. Keep it up.`;
    } else if (ias >= 60) {
      return `I see you're mostly consistent — ${ias} out of 100. You're on track, with some drift here and there. What's one small thing you can lock in today?`;
    } else {
      return `I notice there's a gap between who you say you want to be and how you're acting — ${ias} out of 100. What's one thing you can do today to close that gap?`;
    }
  }

  // Check for decision-related queries
  if (message.match(/decision|choose|should i|what.*do|help.*decide/)) {
    const style = onboardingData?.decisionStyle;

    if (style?.includes("instincts")) {
      return "Trust your instincts, but first: what does your protocol say? Check if this decision aligns with your 90-day milestone.";
    } else if (style?.includes("data")) {
      return "You prefer data-driven decisions. List the facts, options, and consequences. What does the data tell you?";
    } else if (style?.includes("advice")) {
      return "You seek counsel. That's wise. But first: what would your future self — the one who's achieved your milestone — do?";
    } else {
      return "Before deciding, ask: Does this move you toward your 90-day milestone, or away from it?";
    }
  }

  // Check for protocol questions
  if (message.match(/protocol|routine|what.*should|next step|guidance/)) {
    return "Your protocol: Morning intent → Midday decision log → Evening reflection. Which one are you stuck on?";
  }

  // Check for setback/struggle patterns
  if (message.match(/struggle|stuck|failed|missed|can't|can't|difficult|hard/)) {
    const style = onboardingData?.guidanceStyle;

    if (style?.includes("tough love")) {
      return "Setbacks are data points, not identity. What did you learn? Now execute your protocol today — no excuses.";
    } else if (style?.includes("gentle")) {
      return "It's okay to struggle. Your protocol exists to guide you back. What's one small step you can take right now?";
    } else {
      return "You had a setback. That's part of the process. I'm learning how you recover — what's your next move?";
    }
  }

  // Check for reflection prompts
  if (message.match(/reflect|think|review|today|how.*feel/)) {
    return "Good. Reflection is part of your protocol. What decision did you make today? Did it align with your identity?";
  }

  // Check for focus area references
  if (message.match(/productivity|focus|mental|emotional|financial|health|fitness|career|discipline/)) {
    const focus = onboardingData?.focusArea;
    if (focus) {
      return `You're focused on ${focus}. How is today's progress toward that goal? What's blocking you?`;
    }
    return "What area are you trying to improve? Connect it to your protocol.";
  }

  // Default responses based on guidance style
  const style = onboardingData?.guidanceStyle;
  
  if (style?.includes("tough love")) {
    return "Be specific. What exactly do you need help with? Vague questions get vague answers.";
  } else if (style?.includes("gentle")) {
    return "I'm listening. Can you tell me more about what's on your mind?";
  } else {
    return "Let's dig deeper. What's the real question behind this?";
  }
}

/**
 * Get contextual system message based on user data
 */
export function getSystemContext(
  onboardingData?: OnboardingData,
  metrics?: Metrics
): string {
  const parts: string[] = [];

  if (onboardingData?.focusArea) {
    parts.push(`Focus Area: ${onboardingData.focusArea}`);
  }

  if (onboardingData?.ninetyDayMilestone) {
    parts.push(`90-Day Milestone: ${onboardingData.ninetyDayMilestone}`);
  }

  if (metrics) {
    parts.push(
      `Walking Your Talk: ${metrics.ias}/100 · How You Decide: ${metrics.dqi}/10 · Your Rhythm: ${metrics.cxr}%`
    );
  }

  return parts.join(" | ");
}

