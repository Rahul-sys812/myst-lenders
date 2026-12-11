export interface ApiJsonResult<T = Record<string, unknown>> {
  ok: boolean;
  status: number;
  data: T & { success?: boolean; message?: string };
}

const RAW_API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "").trim().replace(/\/+$/, "");
const SUPABASE_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();

function joinBaseAndPath(base: string, path: string): string {
  if (!base) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

function buildEndpointCandidates(primaryUrl: string, netlifyFallbackUrl: string): string[] {
  if (!RAW_API_BASE_URL) {
    return [primaryUrl, netlifyFallbackUrl];
  }

  const fnSlug = netlifyFallbackUrl.replace(/^\/?\.netlify\/functions\//, "").replace(/^\/+/, "");

  // Supabase Edge Functions base URL (e.g. https://<ref>.supabase.co/functions/v1)
  if (RAW_API_BASE_URL.includes("/functions/v1")) {
    return [`${RAW_API_BASE_URL}/${fnSlug}`];
  }

  // Explicit Netlify Functions base URL (e.g. https://site.netlify.app/.netlify/functions)
  if (RAW_API_BASE_URL.endsWith("/.netlify/functions")) {
    return [`${RAW_API_BASE_URL}/${fnSlug}`];
  }

  // Explicit Next.js /api base URL (e.g. https://api.example.com/api)
  if (RAW_API_BASE_URL.endsWith("/api")) {
    const apiSubPath = primaryUrl.replace(/^\/api/, "");
    return [joinBaseAndPath(RAW_API_BASE_URL, apiSubPath)];
  }

  // Root domain for an external backend (e.g. https://myst-api.vercel.app or https://myst-site.netlify.app)
  return [
    joinBaseAndPath(RAW_API_BASE_URL, primaryUrl),
    joinBaseAndPath(RAW_API_BASE_URL, netlifyFallbackUrl),
  ];
}

async function postJson<T = Record<string, unknown>>(
  url: string,
  body: unknown
): Promise<{
  ok: boolean;
  status: number;
  isJson: boolean;
  networkError?: boolean;
  data: (T & { success?: boolean; message?: string }) | null;
}> {
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (url.includes(".supabase.co/functions/v1") && SUPABASE_ANON_KEY) {
      headers.apikey = SUPABASE_ANON_KEY;
      headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
    }

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const contentType = res.headers.get("content-type") || "";
    const rawText = await res.text();
    const trimmed = rawText.trim();

    if (contentType.includes("application/json") || trimmed.startsWith("{")) {
      try {
        return {
          ok: res.ok,
          status: res.status,
          isJson: true,
          data: JSON.parse(trimmed),
        };
      } catch {
        // Fall through when JSON parsing fails
      }
    }

    return {
      ok: res.ok,
      status: res.status,
      isJson: false,
      data: null,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      isJson: false,
      networkError: true,
      data: null,
    };
  }
}

/**
 * Posts JSON to the configured external backend (if NEXT_PUBLIC_API_BASE_URL is set)
 * or local Next.js API routes, falling back to Netlify Functions when static HTML
 * hosting returns 404/non-JSON responses.
 */
export async function postJsonWithNetlifyFallback<T = Record<string, unknown>>(
  primaryUrl: string,
  netlifyFallbackUrl: string,
  body: unknown,
  unavailableMessage = "Service unavailable (404). Deploy via Netlify CLI / Vercel or set NEXT_PUBLIC_API_BASE_URL for static builds."
): Promise<ApiJsonResult<T>> {
  const candidates = buildEndpointCandidates(primaryUrl, netlifyFallbackUrl);
  let lastStatus = 404;
  let hadNetworkError = false;

  for (const endpoint of candidates) {
    const result = await postJson<T>(endpoint, body);
    if (result.isJson && result.data) {
      return { ok: result.ok, status: result.status, data: result.data };
    }
    if (result.networkError) {
      hadNetworkError = true;
      continue;
    }
    lastStatus = result.status;
    if (result.status !== 404 && result.status !== 405 && result.status !== 200) {
      return {
        ok: false,
        status: result.status,
        data: { success: false, message: `Server error (${result.status})` } as T & {
          success?: boolean;
          message?: string;
        },
      };
    }
  }

  if (hadNetworkError && lastStatus === 404) {
    return {
      ok: false,
      status: 0,
      data: {
        success: false,
        message: RAW_API_BASE_URL
          ? `Unable to reach backend at ${RAW_API_BASE_URL}. Please check CORS and server status.`
          : "Network error reaching OTP/payment service. Please try again.",
      } as T & { success?: boolean; message?: string },
    };
  }

  if (lastStatus === 404) {
    return {
      ok: false,
      status: 404,
      data: { success: false, message: unavailableMessage } as T & {
        success?: boolean;
        message?: string;
      },
    };
  }

  return {
    ok: false,
    status: lastStatus,
    data: { success: false, message: `Server error (${lastStatus})` } as T & {
      success?: boolean;
      message?: string;
    },
  };
}
