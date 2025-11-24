import { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { focusArea, decisionStyle, nightThoughts, ninetyDayMilestone, guidanceStyle } = body;

    const cookies = req.cookies.toString();
    const csrfToken = req.cookies.get("evos_csrf")?.value;

    if (!csrfToken) {
      return Response.json({ error: "CSRF token missing", details: "Please log in again" }, { status: 403 });
    }

    const authToken = req.cookies.get("evos_token")?.value;
    if (!authToken) {
      return Response.json({ error: "Not authenticated", details: "Please log in" }, { status: 401 });
    }

    const response = await fetch(`${API_URL}/onboarding`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookies,
        "X-Evos-Csrf": csrfToken,
      },
      credentials: "include",
      body: JSON.stringify({
        focusArea,
        decisionStyle,
        nightThoughts,
        ninetyDayMilestone,
        guidanceStyle,
      }),
    });

    if (!response.ok) {
      let errorData;
      try {
        const errorText = await response.text();
        errorData = errorText ? JSON.parse(errorText) : { error: "Request failed" };
      } catch {
        errorData = { error: "Request failed", details: `Status: ${response.status}` };
      }
      return Response.json(errorData, { status: response.status });
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("Onboarding API error:", error);
    return Response.json(
      { error: "Failed to process request", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

