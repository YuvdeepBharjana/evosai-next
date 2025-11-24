"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAppStore, type CognitiveSituation } from "@/store/useAppStore";
import Link from "next/link";
import Logo from "@/components/ui/Logo";

export default function CognitiveFieldMap() {
  const router = useRouter();
  const setCognitiveMap = useAppStore((state) => state.setCognitiveMap);
  const completeMission1 = useAppStore((state) => state.completeMission1);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [situations, setSituations] = useState<CognitiveSituation[]>([
    { id: 1, situation: "", autopilotReaction: "", desiredIdentityBehavior: "", hiddenCost: "" },
    { id: 2, situation: "", autopilotReaction: "", desiredIdentityBehavior: "", hiddenCost: "" },
    { id: 3, situation: "", autopilotReaction: "", desiredIdentityBehavior: "", hiddenCost: "" },
  ]);

  const updateSituation = (index: number, field: keyof CognitiveSituation, value: string) => {
    const updated = [...situations];
    updated[index] = { ...updated[index], [field]: value };
    setSituations(updated);
  };

  const canProceed = () => {
    const current = situations[currentStep - 1];
    return !!(
      current.situation.trim() &&
      current.autopilotReaction.trim() &&
      current.desiredIdentityBehavior.trim() &&
      current.hiddenCost.trim()
    );
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    setCognitiveMap(situations);
    completeMission1();
    router.push("/welcome");
  };

  const currentSituation = situations[currentStep - 1];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Card className="p-8 border-2 border-gray-200 rounded-xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center mb-6 group">
            <Logo variant="full" size="md" className="group-hover:scale-105 transition-transform duration-200" />
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mission 1: Cognitive Field Map</h1>
          <div className="space-y-3 text-gray-600 leading-relaxed">
            <p>
              Before I optimize your decisions and execution, I need to see how your brain behaves in the wild.
            </p>
            <p>
              I'm going to ask you about 3 recurring situations. Don't say how you wish you acted—say how you actually act.
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Situation {currentStep} of 3</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / 3) * 100)}%</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-6 mb-8">
          <div>
            <Label htmlFor="situation" className="text-base font-semibold text-gray-900 mb-2 block">
              Describe a recurring situation you face at least once a week that actually matters to your future.
            </Label>
            <Textarea
              id="situation"
              placeholder="Example: Seeing a trading setup but hesitating, Putting off deep work for YouTube, etc."
              value={currentSituation.situation}
              onChange={(e) => updateSituation(currentStep - 1, "situation", e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div>
            <Label htmlFor="autopilot" className="text-base font-semibold text-gray-900 mb-2 block">
              What do you typically do in this situation? Don't dress it up. Be accurate.
            </Label>
            <p className="text-sm text-gray-500 mb-2">This is your "identity in action."</p>
            <Textarea
              id="autopilot"
              placeholder="Describe your actual behavior, not what you think you should do..."
              value={currentSituation.autopilotReaction}
              onChange={(e) => updateSituation(currentStep - 1, "autopilotReaction", e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div>
            <Label htmlFor="desired" className="text-base font-semibold text-gray-900 mb-2 block">
              If you were already the person your goals require, how would you handle it?
            </Label>
            <Textarea
              id="desired"
              placeholder="Describe your desired identity behavior..."
              value={currentSituation.desiredIdentityBehavior}
              onChange={(e) => updateSituation(currentStep - 1, "desiredIdentityBehavior", e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div>
            <Label htmlFor="cost" className="text-base font-semibold text-gray-900 mb-2 block">
              If you keep handling this situation the same way for the next 12 months, what will it cost you?
            </Label>
            <Textarea
              id="cost"
              placeholder="Be specific about the hidden cost—financial, relational, identity, opportunity..."
              value={currentSituation.hiddenCost}
              onChange={(e) => updateSituation(currentStep - 1, "hiddenCost", e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            Back
          </Button>
          {currentStep < 3 ? (
            <Button onClick={handleNext} disabled={!canProceed()}>
              Next
            </Button>
          ) : (
            <Button onClick={handleFinish} disabled={!canProceed()} size="lg">
              Finish Mission 1
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

