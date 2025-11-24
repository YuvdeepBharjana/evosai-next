/**
 * Authentication utilities for EVOS AI
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

/**
 * Authenticate with backend dev-login endpoint
 * Sets cookies for subsequent requests
 */
export async function authenticateDev(email: string = "demo@evos.ai"): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/auth/dev-login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Important: include cookies
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Authentication failed" }));
      console.error("Auth error:", error);
      return false;
    }

    // Cookies are now set by the browser
    return true;
  } catch (error) {
    console.error("Auth request failed:", error);
    return false;
  }
}

/**
 * Check if user is authenticated by testing the health endpoint
 * (which doesn't require auth, so we can't use it to check auth)
 * For now, we'll just try to authenticate if not already done
 */
export async function ensureAuthenticated(): Promise<boolean> {
  // Try to authenticate if not already done
  // In a real app, we'd check for an existing token first
  return authenticateDev();
}

