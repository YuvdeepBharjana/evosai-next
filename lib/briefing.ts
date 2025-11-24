/**
 * Fetch daily operator briefing
 */

export type DailyBriefing = {
  headline: string;
  emotionalScan: string;
  disciplineScore: number; // 0-100
  runwayScan?: string;
  tradingFocus?: string;
  lifeFocus?: string;
  oneNonNegotiable: string;
  oneSmallWinToChase: string;
};

export async function fetchDailyBriefing(): Promise<DailyBriefing> {
  try {
    // Get CSRF token from cookie
    const csrfToken = typeof document !== "undefined"
      ? document.cookie
          .split("; ")
          .find((row) => row.startsWith("evos_csrf="))
          ?.split("=")[1]
      : undefined;

    const response = await fetch("/api/briefing", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
    });

    if (response.status === 401 || response.status === 403) {
      // User not authenticated or CSRF mismatch, throw specific error
      throw new Error("Authentication required for briefing.");
    }

    // Handle other errors
    if (!response.ok) {
      let errorMessage = "Failed to fetch briefing";
      try {
        const errorText = await response.text();
        if (errorText) {
          try {
            const errorData = JSON.parse(errorText);
            errorMessage = errorData.error || errorData.details || errorMessage;
          } catch {
            errorMessage = errorText.substring(0, 100); // Use first 100 chars of error text
          }
        }
      } catch {
        errorMessage = `Request failed with status ${response.status}`;
      }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data as DailyBriefing;
  } catch (error) {
    console.error("Briefing API error:", error);
    // Re-throw with better error message
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to fetch briefing");
  }
}

