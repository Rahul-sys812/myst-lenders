const crypto = require("crypto");

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, apikey",
};

const OTP_COOLDOWN_MS = 30 * 1000;
const otpCooldownMap = new Map();

function normalizeIndianMobile(input) {
  const digits = String(input || "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function getOtpSecret() {
  return (
    process.env.OTP_SECRET ||
    process.env.FAST2SMS_API_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  ).trim();
}

function safeCompareHex(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function generateOtpToken(mobile, otp, ttlSeconds = 600) {
  const secret = getOtpSecret();
  if (!secret) {
    throw new Error("Server OTP signing secret is not configured.");
  }
  const cleanMobile = String(mobile || "").replace(/\D/g, "").slice(-10);
  const cleanOtp = String(otp || "").trim();
  const expiresAt = Date.now() + ttlSeconds * 1000;
  const payload = `${cleanMobile}:${cleanOtp}:${expiresAt}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${expiresAt}.${hmac}`;
}

function verifyOtpToken(mobile, inputOtp, token) {
  const secret = getOtpSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [expiresAtStr, signature] = token.split(".");
  const expiresAt = parseInt(expiresAtStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) return false;
  const cleanMobile = String(mobile || "").replace(/\D/g, "").slice(-10);
  const cleanOtp = String(inputOtp || "").trim();
  const expectedPayload = `${cleanMobile}:${cleanOtp}:${expiresAt}`;
  const expectedHmac = crypto
    .createHmac("sha256", secret)
    .update(expectedPayload)
    .digest("hex");
  return safeCompareHex(signature, expectedHmac);
}

function getOtpCooldownRemainingSeconds(mobile) {
  const cleanMobile = String(mobile || "").replace(/\D/g, "").slice(-10);
  const lastSentAt = otpCooldownMap.get(cleanMobile) || 0;
  const elapsed = Date.now() - lastSentAt;
  if (elapsed < OTP_COOLDOWN_MS) {
    return Math.ceil((OTP_COOLDOWN_MS - elapsed) / 1000);
  }
  return 0;
}

function markOtpSentCooldown(mobile) {
  const cleanMobile = String(mobile || "").replace(/\D/g, "").slice(-10);
  otpCooldownMap.set(cleanMobile, Date.now());
}

async function fetchFast2Sms(url, apiKey, payload) {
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
    let data = {};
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

function mapFast2SmsError(data) {
  const rawMsg = Array.isArray(data && data.message)
    ? data.message.join(", ")
    : String((data && data.message) || "");
  const code = Number((data && data.status_code) || 0);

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

async function dispatchFast2SmsOtp(mobile, otp) {
  const apiKey = (process.env.FAST2SMS_API_KEY || "").trim();
  const otpId = (process.env.FAST2SMS_OTP_ID || "").trim();

  if (!apiKey) {
    return {
      ok: false,
      status: 500,
      message: "SMS gateway is not configured on the server (missing FAST2SMS_API_KEY).",
    };
  }

  const cleanOtp = String(otp || "").replace(/\D/g, "").slice(0, 6);

  if (otpId) {
    try {
      const smart = await fetchFast2Sms("https://www.fast2sms.com/dev/otp/send", apiKey, {
        mobile,
        otp_id: otpId,
        otp: cleanOtp,
      });
      if ((smart.data && smart.data.return === true) || (smart.data && smart.data.status_code === 200)) {
        return { ok: true, provider: "fast2sms_smart_otp" };
      }
      console.error("Fast2SMS Smart OTP rejected:", {
        status: smart.status,
        code: smart.data && smart.data.status_code,
      });
    } catch {
      console.error("Fast2SMS Smart OTP request error");
    }
  }

  // Dedicated Fast2SMS OTP route (never uses Quick SMS "q" route)
  const otpRoute = await fetchFast2Sms("https://www.fast2sms.com/dev/bulkV2", apiKey, {
    variables_values: cleanOtp,
    route: "otp",
    numbers: mobile,
  });

  if (
    (otpRoute.data && otpRoute.data.return === true) ||
    (otpRoute.data && otpRoute.data.status_code === 200)
  ) {
    return { ok: true, provider: "fast2sms_otp" };
  }

  console.error("Fast2SMS OTP route failed:", {
    status: otpRoute.status,
    code: otpRoute.data && otpRoute.data.status_code,
  });

  return {
    ok: false,
    status: 400,
    message: mapFast2SmsError(otpRoute.data),
  };
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
    body: JSON.stringify(payload),
  };
}

module.exports = {
  CORS_HEADERS,
  normalizeIndianMobile,
  safeCompareHex,
  generateOtpToken,
  verifyOtpToken,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  fetchFast2Sms,
  mapFast2SmsError,
  dispatchFast2SmsOtp,
  jsonResponse,
};
