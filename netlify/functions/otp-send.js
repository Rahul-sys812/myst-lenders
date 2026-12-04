const crypto = require("crypto");
const {
  OTP_TTL_SECONDS,
  normalizeEmail,
  generateOtpToken,
  saveOtp,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  dispatchEmailOtp,
  jsonResponse,
} = require("./_shared/otp-utils");

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return jsonResponse(200, { ok: true });
  }
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { success: false, message: "Method Not Allowed" });
  }

  try {
    let body = {};
    try {
      body = JSON.parse(event.body || "{}");
    } catch {
      return jsonResponse(400, { success: false, message: "Invalid JSON request body." });
    }

    const rawEmail =
      typeof body.email === "string"
        ? body.email
        : typeof body.identifier === "string"
          ? body.identifier
          : "";
    const cleanEmail = normalizeEmail(rawEmail);

    if (!cleanEmail) {
      return jsonResponse(400, {
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const waitSeconds = getOtpCooldownRemainingSeconds(cleanEmail);
    if (waitSeconds > 0) {
      return jsonResponse(429, {
        success: false,
        message: `Please wait ${waitSeconds}s before requesting another OTP.`,
      });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();
    const dispatchResult = await dispatchEmailOtp(cleanEmail, otp);

    if (!dispatchResult.ok) {
      return jsonResponse(dispatchResult.status, {
        success: false,
        message: dispatchResult.message,
      });
    }

    const token = generateOtpToken(cleanEmail, otp, OTP_TTL_SECONDS);
    saveOtp(cleanEmail, otp, OTP_TTL_SECONDS);
    markOtpSentCooldown(cleanEmail);

    return jsonResponse(200, {
      success: true,
      message: `OTP sent successfully to ${cleanEmail}`,
      email: cleanEmail,
      token,
      provider: dispatchResult.provider,
      expiresInSeconds: OTP_TTL_SECONDS,
    });
  } catch {
    console.error("Netlify Email OTP Send Error");
    return jsonResponse(500, {
      success: false,
      message: "Internal server error while sending OTP email.",
    });
  }
};
