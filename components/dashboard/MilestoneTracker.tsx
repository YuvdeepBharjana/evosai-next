"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { Trophy, Sparkles } from "lucide-react";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

const MILESTONES = [
  { day: 7, label: "Week 1", message: "You've completed your first week!" },
  { day: 14, label: "Week 2", message: "Two weeks of consistency. Impressive." },
  { day: 21, label: "Week 3", message: "Three weeks strong. You're building momentum." },
  { day: 30, label: "Complete", message: "You've finished the 30-day experiment!" },
];

export default function MilestoneTracker() {
  const experimentDay = useExperimentDay();
  
  const nextMilestone = MILESTONES.find(m => m.day > experimentDay);
  const completedMilestones = MILESTONES.filter(m => m.day <= experimentDay);
  const currentMilestone = MILESTONES.find(m => m.day === experimentDay);
  
  if (experimentDay === 0) {
    return null;
  }

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-purple-50 to-pink-50 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="h-5 w-5 text-purple-600" />
        <h3 className="text-base font-semibold text-gray-900">Milestones</h3>
      </div>
      
      <div className="space-y-3">
        {/* Completed Milestones */}
        {completedMilestones.length > 0 && (
          <div className="space-y-2">
            {completedMilestones.map((milestone) => (
              <div
                key={milestone.day}
                className="flex items-center justify-between p-2 rounded-lg bg-white border border-purple-100"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <div>
                    <p className="text-xs font-semibold text-gray-900">{milestone.label}</p>
                    <p className="text-xs text-gray-600">{milestone.message}</p>
                  </div>
                </div>
                <Badge variant="default" className="text-xs bg-purple-500">
                  ✓ Day {milestone.day}
                </Badge>
              </div>
            ))}
          </div>
        )}
        
        {/* Current Milestone */}
        {currentMilestone && (
          <div className="p-3 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm font-semibold text-gray-900">{currentMilestone.label}</p>
                <p className="text-xs text-gray-700">{currentMilestone.message}</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Next Milestone */}
        {nextMilestone && !currentMilestone && (
          <div className="p-3 rounded-lg bg-white border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-900">Next: {nextMilestone.label}</p>
                <p className="text-xs text-gray-600">
                  {nextMilestone.day - experimentDay} day{nextMilestone.day - experimentDay === 1 ? "" : "s"} to go
                </p>
              </div>
              <div className="text-xs text-gray-400">
                Day {nextMilestone.day}
              </div>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="bg-purple-500 h-1.5 rounded-full"
                style={{ width: `${(experimentDay / nextMilestone.day) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

