const {
  normalizeIndianMobile,
  verifyOtpToken,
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
    const enteredOtp = String(body.otp || "").replace(/\D/g, "");
    const token = typeof body.token === "string" ? body.token.trim() : "";

    if (!cleanMobile) {
      return jsonResponse(400, { success: false, message: "Valid 10-digit mobile number is required." });
    }

    if (!/^\d{6}$/.test(enteredOtp)) {
      return jsonResponse(400, { success: false, message: "Please enter a valid 6-digit OTP." });
    }

    if (!token) {
      return jsonResponse(400, {
        success: false,
        message: "OTP session expired or missing. Please request a new OTP.",
      });
    }

    if (!verifyOtpToken(cleanMobile, enteredOtp, token)) {
      return jsonResponse(400, {
        success: false,
        message: "Invalid or expired OTP. Please verify and try again.",
      });
    }

    return jsonResponse(200, {
      success: true,
      message: "Mobile number verified successfully",
      mobile: cleanMobile,
    });
  } catch (error) {
    console.error("Netlify OTP Verify Error:", error);
    return jsonResponse(500, {
      success: false,
      message: "Internal server error verifying OTP.",
    });
  }
};
