import crypto from "crypto";

interface OtpEntry {
  otp: string;
  expiresAt: number;
}

const globalForOtp = globalThis as unknown as {
  otpStore?: Map<string, OtpEntry>;
  otpCooldown?: Map<string, number>;
};

export const otpStore = globalForOtp.otpStore ?? new Map<string, OtpEntry>();
export const otpCooldown = globalForOtp.otpCooldown ?? new Map<string, number>();

if (process.env.NODE_ENV !== "production") {
  globalForOtp.otpStore = otpStore;
  globalForOtp.otpCooldown = otpCooldown;
}

const OTP_COOLDOWN_MS = 30 * 1000;

/**
 * Normalizes any Indian mobile input (e.g. "+91 98765 43210", "09876543210") to 10 digits.
 * Returns null if not a valid Indian mobile number starting with 6-9.
 */
export function normalizeIndianMobile(input: string): string | null {
  const digits = (input || "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function getOtpSecret(): string {
  return (
    process.env.OTP_SECRET ||
    process.env.FAST2SMS_API_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  ).trim();
}

function safeCompareHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a || "", "utf8");
  const bufB = Buffer.from(b || "", "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Generates a signed, stateless HMAC-SHA256 token for serverless & local environments.
 * Format: `<expiresAt>.<hmacSignature>` (does not expose the plaintext OTP).
 */
export function generateOtpToken(mobile: string, otp: string, ttlSeconds = 600): string {
  const secret = getOtpSecret();
  if (!secret) {
    throw new Error("Server OTP signing secret is not configured.");
  }
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  const expiresAt = Date.now() + ttlSeconds * 1000;
  const payload = `${cleanMobile}:${otp.trim()}:${expiresAt}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${expiresAt}.${hmac}`;
}

/**
 * Verifies a signed, stateless token without requiring shared server memory.
 */
export function verifyOtpToken(mobile: string, inputOtp: string, token?: string): boolean {
  const secret = getOtpSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [expiresAtStr, signature] = token.split(".");
  const expiresAt = parseInt(expiresAtStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) {
    return false;
  }
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  const expectedPayload = `${cleanMobile}:${inputOtp.trim()}:${expiresAt}`;
  const expectedHmac = crypto
    .createHmac("sha256", secret)
    .update(expectedPayload)
    .digest("hex");
  return safeCompareHex(signature, expectedHmac);
}

export function saveOtp(mobile: string, otp: string, ttlSeconds = 600) {
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  otpStore.set(cleanMobile, {
    otp,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

export function verifyStoredOtp(mobile: string, inputOtp: string): boolean {
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  const entry = otpStore.get(cleanMobile);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(cleanMobile);
    return false;
  }
  if (safeCompareHex(entry.otp, inputOtp.trim())) {
    otpStore.delete(cleanMobile);
    return true;
  }
  return false;
}

/**
 * Enforces a short per-mobile cooldown on a warm server instance to prevent
 * accidental rapid double-submits from consuming SMS balance.
 */
export function getOtpCooldownRemainingSeconds(mobile: string): number {
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  const lastSentAt = otpCooldown.get(cleanMobile) || 0;
  const elapsed = Date.now() - lastSentAt;
  if (elapsed < OTP_COOLDOWN_MS) {
    return Math.ceil((OTP_COOLDOWN_MS - elapsed) / 1000);
  }
  return 0;
}

export function markOtpSentCooldown(mobile: string) {
  const cleanMobile = (mobile || "").replace(/\D/g, "").slice(-10);
  otpCooldown.set(cleanMobile, Date.now());
}

async function fetchFast2Sms(url: string, apiKey: string, payload: Record<string, string>) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        authorization: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const rawText = await res.text();
    let data: Record<string, any> = {};
    try {
      data = JSON.parse(rawText);
    } catch {
      data = { return: false, status_code: res.status, message: "Unexpected SMS gateway response." };
    }
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timeout);
  }
}

export function mapFast2SmsError(data: Record<string, any>): string {
  const rawMsg = Array.isArray(data?.message)
    ? data.message.join(", ")
    : String(data?.message || "");
  const code = Number(data?.status_code || 0);

  if (code === 996 || rawMsg.toLowerCase().includes("website verification")) {
    return "Fast2SMS OTP route requires Website Verification for mystmoney.in in your Fast2SMS dashboard.";
  }
  if (code === 999 || rawMsg.toLowerCase().includes("minimum")) {
    return "Fast2SMS wallet balance is too low to send OTP. Please recharge your Fast2SMS wallet.";
  }
  if (code === 412 || rawMsg.toLowerCase().includes("authentication")) {
    return "Invalid Fast2SMS API key. Please check FAST2SMS_API_KEY in server environment variables.";
  }
  if (code === 427 || rawMsg.toLowerCase().includes("dnd")) {
    return "SMS blocked on DND number. Ensure Website Verification is active on Fast2SMS OTP route.";
  }
  if (rawMsg) {
    return `SMS gateway error: ${rawMsg}`;
  }
  return "Failed to deliver OTP SMS. Please try again.";
}

/**
 * Dispatches a single-SMS 6-digit OTP using Fast2SMS's dedicated OTP routes
 * (`otp` route on bulkV2, or Smart OTP if FAST2SMS_OTP_ID is configured).
 * Never uses the expensive Quick SMS (`q`) route.
 */
export async function dispatchFast2SmsOtp(mobile: string, otp: string) {
  const apiKey = (process.env.FAST2SMS_API_KEY || "").trim();
  const otpId = (process.env.FAST2SMS_OTP_ID || "").trim();

  if (!apiKey) {
    return {
      ok: false as const,
      status: 500,
      message: "SMS gateway is not configured on the server (missing FAST2SMS_API_KEY).",
    };
  }

  // Keep variable concise (6-digit numeric OTP only -> guaranteed single SMS segment)
  const cleanOtp = otp.replace(/\D/g, "").slice(0, 6);

  // 1. Try Smart OTP route only if FAST2SMS_OTP_ID is explicitly configured
  if (otpId) {
    try {
      const smart = await fetchFast2Sms("https://www.fast2sms.com/dev/otp/send", apiKey, {
        mobile,
        otp_id: otpId,
        otp: cleanOtp,
      });
      if (smart.data?.return === true || smart.data?.status_code === 200) {
        return { ok: true as const, provider: "fast2sms_smart_otp" };
      }
      console.error("Fast2SMS Smart OTP rejected:", { status: smart.status, code: smart.data?.status_code });
    } catch {
      console.error("Fast2SMS Smart OTP request error");
    }
  }

  // 2. Dedicated Fast2SMS OTP route (bulkV2 with route: "otp" & concise 6-digit variable)
  const otpRoute = await fetchFast2Sms("https://www.fast2sms.com/dev/bulkV2", apiKey, {
    variables_values: cleanOtp,
    route: "otp",
    numbers: mobile,
  });

  if (otpRoute.data?.return === true || otpRoute.data?.status_code === 200) {
    return { ok: true as const, provider: "fast2sms_otp" };
  }

  console.error("Fast2SMS OTP route failed:", {
    status: otpRoute.status,
    code: otpRoute.data?.status_code,
  });

  return {
    ok: false as const,
    status: 400,
    message: mapFast2SmsError(otpRoute.data),
  };
}
