"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Calendar, Clock, RefreshCw, Target } from "lucide-react";
import { fetchActionList, markActionComplete, type ActionList, type ActionItem } from "@/lib/actionList";

const PRIORITY_COLORS = {
  high: "bg-red-100 text-red-700 border-red-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-blue-100 text-blue-700 border-blue-200",
};

const CATEGORY_COLORS: Record<string, string> = {
  discipline: "bg-purple-100 text-purple-700",
  trading: "bg-green-100 text-green-700",
  health: "bg-pink-100 text-pink-700",
  relationships: "bg-indigo-100 text-indigo-700",
  career: "bg-orange-100 text-orange-700",
  learning: "bg-cyan-100 text-cyan-700",
};

export function ActionListCard() {
  const [actionList, setActionList] = useState<ActionList | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"weekly" | "monthly">("weekly");

  const loadActionList = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchActionList();
      setActionList(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to load action list";
      // Hide card gracefully if auth is required
      if (errorMessage.includes("Authentication required") || errorMessage.includes("401") || errorMessage.includes("403")) {
        setActionList(null);
        setError(null);
      } else {
        console.error("Error fetching action list:", err);
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActionList();
  }, []);

  const handleToggleComplete = async (action: ActionItem) => {
    const newCompleted = !action.completed;
    await markActionComplete(action.id, newCompleted);
    
    if (actionList) {
      const updatedList = { ...actionList };
      if (action.frequency === "weekly") {
        updatedList.weekly = updatedList.weekly.map(a =>
          a.id === action.id ? { ...a, completed: newCompleted } : a
        );
      } else {
        updatedList.monthly = updatedList.monthly.map(a =>
          a.id === action.id ? { ...a, completed: newCompleted } : a
        );
      }
      setActionList(updatedList);
    }
  };

  if (loading) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Target className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Action List</h3>
        </div>
        <p className="text-sm text-gray-500">Loading...</p>
      </Card>
    );
  }

  if (error && !error.includes("401") && !error.includes("Unauthorized") && !error.includes("Authentication required")) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Target className="h-5 w-5 text-blue-600" />
            <h3 className="text-base font-semibold text-gray-900">Action List</h3>
          </div>
          <Button size="sm" variant="outline" onClick={loadActionList}>
            <RefreshCw className="h-3 w-3 mr-1" />
            Retry
          </Button>
        </div>
        <p className="text-sm text-gray-500">{error}</p>
      </Card>
    );
  }

  if (!actionList && !error) {
    // Show a card with a button to load if we haven't tried yet
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Target className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Action List</h3>
        </div>
        <p className="text-sm text-gray-500 mb-3">Click to load your personalized action list</p>
        <Button size="sm" variant="outline" onClick={loadActionList}>
          <RefreshCw className="h-3 w-3 mr-1" />
          Load Action List
        </Button>
      </Card>
    );
  }

  if (!actionList) {
    return null; // Hide if auth error
  }

  const currentActions = activeTab === "weekly" ? actionList.weekly : actionList.monthly;
  const completedCount = currentActions.filter(a => a.completed).length;
  const totalCount = currentActions.length;

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Target className="h-5 w-5 text-blue-600" />
          <div>
            <h3 className="text-base font-semibold text-gray-900">Action List</h3>
            <p className="text-xs text-gray-500">{actionList.focusArea}</p>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={loadActionList}>
          <RefreshCw className="h-3 w-3" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("weekly")}
          className={`px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === "weekly"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Weekly ({actionList.weekly.length})
        </button>
        <button
          onClick={() => setActiveTab("monthly")}
          className={`px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === "monthly"
              ? "text-blue-600 border-b-2 border-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Monthly ({actionList.monthly.length})
        </button>
      </div>

      {/* Progress */}
      {totalCount > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{completedCount} / {totalCount} completed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Actions List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {currentActions.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No {activeTab} actions available
          </p>
        ) : (
          currentActions.map((action) => (
            <div
              key={action.id}
              className={`p-3 rounded-lg border ${
                action.completed
                  ? "bg-gray-50 border-gray-200 opacity-60"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  onClick={() => handleToggleComplete(action)}
                  className="mt-0.5 flex-shrink-0"
                >
                  {action.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-400 hover:text-blue-600" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`text-sm font-medium ${action.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                      {action.title}
                    </h4>
                    <Badge
                      variant="outline"
                      className={`text-[10px] px-1.5 py-0 ${PRIORITY_COLORS[action.priority]}`}
                    >
                      {action.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                    {action.description}
                  </p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge
                      variant="secondary"
                      className={`text-[10px] ${CATEGORY_COLORS[action.category] || "bg-gray-100 text-gray-700"}`}
                    >
                      {action.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      {action.estimatedTime}
                    </div>
                    {action.dueDate && (
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="h-3 w-3" />
                        Due: {new Date(action.dueDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Milestone reminder */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          <span className="font-medium">90-Day Goal:</span> {actionList.ninetyDayMilestone}
        </p>
      </div>
    </Card>
  );
}

