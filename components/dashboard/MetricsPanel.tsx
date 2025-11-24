"use client";

import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState, useRef } from "react";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
import ScoreAnimation from "./ScoreAnimation";
import Link from "next/link";

export default function MetricsPanel() {
  const metrics = useAppStore((state) => state.metrics);
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const updateMetrics = useAppStore((state) => state.updateMetrics);
  const experimentDay = useExperimentDay();
  const getTodayEntry = useAppStore((state) => state.getTodayEntry);
  
  const [previousMetrics, setPreviousMetrics] = useState({
    ias: metrics?.ias ?? 50,
    dqi: metrics?.dqi ?? 5.0,
    cxr: metrics?.cxr ?? 0,
  });
  const metricsRef = useRef(previousMetrics);

  useEffect(() => {
    updateMetrics();
  }, [dailyEntries, updateMetrics]);

  useEffect(() => {
    // Track previous values for animations
    if (metrics) {
      metricsRef.current = previousMetrics;
      setPreviousMetrics({
        ias: metrics.ias ?? 50,
        dqi: metrics.dqi ?? 5.0,
        cxr: metrics.cxr ?? 0,
      });
    }
  }, [metrics]);

  const ias = metrics?.ias ?? 50;
  const dqi = metrics?.dqi ?? 5.0;
  const cxr = metrics?.cxr ?? 0;

  // Simple trend calculation based on recent entries
  const recentCompleted = dailyEntries.slice(-7).filter(e => e.eveningReflection?.protocolFollowed).length;
  const iasTrend: "up" | "down" | "neutral" = recentCompleted >= 5 ? "up" : recentCompleted < 3 ? "down" : "neutral";
  const dqiTrend: "up" | "down" | "neutral" = dailyEntries.length >= 2 ? "up" : dailyEntries.length === 0 ? "down" : "neutral";
  const cxrTrend: "up" | "down" | "neutral" = recentCompleted >= 5 ? "up" : recentCompleted < 3 ? "down" : "neutral";

  return (
    <div className="space-y-4">
      {/* Score increase animations */}
      {ias > metricsRef.current.ias && (
        <ScoreAnimation previousValue={metricsRef.current.ias} currentValue={ias} label="Walking Your Talk" maxValue={100} />
      )}
      {dqi > metricsRef.current.dqi && (
        <ScoreAnimation previousValue={metricsRef.current.dqi} currentValue={dqi} label="How You Decide" maxValue={10} />
      )}
      {cxr > metricsRef.current.cxr && (
        <ScoreAnimation previousValue={metricsRef.current.cxr} currentValue={cxr} label="Your Rhythm" maxValue={100} />
      )}

      <h3 className="text-lg font-semibold text-gray-900">What I'm Learning About You</h3>

      {/* Walking Your Talk */}
      <Card className={`p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-all duration-500 ${
        ias > metricsRef.current.ias ? 'animate-score-increase bg-gradient-to-br from-green-50 to-emerald-50' : ''
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className={`text-3xl font-semibold text-gray-900 transition-all duration-500 ${
              ias > metricsRef.current.ias ? 'text-green-600 scale-110' : ''
            }`}>{ias}</div>
            <div className="text-xs text-gray-500 mt-0.5">out of 100</div>
          </div>
          {iasTrend === "up" ? (
            <TrendingUp className="h-5 w-5 text-green-500" />
          ) : iasTrend === "down" ? (
            <TrendingDown className="h-5 w-5 text-red-500" />
          ) : null}
        </div>
        <p className="text-base font-semibold text-gray-900 mb-1.5">Walking Your Talk</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          How often your actions match who you say you want to become.
        </p>
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            I learn this by watching you keep your promises to yourself.
          </p>
        </div>
      </Card>

      {/* How You Decide */}
      <Card className={`p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-all duration-500 ${
        dqi > metricsRef.current.dqi ? 'animate-score-increase bg-gradient-to-br from-purple-50 to-pink-50' : ''
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className={`text-3xl font-semibold text-gray-900 transition-all duration-500 ${
              dqi > metricsRef.current.dqi ? 'text-purple-600 scale-110' : ''
            }`}>{dqi.toFixed(1)}</div>
            <div className="text-xs text-gray-500 mt-0.5">out of 10</div>
          </div>
          {dqiTrend === "up" ? (
            <TrendingUp className="h-5 w-5 text-green-500" />
          ) : dqiTrend === "down" ? (
            <TrendingDown className="h-5 w-5 text-red-500" />
          ) : null}
        </div>
        <p className="text-base font-semibold text-gray-900 mb-1.5">How You Decide</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          The quality of your thinking when you make important choices.
        </p>
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            I learn this by seeing how you approach your key decisions.
          </p>
        </div>
      </Card>

      {/* Your Rhythm */}
      <Card className={`p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm transition-all duration-500 ${
        cxr > metricsRef.current.cxr ? 'animate-score-increase bg-gradient-to-br from-blue-50 to-indigo-50' : ''
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className={`text-3xl font-semibold text-gray-900 transition-all duration-500 ${
              cxr > metricsRef.current.cxr ? 'text-blue-600 scale-110' : ''
            }`}>{cxr}%</div>
            <div className="text-xs text-gray-500 mt-0.5">consistency</div>
          </div>
          {cxrTrend === "up" ? (
            <TrendingUp className="h-5 w-5 text-green-500" />
          ) : cxrTrend === "down" ? (
            <TrendingDown className="h-5 w-5 text-red-500" />
          ) : null}
        </div>
        <p className="text-base font-semibold text-gray-900 mb-1.5">Your Rhythm</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          How well you stay on track, especially when things get hard.
        </p>
        <div className="pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            I learn this by watching how you recover after tough days.
          </p>
        </div>
      </Card>

      {/* 30-Day Tracker */}
      <Card className="p-4 border-2 border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm transition-all duration-300 hover:shadow-md">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-900">30-Day Experiment Tracker</h4>
          <Link href="/experiment" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
            View Details →
          </Link>
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-600">Progress</span>
              <span className="text-gray-900 font-medium">Day {experimentDay} of 30</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: `${(experimentDay / 30) * 100}%` }} />
            </div>
          </div>
          <div className="text-xs text-gray-600">
            Daily entries: <span className="font-semibold text-gray-900">{dailyEntries.length} days</span>
          </div>
          {(() => {
            const todayEntry = getTodayEntry();
            return (
              <div className="space-y-2 text-xs">
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" checked={!!todayEntry?.morningIntent} readOnly />
                  <span className={todayEntry?.morningIntent ? "text-gray-700" : "text-gray-500"}>Morning protocol completed</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" checked={!!todayEntry?.middayDecision} readOnly />
                  <span className={todayEntry?.middayDecision ? "text-gray-700" : "text-gray-500"}>Logged at least one key decision</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-2" checked={!!todayEntry?.eveningReflection?.protocolFollowed} readOnly />
                  <span className={todayEntry?.eveningReflection?.protocolFollowed ? "text-gray-700" : "text-gray-500"}>Evening reflection submitted</span>
                </div>
              </div>
            );
          })()}
        </div>
      </Card>
    </div>
  );
}

