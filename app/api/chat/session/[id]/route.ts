import { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionId = params.id;

    if (!sessionId) {
      return Response.json({ error: "Session ID required" }, { status: 400 });
    }

    // Get cookies from request to forward to backend
    const cookies = req.cookies.toString();
    const csrfToken = req.cookies.get("evos_csrf")?.value;

    const response = await fetch(`${API_URL}/chat/session/${sessionId}`, {
      method: "GET",
      headers: {
        Cookie: cookies,
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Request failed" }));
      return Response.json(error, { status: response.status });
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("Session API error:", error);
    return Response.json(
      { error: "Failed to fetch session", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

