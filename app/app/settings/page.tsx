"use client";

import { CenterColumn } from "@/components/layout/CenterColumn";
import { RightPanel } from "@/components/layout/RightPanel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const onboardingData = useAppStore((state) => state.onboardingData);

  return (
    <>
      <CenterColumn>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
            <p className="text-sm text-gray-600">Manage your Evos profile and preferences</p>
          </div>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Onboarding Information</h2>
            <div className="space-y-4">
              {onboardingData?.focusArea && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Focus Area</label>
                  <p className="text-sm text-gray-900 mt-1">{onboardingData.focusArea}</p>
                </div>
              )}
              {onboardingData?.ninetyDayMilestone && (
                <div>
                  <label className="text-sm font-medium text-gray-700">90-Day Milestone</label>
                  <p className="text-sm text-gray-900 mt-1">{onboardingData.ninetyDayMilestone}</p>
                </div>
              )}
              {onboardingData?.guidanceStyle && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Guidance Style</label>
                  <p className="text-sm text-gray-900 mt-1">{onboardingData.guidanceStyle}</p>
                </div>
              )}
              {onboardingData?.decisionStyle && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Decision Style</label>
                  <p className="text-sm text-gray-900 mt-1">{onboardingData.decisionStyle}</p>
                </div>
              )}
              <Button
                variant="outline"
                onClick={() => router.push("/onboarding")}
                className="mt-4"
              >
                Update Onboarding
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <p className="text-sm text-gray-900 mt-1">demo@evos.ai</p>
              </div>
              <Button variant="outline" disabled>
                Change Password (Coming Soon)
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Data & Privacy</h2>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Your data is stored securely and used only to personalize your Evos experience.
              </p>
              <Button variant="outline" disabled>
                Export Data (Coming Soon)
              </Button>
            </div>
          </Card>
        </div>
      </CenterColumn>

      <RightPanel>
        <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-2">Need Help?</h3>
          <p className="text-sm text-gray-600 mb-4">
            If you need to update your onboarding information, click the button above to go through the onboarding flow again.
          </p>
        </Card>
      </RightPanel>
    </>
  );
}

