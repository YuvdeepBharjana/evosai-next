"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";

export default function CompleteOnboardingPrompt() {
  const router = useRouter();
  const hasCompletedIdentitySurvey = useAppStore((state) => state.hasCompletedIdentitySurvey);
  const onboardingData = useAppStore((state) => state.onboardingData);

  // Show prompt if onboarding is incomplete OR identity survey is incomplete
  const needsOnboarding = !onboardingData?.focusArea || !onboardingData?.ninetyDayMilestone;
  const needsIdentitySurvey = !hasCompletedIdentitySurvey;

  if (!needsOnboarding && !needsIdentitySurvey) {
    return null;
  }

  return (
    <Card className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 shadow-sm mb-6">
      <div className="space-y-3">
        {needsOnboarding && (
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Complete Onboarding
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Finish setting up your profile so Evos can personalize your experience.
            </p>
            <Button
              variant="default"
              className="rounded-full px-5 py-2 text-sm mr-2"
              onClick={() => router.push("/onboarding")}
            >
              Complete Onboarding
            </Button>
          </div>
        )}
        {needsIdentitySurvey && (
          <div className={needsOnboarding ? "pt-3 border-t border-gray-200" : ""}>
            <h3 className="text-base font-semibold text-gray-900 mb-1">
              Complete Full Identity Survey
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Take the 35-question identity survey to give Evos a deeper understanding of who you are and who you're becoming.
            </p>
            <Button
              variant="outline"
              className="rounded-full px-5 py-2 text-sm"
              onClick={() => router.push("/identity-survey")}
            >
              Start Full Survey
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

