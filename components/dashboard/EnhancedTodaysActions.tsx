"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/store/useAppStore";
import { CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import TaskCompletionCelebration from "./TaskCompletionCelebration";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

type CelebrationState = {
  type: "task" | "streak" | "milestone" | "insight";
  message: string;
} | null;

export default function EnhancedTodaysActions() {
  const [showDecisionForm, setShowDecisionForm] = useState(false);
  const [showSpikeForm, setShowSpikeForm] = useState(false);
  const [decisionDesc, setDecisionDesc] = useState("");
  const [spikeIntensity, setSpikeIntensity] = useState("");
  const [spikeRecovery, setSpikeRecovery] = useState("");
  const [celebration, setCelebration] = useState<CelebrationState>(null);
  const [pointsEarned, setPointsEarned] = useState(0);

  const getTodayEntry = useAppStore((state) => state.getTodayEntry);
  const addDailyEntry = useAppStore((state) => state.addDailyEntry);
  const updateDailyEntry = useAppStore((state) => state.updateDailyEntry);
  const updateMetrics = useAppStore((state) => state.updateMetrics);
  const streak = useAppStore((state) => state.streak);
  const experimentDay = useExperimentDay();

  const todayEntry = getTodayEntry();
  const today = new Date().toISOString().split("T")[0];

  const triggerCelebration = (type: CelebrationState["type"], message: string, points: number = 0) => {
    setCelebration({ type, message });
    if (points > 0) {
      setPointsEarned(points);
      setTimeout(() => setPointsEarned(0), 3000);
    }
  };

  const handleProtocolComplete = () => {
    if (!todayEntry) {
      addDailyEntry({
        date: today,
        morningIntent: "",
        protocolBlocks: [],
        eveningReflection: {
          protocolFollowed: true,
          spike: 0,
          baselineHours: 0,
        },
      });
    } else {
      const currentReflection = todayEntry.eveningReflection || {
        protocolFollowed: false,
        spike: 0,
        baselineHours: 0,
      };
      updateDailyEntry(today, {
        eveningReflection: {
          ...currentReflection,
          protocolFollowed: true,
        },
      });
    }
    updateMetrics();
    
    // Dopamine hit: Celebration + points
    const newStreak = streak + 1;
    if (newStreak === 7 || newStreak === 14 || newStreak === 21 || newStreak === 30) {
      triggerCelebration("milestone", `Day ${newStreak} milestone reached!`, 50);
    } else if (newStreak > 0 && newStreak % 3 === 0) {
      triggerCelebration("streak", `${newStreak}-day streak! You're on fire!`, 25);
    } else {
      triggerCelebration("task", "Protocol completed! I'm learning your patterns.", 10);
    }
  };

  const handleDecisionSubmit = () => {
    if (!decisionDesc.trim()) return;

    const decisionEntry = {
      description: decisionDesc,
      processRatings: {
        clarity: 5,
        options: 5,
        facts: 5,
        emotion: 5,
        rushedPenalty: 0,
      },
    };

    if (!todayEntry) {
      addDailyEntry({
        date: today,
        morningIntent: "",
        protocolBlocks: [],
        middayDecision: decisionEntry,
      });
    } else {
      updateDailyEntry(today, {
        middayDecision: decisionEntry,
      });
    }

    setDecisionDesc("");
    setShowDecisionForm(false);
    updateMetrics();
    triggerCelebration("insight", "Decision logged! I'm understanding your thinking process.", 15);
  };

  const handleSpikeSubmit = () => {
    const intensity = parseInt(spikeIntensity) || 0;
    const recovery = parseFloat(spikeRecovery) || 0;

    if (!todayEntry) {
      addDailyEntry({
        date: today,
        morningIntent: "",
        protocolBlocks: [],
        eveningReflection: {
          protocolFollowed: false,
          spike: intensity,
          baselineHours: recovery,
        },
      });
    } else {
      const currentReflection = todayEntry.eveningReflection || {
        protocolFollowed: false,
        spike: 0,
        baselineHours: 0,
      };
      updateDailyEntry(today, {
        eveningReflection: {
          ...currentReflection,
          spike: intensity,
          baselineHours: recovery,
        },
      });
    }

    setSpikeIntensity("");
    setSpikeRecovery("");
    setShowSpikeForm(false);
    updateMetrics();
    triggerCelebration("insight", "Reflection saved! I'm learning how you handle stress.", 15);
  };

  return (
    <>
      {celebration && (
        <TaskCompletionCelebration
          type={celebration.type}
          message={celebration.message}
          onComplete={() => setCelebration(null)}
        />
      )}

      {pointsEarned > 0 && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 z-40 animate-bounce">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full shadow-lg font-bold text-sm">
            +{pointsEarned} points
          </div>
        </div>
      )}

      <Card className="p-6 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-white to-blue-50/30 shadow-lg backdrop-blur-sm mb-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-indigo-500/5 animate-pulse" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Today's Actions
            </h3>
          </div>

          <div className="space-y-3">
            {/* Log Decision Action */}
            <div className="space-y-2">
              {!showDecisionForm ? (
                <Button
                  variant="outline"
                  className="w-full justify-between border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-200 group"
                  onClick={() => setShowDecisionForm(true)}
                  disabled={!!todayEntry?.middayDecision}
                >
                  <div className="flex items-center gap-2">
                    <span className="group-hover:text-blue-600 transition-colors">Log today's key decision</span>
                    {todayEntry?.middayDecision && (
                      <CheckCircle2 className="h-4 w-4 text-green-500 animate-pulse" />
                    )}
                  </div>
                  {!todayEntry?.middayDecision && (
                    <TrendingUp className="h-4 w-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </Button>
              ) : (
                <div className="space-y-3 p-4 border-2 border-blue-200 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm">
                  <Label htmlFor="decision" className="text-sm font-semibold text-gray-900">
                    Describe your key decision today
                  </Label>
                  <Textarea
                    id="decision"
                    placeholder="What decision did you make that mattered to your goals?"
                    value={decisionDesc}
                    onChange={(e) => setDecisionDesc(e.target.value)}
                    className="min-h-[80px] border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleDecisionSubmit} size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                      Submit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowDecisionForm(false);
                        setDecisionDesc("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    💡 This helps me understand how you think through important choices.
                  </p>
                </div>
              )}
            </div>

            {/* Protocol Completion Action */}
            <div className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-between border-2 border-green-200 hover:border-green-400 hover:bg-green-50/50 transition-all duration-200 group"
                onClick={handleProtocolComplete}
                disabled={!!todayEntry?.eveningReflection?.protocolFollowed}
              >
                <div className="flex items-center gap-2">
                  <span className="group-hover:text-green-600 transition-colors">Confirm protocol completion</span>
                  {todayEntry?.eveningReflection?.protocolFollowed && (
                    <CheckCircle2 className="h-4 w-4 text-green-500 animate-pulse" />
                  )}
                </div>
                {!todayEntry?.eveningReflection?.protocolFollowed && (
                  <Sparkles className="h-4 w-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </Button>
            </div>

            {/* Reflect on Spike Action */}
            <div className="space-y-2">
              {!showSpikeForm ? (
                <Button
                  variant="outline"
                  className="w-full justify-between border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50/50 transition-all duration-200 group"
                  onClick={() => setShowSpikeForm(true)}
                >
                  <span className="group-hover:text-purple-600 transition-colors">Reflect on your last emotional spike</span>
                  <TrendingUp className="h-4 w-4 text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
              ) : (
                <div className="space-y-3 p-4 border-2 border-purple-200 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm">
                  <div>
                    <Label htmlFor="spike" className="text-sm font-semibold text-gray-900">
                      How intense was it? (0-10)
                    </Label>
                    <input
                      id="spike"
                      type="number"
                      min="0"
                      max="10"
                      value={spikeIntensity}
                      onChange={(e) => setSpikeIntensity(e.target.value)}
                      className="w-full mt-1 px-3 py-2 border-2 border-purple-200 rounded-lg focus:border-purple-400 focus:ring-purple-400"
                      placeholder="0-10"
                    />
                  </div>
                  <div>
                    <Label htmlFor="recovery" className="text-sm font-semibold text-gray-900">
                      How long until you felt back to normal? (hours)
                    </Label>
                    <input
                      id="recovery"
                      type="number"
                      min="0"
                      step="0.5"
                      value={spikeRecovery}
                      onChange={(e) => setSpikeRecovery(e.target.value)}
                      className="w-full mt-1 px-3 py-2 border-2 border-purple-200 rounded-lg focus:border-purple-400 focus:ring-purple-400"
                      placeholder="0.5"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSpikeSubmit} size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                      Submit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowSpikeForm(false);
                        setSpikeIntensity("");
                        setSpikeRecovery("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    🧠 This helps me understand how you handle stress and bounce back.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}

