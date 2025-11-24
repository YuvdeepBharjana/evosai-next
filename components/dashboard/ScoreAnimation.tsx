"use client";

import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

interface ScoreAnimationProps {
  previousValue: number;
  currentValue: number;
  label: string;
  maxValue?: number;
}

export default function ScoreAnimation({ previousValue, currentValue, label, maxValue = 100 }: ScoreAnimationProps) {
  const [displayValue, setDisplayValue] = useState(previousValue);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showIncrease, setShowIncrease] = useState(false);

  useEffect(() => {
    if (currentValue > previousValue) {
      setIsAnimating(true);
      setShowIncrease(true);
      
      // Animate the number
      const duration = 1000; // 1 second
      const steps = 30;
      const increment = (currentValue - previousValue) / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        if (currentStep <= steps) {
          setDisplayValue(Math.min(currentValue, previousValue + increment * currentStep));
        } else {
          setDisplayValue(currentValue);
          clearInterval(timer);
          setTimeout(() => {
            setIsAnimating(false);
            setTimeout(() => setShowIncrease(false), 2000);
          }, 500);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [currentValue, previousValue]);

  if (!showIncrease) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl border-2 border-green-300">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-xl animate-pulse" />
            <TrendingUp className="h-6 w-6 text-white relative z-10" />
          </div>
          <div>
            <p className="font-semibold text-sm">{label} Increased!</p>
            <p className="text-2xl font-bold">
              {previousValue.toFixed(previousValue % 1 === 0 ? 0 : 1)} → {displayValue.toFixed(displayValue % 1 === 0 ? 0 : 1)}
            </p>
          </div>
        </div>
        <div className="mt-2 w-full bg-white/20 rounded-full h-1.5">
          <div
            className="bg-white h-1.5 rounded-full transition-all duration-1000"
            style={{ width: `${(displayValue / maxValue) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}




