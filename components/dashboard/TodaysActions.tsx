"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { CheckCircle2 } from "lucide-react";

type ActionFeedback = {
  type: "ias" | "dqi" | "cxr";
  message: string;
} | null;

export default function TodaysActions() {
  const [showDecisionForm, setShowDecisionForm] = useState(false);
  const [showSpikeForm, setShowSpikeForm] = useState(false);
  const [decisionDesc, setDecisionDesc] = useState("");
  const [spikeIntensity, setSpikeIntensity] = useState("");
  const [spikeRecovery, setSpikeRecovery] = useState("");
  const [feedback, setFeedback] = useState<ActionFeedback>(null);
  
  const getTodayEntry = useAppStore((state) => state.getTodayEntry);
  const addDailyEntry = useAppStore((state) => state.addDailyEntry);
  const updateDailyEntry = useAppStore((state) => state.updateDailyEntry);
  const updateMetrics = useAppStore((state) => state.updateMetrics);

  const todayEntry = getTodayEntry();
  const today = new Date().toISOString().split("T")[0];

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
    setFeedback({ type: "ias", message: "I noticed you kept your promise. That tells me something about how you operate." });
    setTimeout(() => setFeedback(null), 4000);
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
    setFeedback({ type: "dqi", message: "I'm learning how you make decisions. This helps me understand your process." });
    setTimeout(() => setFeedback(null), 4000);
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
    setFeedback({ type: "cxr", message: "I'm learning how you handle stress and recover. This shows me your resilience pattern." });
    setTimeout(() => setFeedback(null), 4000);
  };

  return (
    <Card className="p-6 rounded-2xl border border-slate-200/60 bg-white shadow-sm mb-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Actions</h3>
      
      {/* Feedback Message */}
      {feedback && (
        <div className="mb-4 p-4 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <p className="text-sm text-gray-900 leading-relaxed">{feedback.message}</p>
        </div>
      )}
      
      <div className="space-y-3">
        {/* Log Decision Action */}
        <div className="space-y-2">
          {!showDecisionForm ? (
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => setShowDecisionForm(true)}
              disabled={!!todayEntry?.middayDecision}
            >
              <div className="flex items-center gap-2">
                <span>Log today's key decision</span>
                {todayEntry?.middayDecision && (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                )}
              </div>
            </Button>
          ) : (
            <div className="space-y-3 p-4 border border-slate-200 rounded-xl bg-gray-50">
              <Label htmlFor="decision">Describe your key decision today</Label>
              <Textarea
                id="decision"
                placeholder="What decision did you make that mattered to your goals?"
                value={decisionDesc}
                onChange={(e) => setDecisionDesc(e.target.value)}
                className="min-h-[80px]"
              />
              <div className="flex gap-2">
                <Button onClick={handleDecisionSubmit} size="sm">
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
                This helps me understand how you think through important choices.
              </p>
            </div>
          )}
        </div>

        {/* Protocol Completion Action */}
        <div className="space-y-2">
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={handleProtocolComplete}
            disabled={!!todayEntry?.eveningReflection?.protocolFollowed}
          >
            <div className="flex items-center gap-2">
              <span>Confirm protocol completion</span>
              {todayEntry?.eveningReflection?.protocolFollowed && (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              )}
            </div>
          </Button>
        </div>

        {/* Reflect on Spike Action */}
        <div className="space-y-2">
          {!showSpikeForm ? (
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => setShowSpikeForm(true)}
            >
              <span>Reflect on your last emotional spike</span>
            </Button>
          ) : (
            <div className="space-y-3 p-4 border border-slate-200 rounded-xl bg-gray-50">
              <div>
                <Label htmlFor="spike">How intense was it? (0-10)</Label>
                <input
                  id="spike"
                  type="number"
                  min="0"
                  max="10"
                  value={spikeIntensity}
                  onChange={(e) => setSpikeIntensity(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg"
                  placeholder="0-10"
                />
              </div>
              <div>
                <Label htmlFor="recovery">How long until you felt back to normal? (hours)</Label>
                <input
                  id="recovery"
                  type="number"
                  min="0"
                  step="0.5"
                  value={spikeRecovery}
                  onChange={(e) => setSpikeRecovery(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-lg"
                  placeholder="0.5"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSpikeSubmit} size="sm">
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
                This helps me understand how you handle stress and bounce back.
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

