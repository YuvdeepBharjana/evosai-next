import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OnboardingData } from "@/types/onboarding";
import type { DailyEntry, Metrics } from "@/types/daily";
import { calculateAllMetrics } from "@/lib/metrics";

type Message = {
  id: string;
  role: "user" | "system";
  content: string;
  timestamp: string;
  // Structured response (for system messages)
  task?: string;
  insight?: string;
  nextStep?: string;
};

export type CognitiveSituation = {
  id: number;
  situation: string;
  autopilotReaction: string;
  desiredIdentityBehavior: string;
  hiddenCost: string;
};

export type IdentitySurveyAnswer = {
  id: string;
  section: string;
  question: string;
  answer: string;
};

interface AppState {
  // Onboarding data
  onboardingData: OnboardingData | null;
  setOnboardingData: (data: OnboardingData) => void;

  // Mission 1: Cognitive Field Map
  cognitiveMap: CognitiveSituation[];
  hasCompletedMission1: boolean;
  setCognitiveMap: (map: CognitiveSituation[]) => void;
  completeMission1: () => void;

  // Deep Identity Survey (35 questions)
  identitySurveyAnswers: IdentitySurveyAnswer[];
  hasCompletedIdentitySurvey: boolean;
  setIdentitySurveyAnswers: (answers: IdentitySurveyAnswer[]) => void;
  markIdentitySurveyComplete: () => void;

  // Daily entries
  dailyEntries: DailyEntry[];
  addDailyEntry: (entry: DailyEntry) => void;
  updateDailyEntry: (date: string, updates: Partial<DailyEntry>) => void;
  getTodayEntry: () => DailyEntry | null;

  // Metrics (calculated from entries)
  metrics: Metrics | null;
  updateMetrics: () => void;

  // Chat messages
  chatMessages: Message[];
  addMessage: (role: "user" | "system", content: string) => void;
  clearChat: () => void;

  // Experiment state
  experimentStartDate: string | null;
  startExperiment: () => void;
  getExperimentDay: () => number;
  
  // Retention tracking
  streak: number;
  lastActiveDate: string | null;
  updateLastActive: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Onboarding
      onboardingData: null,
      setOnboardingData: (data) => {
        set({ onboardingData: data });
        // Start experiment when onboarding completes
        if (!get().experimentStartDate) {
          set({ experimentStartDate: new Date().toISOString() });
        }
      },

      // Daily entries
      dailyEntries: [],
      addDailyEntry: (entry) => {
        set((state) => {
          const existing = state.dailyEntries.findIndex(
            (e) => e.date === entry.date
          );
          if (existing >= 0) {
            // Update existing
            const updated = [...state.dailyEntries];
            updated[existing] = { ...updated[existing], ...entry };
            return { dailyEntries: updated };
          }
          // Add new
          return { dailyEntries: [...state.dailyEntries, entry] };
        });
        get().updateMetrics();
      },
      updateDailyEntry: (date, updates) => {
        set((state) => {
          const index = state.dailyEntries.findIndex((e) => e.date === date);
          if (index < 0) return state;
          const updated = [...state.dailyEntries];
          updated[index] = { ...updated[index], ...updates };
          return { dailyEntries: updated };
        });
        get().updateMetrics();
      },
      getTodayEntry: () => {
        const today = new Date().toISOString().split("T")[0];
        return get().dailyEntries.find((e) => e.date === today) || null;
      },

      // Metrics
      metrics: null,
      updateMetrics: () => {
        const entries = get().dailyEntries;
        const metrics = calculateAllMetrics(entries);
        set({ metrics });
      },

      // Chat
      chatMessages: [
        {
          id: "system-1",
          role: "system",
          content:
            "Based on your focus area and guidance style, today we'll concentrate on one decision that matters.",
          timestamp: new Date().toISOString(),
        },
      ],
      addMessage: (role, content) => {
        const message: Message = {
          id: `${role}-${Date.now()}`,
          role,
          content,
          timestamp: new Date().toISOString(),
        };
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        }));
      },
      clearChat: () => {
        set({
          chatMessages: [],
        });
      },

      // Experiment
      experimentStartDate: null,
      startExperiment: () => {
        if (!get().experimentStartDate) {
          set({ experimentStartDate: new Date().toISOString() });
        }
      },
      getExperimentDay: () => {
        const startDate = get().experimentStartDate;
        if (!startDate) return 0;
        const start = new Date(startDate).getTime();
        const now = new Date().getTime();
        const diff = now - start;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        return Math.min(30, Math.max(1, days + 1));
      },

      // Retention tracking
      streak: 0,
      lastActiveDate: null,
      updateLastActive: () => {
        set({ lastActiveDate: new Date().toISOString() });
      },

      // Mission 1: Cognitive Field Map
      cognitiveMap: [],
      hasCompletedMission1: false,
      setCognitiveMap: (map) => {
        set({ cognitiveMap: map });
      },
      completeMission1: () => {
        set({ hasCompletedMission1: true });
      },

      // Deep Identity Survey
      identitySurveyAnswers: [],
      hasCompletedIdentitySurvey: false,
      setIdentitySurveyAnswers: (answers) => {
        set({ identitySurveyAnswers: answers });
      },
      markIdentitySurveyComplete: () => {
        set({ hasCompletedIdentitySurvey: true });
      },
    }),
    {
      name: "evosai-storage",
      partialize: (state) => ({
        onboardingData: state.onboardingData,
        dailyEntries: state.dailyEntries,
        metrics: state.metrics,
        chatMessages: state.chatMessages,
        experimentStartDate: state.experimentStartDate,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        cognitiveMap: state.cognitiveMap,
        hasCompletedMission1: state.hasCompletedMission1,
        identitySurveyAnswers: state.identitySurveyAnswers,
        hasCompletedIdentitySurvey: state.hasCompletedIdentitySurvey,
      }),
    }
  )
);

