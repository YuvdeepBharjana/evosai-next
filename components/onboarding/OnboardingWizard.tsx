"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OnboardingData } from "@/types/onboarding";
import { useAppStore } from "@/store/useAppStore";
import OnboardingStep1 from "./OnboardingStep1";
import OnboardingStep2 from "./OnboardingStep2";
import OnboardingStep3 from "./OnboardingStep3";
import OnboardingStep4 from "./OnboardingStep4";
import OnboardingStep5 from "./OnboardingStep5";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Logo from "@/components/ui/Logo";

const steps = [
  "Focus Area",
  "Decision Style",
  "Night Thoughts",
  "90-Day Milestone",
  "Guidance Style",
];

export default function OnboardingWizard() {
  const router = useRouter();
  const setOnboardingData = useAppStore((state) => state.setOnboardingData);
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({});

  const updateData = (field: keyof OnboardingData, value: any) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!data.focusArea;
      case 2:
        return !!data.decisionStyle;
      case 3:
        return !!data.nightThoughts?.trim();
      case 4:
        return !!data.ninetyDayMilestone?.trim();
      case 5:
        return !!data.guidanceStyle;
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Save to global state
      setOnboardingData(data);
      
      // Send data to backend
      try {
        const csrfToken = typeof document !== "undefined"
          ? document.cookie
              .split("; ")
              .find((row) => row.startsWith("evos_csrf="))
              ?.split("=")[1]
          : undefined;

        const headers: HeadersInit = {
          "Content-Type": "application/json",
        };
        
        if (csrfToken) {
          headers["X-Evos-Csrf"] = csrfToken;
        }

        const response = await fetch("/api/onboarding", {
          method: "POST",
          headers,
          credentials: "include",
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          console.error("Failed to save onboarding data:", response.status);
          // Still proceed to welcome page even if save fails
        }
      } catch (error) {
        console.error("Error saving onboarding data:", error);
        // Still proceed to welcome page even if save fails
      }
      
      // Route to welcome (survey is optional, not required)
      router.push("/welcome");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-4">
      {/* Left Sidebar */}
      <div className="lg:col-span-1">
        <Link href="/" className="inline-flex items-center mb-8 group">
          <Logo variant="full" size="md" className="group-hover:scale-105 transition-transform duration-200" />
        </Link>
        <nav className="space-y-2">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`rounded-lg px-4 py-2 text-sm ${
                index + 1 === currentStep
                  ? "bg-primary text-primary-foreground font-medium"
                  : index + 1 < currentStep
                  ? "bg-gray-100 text-gray-700"
                  : "text-gray-500"
              }`}
            >
              {index + 1}. {step}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3">
        <Card className="p-8 border-2 border-gray-200 rounded-xl">
          {currentStep === 1 && (
            <OnboardingStep1
              value={data.focusArea}
              onChange={(value) => updateData("focusArea", value)}
            />
          )}
          {currentStep === 2 && (
            <OnboardingStep2
              value={data.decisionStyle}
              onChange={(value) => updateData("decisionStyle", value)}
            />
          )}
          {currentStep === 3 && (
            <OnboardingStep3
              value={data.nightThoughts}
              onChange={(value) => updateData("nightThoughts", value)}
            />
          )}
          {currentStep === 4 && (
            <OnboardingStep4
              value={data.ninetyDayMilestone}
              onChange={(value) => updateData("ninetyDayMilestone", value)}
            />
          )}
          {currentStep === 5 && (
            <OnboardingStep5
              value={data.guidanceStyle}
              onChange={(value) => updateData("guidanceStyle", value)}
            />
          )}

          <div className="mt-12 flex justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              size="lg"
            >
              {currentStep === 5 ? "Finish & Build My Protocol" : "Next"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

