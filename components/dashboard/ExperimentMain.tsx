"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
import { 
  Calendar, 
  Target, 
  CheckCircle2,
  Clock
} from "lucide-react";
import { useEffect, useState } from "react";

export default function ExperimentMain() {
  const experimentDay = useExperimentDay();
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const metrics = useAppStore((state) => state.metrics);
  const [animatedDay, setAnimatedDay] = useState(0);

  useEffect(() => {
    if (experimentDay > 0) {
      const timer = setTimeout(() => {
        setAnimatedDay(experimentDay);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [experimentDay]);

  const progressPercentage = Math.min(100, (experimentDay / 30) * 100);
  const daysRemaining = Math.max(0, 30 - experimentDay);
  const completionRate = dailyEntries.length > 0 
    ? Math.round((dailyEntries.filter(e => e.eveningReflection?.protocolFollowed).length / experimentDay) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">30-Day Experiment</h1>
        <p className="text-lg text-gray-600">
          Track your progress and see how Evos learns about you
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-white to-blue-50/30 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-blue-100">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Current Day</p>
              <p className="text-2xl font-bold text-gray-900">{animatedDay}</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">{daysRemaining} days remaining</p>
        </Card>

        <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-white to-purple-50/30 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-purple-100">
              <Target className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
            </div>
          </div>
          <p className="text-xs text-gray-500">{dailyEntries.length} days logged</p>
        </Card>

        <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-white to-green-50/30 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-green-100">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Days Completed</p>
              <p className="text-2xl font-bold text-gray-900">{dailyEntries.filter(e => e.eveningReflection?.protocolFollowed).length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Daily Activity Timeline */}
      <Card className="p-6 rounded-2xl border border-slate-200/60 bg-white shadow-lg">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Daily Activity</h2>
        <div className="space-y-3">
          {dailyEntries.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No entries yet. Start logging your daily actions!</p>
          ) : (
            dailyEntries
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 10)
              .map((entry) => (
                <div
                  key={entry.date}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      entry.eveningReflection?.protocolFollowed
                        ? "bg-green-100"
                        : "bg-gray-100"
                    }`}>
                      {entry.eveningReflection?.protocolFollowed ? (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      ) : (
                        <Clock className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {new Date(entry.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-gray-500">
                        {entry.middayDecision ? "Decision logged" : "No decision"}
                      </p>
                    </div>
                  </div>
                  <Badge variant={entry.eveningReflection?.protocolFollowed ? "default" : "secondary"}>
                    {entry.eveningReflection?.protocolFollowed ? "Complete" : "Incomplete"}
                  </Badge>
                </div>
              ))
          )}
        </div>
      </Card>
    </div>
  );
}




