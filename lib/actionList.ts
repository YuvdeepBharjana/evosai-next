/**
 * Fetch weekly/monthly action list
 */

export type ActionItem = {
  id: string;
  title: string;
  description: string;
  frequency: "weekly" | "monthly";
  category: string;
  priority: "high" | "medium" | "low";
  estimatedTime: string;
  completed: boolean;
  dueDate?: string;
};

export type ActionList = {
  weekly: ActionItem[];
  monthly: ActionItem[];
  focusArea: string;
  ninetyDayMilestone: string;
  generatedAt: string;
};

export async function fetchActionList(): Promise<ActionList> {
  try {
    // Get CSRF token from cookie (only if in browser)
    let csrfToken: string | undefined;
    if (typeof document !== "undefined") {
      csrfToken = document.cookie
        .split("; ")
        .find((row) => row.startsWith("evos_csrf="))
        ?.split("=")[1];
    }

    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };
    
    if (csrfToken) {
      headers["X-Evos-Csrf"] = csrfToken;
    }

    const response = await fetch("/api/action-list", {
      method: "POST",
      headers,
      credentials: "include",
    });

    // Handle auth errors first
    if (response.status === 401 || response.status === 403) {
      throw new Error("Authentication required for action list.");
    }

    // Handle other errors
    if (!response.ok) {
      let errorMessage = "Failed to fetch action list";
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
    return data as ActionList;
  } catch (error) {
    console.error("Action list API error:", error);
    // Re-throw with original error message
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to fetch action list");
  }
}

export async function markActionComplete(actionId: string, completed: boolean): Promise<void> {
  // TODO: Implement backend endpoint to track completed actions
  // For now, this is a placeholder
  console.log(`Action ${actionId} marked as ${completed ? "completed" : "incomplete"}`);
}

