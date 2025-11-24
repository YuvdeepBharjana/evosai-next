"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Sparkles, Trophy, Zap, Star } from "lucide-react";

type CelebrationType = "task" | "streak" | "milestone" | "insight";

interface CelebrationProps {
  type: CelebrationType;
  message: string;
  onComplete?: () => void;
}

const celebrationConfig = {
  task: {
    icon: Zap,
    gradient: "from-green-500 to-emerald-500",
    glow: "shadow-green-500/50",
    emoji: "✨",
  },
  streak: {
    icon: Sparkles,
    gradient: "from-orange-500 to-red-500",
    glow: "shadow-orange-500/50",
    emoji: "🔥",
  },
  milestone: {
    icon: Trophy,
    gradient: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/50",
    emoji: "🏆",
  },
  insight: {
    icon: Star,
    gradient: "from-blue-500 to-indigo-500",
    glow: "shadow-blue-500/50",
    emoji: "💡",
  },
};

export default function TaskCompletionCelebration({ type, message, onComplete }: CelebrationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const config = celebrationConfig[type];
  const Icon = config.icon;

  useEffect(() => {
    // Entrance animation
    const timer1 = setTimeout(() => setIsAnimating(false), 500);
    
    // Auto-dismiss after 4 seconds
    const timer2 = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
      }`}
    >
      <Card
        className={`p-6 rounded-2xl border-2 bg-gradient-to-r ${config.gradient} text-white shadow-2xl ${config.glow} ${
          isAnimating ? "scale-110 animate-pulse" : "scale-100"
        } transition-transform duration-300`}
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className={`absolute inset-0 bg-white/30 rounded-full blur-xl animate-ping`} />
            <div className="relative bg-white/20 p-3 rounded-full backdrop-blur-sm">
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <p className="text-lg font-semibold mb-1">{config.emoji} {message}</p>
            <p className="text-sm text-white/90">Keep going! I'm learning more about you.</p>
          </div>
        </div>
        
        {/* Confetti effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-white rounded-full animate-bounce`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}




