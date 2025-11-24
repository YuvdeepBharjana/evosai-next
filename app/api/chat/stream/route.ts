import { NextRequest } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const input = searchParams.get("input");
  const context = searchParams.get("context");
  const sessionId = searchParams.get("sessionId");

  if (!input) {
    return new Response("Input required", { status: 400 });
  }

  // Get cookies from request to forward to backend
  const cookies = req.cookies.toString();
  const csrfToken = req.cookies.get("evos_csrf")?.value;

  try {
    // Build backend URL with query params
    const backendParams = new URLSearchParams({ input });
    if (context) {
      backendParams.set("context", context);
    }
    if (sessionId) {
      backendParams.set("sessionId", sessionId);
    }

    // Forward the SSE stream from backend to frontend
    const backendUrl = `${API_URL}/chat/stream?${backendParams.toString()}`;
    
    // Note: EventSource uses GET requests, which don't require CSRF token
    // But we still need to send cookies for authentication
    const response = await fetch(backendUrl, {
      method: "GET",
      headers: {
        Cookie: cookies,
        // CSRF token not needed for GET requests, but won't hurt
        ...(csrfToken ? { "X-Evos-Csrf": csrfToken } : {}),
      },
      credentials: "include",
    });

    if (!response.ok) {
      return new Response(response.statusText, { status: response.status });
    }

    // Create a new ReadableStream to forward the SSE stream
    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        const decoder = new TextDecoder();

        try {
          while (true) {
            const { done, value } = await reader.read();
            
            if (done) {
              controller.close();
              break;
            }

            const chunk = decoder.decode(value, { stream: true });
            controller.enqueue(new TextEncoder().encode(chunk));
          }
        } catch (error) {
          controller.error(error);
        }
      },
    });

    // Return SSE response
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("SSE stream error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to establish stream" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

