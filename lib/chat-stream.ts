import type { OnboardingData } from "@/types/onboarding";
import type { Metrics, DailyEntry } from "@/types/daily";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
const MAX_RETRIES = 3;

export type EvosResponse = {
  message: string;
  task: string;
  actionSteps?: string[]; // Step 1, Step 2, Step 3
  insight: string;
  nextStep: string;
};

export type StreamOptions = {
  onChunk: (chunk: string) => void;
  onDone?: () => void;
  onError?: (error: Error) => void;
};

/**
 * Stream chat response from backend SSE endpoint
 */
export function streamChatFromServer(
  message: string,
  options: StreamOptions,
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
): () => void {
  const { onChunk, onDone, onError } = options;
  let attempt = 0;
  let stopped = false;
  let eventSource: EventSource | null = null;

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

  const start = () => {
    if (stopped) return;

    const params = new URLSearchParams({
      input: message,
      ...(Object.keys(context).length > 0 ? { context: JSON.stringify(context) } : {}),
      ...(sessionId ? { sessionId } : {}),
    });

    // Use Next.js API route as proxy for CORS and auth handling
    const url = `/api/chat/stream?${params.toString()}`;
    
    eventSource = new EventSource(url, { 
      withCredentials: true 
    });

    eventSource.addEventListener("heartbeat", () => {
      // Ignore heartbeat events
    });

    eventSource.onmessage = (event) => {
      if (stopped) return;

      const data = event.data;
      if (data === "[[DONE]]") {
        stop();
        onDone?.();
        return;
      }

      // Stream is JSON chunks, accumulate and pass along
      onChunk(data);
    };

    eventSource.onerror = (event) => {
      eventSource?.close();
      if (stopped) return;

      attempt += 1;
      if (attempt <= MAX_RETRIES) {
        const delay = Math.min(5000, 1000 * 2 ** (attempt - 1));
        setTimeout(start, delay);
      } else {
        onError?.(new Error("Failed to connect to chat stream"));
        stop();
      }
    };

    eventSource.onopen = () => {
      attempt = 0; // Reset on successful connection
    };
  };

  const stop = () => {
    stopped = true;
    eventSource?.close();
    eventSource = null;
  };

  start();

  return stop;
}

