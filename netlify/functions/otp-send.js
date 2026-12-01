const crypto = require("crypto");
const {
  normalizeIndianMobile,
  generateOtpToken,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  dispatchFast2SmsOtp,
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

    const cleanMobile = normalizeIndianMobile(body.mobile);
    if (!cleanMobile) {
      return jsonResponse(400, {
        success: false,
        message: "Please provide a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
      });
    }

    const waitSeconds = getOtpCooldownRemainingSeconds(cleanMobile);
    if (waitSeconds > 0) {
      return jsonResponse(429, {
        success: false,
        message: `Please wait ${waitSeconds}s before requesting another OTP.`,
      });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();
    const dispatchResult = await dispatchFast2SmsOtp(cleanMobile, otp);

    if (!dispatchResult.ok) {
      return jsonResponse(dispatchResult.status, {
        success: false,
        message: dispatchResult.message,
      });
    }

    const token = generateOtpToken(cleanMobile, otp, 600);
    markOtpSentCooldown(cleanMobile);

    return jsonResponse(200, {
      success: true,
      message: `OTP sent successfully to +91 ${cleanMobile}`,
      token,
      provider: dispatchResult.provider,
    });
  } catch {
    console.error("Netlify OTP Send Error");
    return jsonResponse(500, {
      success: false,
      message: "Internal server error while sending OTP.",
    });
  }
};
