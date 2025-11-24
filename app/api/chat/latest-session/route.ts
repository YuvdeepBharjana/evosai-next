import { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function GET(req: NextRequest) {
  try {
    // Get cookies from request to forward to backend
    const cookies = req.cookies.toString();
    const csrfToken = req.cookies.get("evos_csrf")?.value;

    const response = await fetch(`${API_URL}/chat/latest-session`, {
      method: "GET",
      headers: {
        Cookie: cookies,
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
    });

    if (!response.ok) {
      // If 404, return exists: false (no session found)
      if (response.status === 404) {
        return Response.json({ exists: false });
      }
      const error = await response.json().catch(() => ({ error: "Request failed" }));
      return Response.json(error, { status: response.status });
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("Latest session API error:", error);
    // On error, return exists: false so app can continue
    return Response.json({ exists: false });
  }
}

