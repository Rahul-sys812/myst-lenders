const {
  normalizeEmail,
  normalizeIndianMobile,
  verifyOtpToken,
  verifyStoredOtp,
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
    const cleanEmail = rawEmail ? normalizeEmail(rawEmail) : null;
    const legacyMobile =
      !cleanEmail && typeof body.mobile === "string"
        ? normalizeEmail(body.mobile) || normalizeIndianMobile(body.mobile)
        : null;
    const identifier = cleanEmail || legacyMobile;

    const enteredOtp = String(body.otp || "").replace(/\D/g, "");
    const token = typeof body.token === "string" ? body.token.trim() : "";

    if (!identifier) {
      return jsonResponse(400, {
        success: false,
        message: "Valid email address is required.",
      });
    }

    if (!/^\d{6}$/.test(enteredOtp)) {
      return jsonResponse(400, {
        success: false,
        message: "Please enter a valid 6-digit OTP.",
      });
    }

    const tokenMatched = token ? verifyOtpToken(identifier, enteredOtp, token) : false;
    const memoryMatched = verifyStoredOtp(identifier, enteredOtp);

    if (!tokenMatched && !memoryMatched) {
      return jsonResponse(400, {
        success: false,
        message: "Invalid or expired OTP. Please verify and try again.",
      });
    }

    const resolvedEmail = cleanEmail || (identifier.includes("@") ? identifier : undefined);
    return jsonResponse(200, {
      success: true,
      message: "Email verified successfully",
      ...(resolvedEmail ? { email: resolvedEmail } : { mobile: identifier }),
    });
  } catch {
    console.error("Netlify Email OTP Verify Error");
    return jsonResponse(500, {
      success: false,
      message: "Internal server error verifying OTP.",
    });
  }
};
