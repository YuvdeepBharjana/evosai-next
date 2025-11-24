import { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { input, context, sessionId } = body;

    if (!input || typeof input !== "string") {
      return Response.json({ error: "Input required" }, { status: 400 });
    }

    // Get cookies from request to forward to backend
    const cookies = req.cookies.toString();
    const csrfToken = req.cookies.get("evos_csrf")?.value;

    if (!csrfToken) {
      return Response.json({ error: "CSRF token missing" }, { status: 403 });
    }

    const response = await fetch(`${API_URL}/assistant`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookies,
        "X-Evos-Csrf": csrfToken,
      },
      body: JSON.stringify({ input, context, sessionId }),
      credentials: "include",
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Request failed");
      let error;
      try {
        error = JSON.parse(errorText);
      } catch {
        error = { error: errorText || "Request failed", status: response.status };
      }
      console.error("Backend assistant error:", error, "Status:", response.status);
      return Response.json(error, { status: response.status });
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("Assistant API error:", error);
    return Response.json(
      { error: "Failed to process request", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

