"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, TrendingUp, Target, Zap, RefreshCw } from "lucide-react";
import { fetchDailyBriefing, type DailyBriefing } from "@/lib/briefing";

export function DailyBriefingCard() {
  const [briefing, setBriefing] = useState<DailyBriefing | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadBriefing = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDailyBriefing();
      setBriefing(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load briefing";
      // Hide card gracefully if auth is required
      if (errorMessage.includes("Authentication required") || errorMessage.includes("401") || errorMessage.includes("403")) {
        setBriefing(null);
        setError(null);
      } else {
        console.error("Error fetching briefing:", err);
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only load briefing if user is likely authenticated (check for any auth cookie)
    // This prevents errors on initial page load
    const checkAndLoad = async () => {
      try {
        await loadBriefing();
      } catch (err) {
        // Silently fail on initial load - user might not be authenticated yet
        console.debug("Briefing not available:", err);
      }
    };
    checkAndLoad();
  }, []);

  if (loading) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Daily Briefing</h3>
        </div>
        <p className="text-sm text-gray-500">Loading...</p>
      </Card>
    );
  }

  if (error && !error.includes("401") && !error.includes("Unauthorized")) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-900">Daily Briefing</h3>
          </div>
          <Button size="sm" variant="outline" onClick={loadBriefing}>
            <RefreshCw className="h-3 w-3 mr-1" />
            Retry
          </Button>
        </div>
        <p className="text-sm text-gray-500">{error}</p>
      </Card>
    );
  }

  if (!briefing && !loading && !error) {
    // Show loading state if we haven't tried yet, or show a message
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Daily Briefing</h3>
        </div>
        <p className="text-sm text-gray-500">Click refresh to load briefing</p>
        <Button size="sm" variant="outline" onClick={loadBriefing} className="mt-3">
          <RefreshCw className="h-3 w-3 mr-1" />
          Load Briefing
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Briefcase className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Daily Briefing</h3>
        </div>
        <Button size="sm" variant="ghost" onClick={loadBriefing}>
          <RefreshCw className="h-3 w-3" />
        </Button>
      </div>

      <div className="space-y-4">
        {/* Headline */}
        <div>
          <p className="text-sm font-medium text-gray-900">{briefing.headline}</p>
        </div>

        {/* Emotional Scan */}
        <div className="flex items-start gap-2">
          <Zap className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-medium text-gray-700 mb-1">Emotional State</p>
            <p className="text-sm text-gray-600">{briefing.emotionalScan}</p>
          </div>
        </div>

        {/* Discipline Score */}
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-700 mb-1">Discipline Score</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${briefing.disciplineScore}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                {briefing.disciplineScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Runway Scan */}
        {briefing.runwayScan && (
          <div>
            <p className="text-xs font-medium text-gray-700 mb-1">Runway</p>
            <p className="text-sm text-gray-600">{briefing.runwayScan}</p>
          </div>
        )}

        {/* Trading Focus */}
        {briefing.tradingFocus && (
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1">Trading Focus</p>
              <p className="text-sm text-gray-600">{briefing.tradingFocus}</p>
            </div>
          </div>
        )}

        {/* Life Focus */}
        {briefing.lifeFocus && (
          <div>
            <p className="text-xs font-medium text-gray-700 mb-1">Life Focus</p>
            <p className="text-sm text-gray-600">{briefing.lifeFocus}</p>
          </div>
        )}

        {/* One Non-Negotiable */}
        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-start gap-2">
            <Target className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1">Non-Negotiable</p>
              <p className="text-sm font-medium text-gray-900">{briefing.oneNonNegotiable}</p>
            </div>
          </div>
        </div>

        {/* One Small Win */}
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs font-medium text-gray-700 mb-1">Small Win to Chase</p>
          <p className="text-sm text-gray-600">{briefing.oneSmallWinToChase}</p>
        </div>
      </div>
    </Card>
  );
}

