import { corsJson, corsOptionsResponse } from "@/lib/cors";
import {
  normalizeEmail,
  normalizeIndianMobile,
  verifyStoredOtp,
  verifyOtpToken,
} from "@/lib/otpStore";

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawEmail =
      typeof body?.email === "string"
        ? body.email
        : typeof body?.identifier === "string"
          ? body.identifier
          : "";
    const cleanEmail = rawEmail ? normalizeEmail(rawEmail) : null;
    const legacyMobile =
      !cleanEmail && typeof body?.mobile === "string"
        ? normalizeEmail(body.mobile) || normalizeIndianMobile(body.mobile)
        : null;
    const identifier = cleanEmail || legacyMobile;

    const cleanOtp = (body?.otp || "").toString().trim();
    const token = typeof body?.token === "string" ? body.token : "";

    if (!identifier) {
      return corsJson(
        { success: false, message: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(cleanOtp)) {
      return corsJson(
        { success: false, message: "Please enter a valid 6-digit OTP" },
        { status: 400 }
      );
    }

    if (
      (token && verifyOtpToken(identifier, cleanOtp, token)) ||
      verifyStoredOtp(identifier, cleanOtp)
    ) {
      const resolvedEmail = cleanEmail || (identifier.includes("@") ? identifier : undefined);
      return corsJson({
        success: true,
        message: "Email verified successfully",
        ...(resolvedEmail ? { email: resolvedEmail } : { mobile: identifier }),
        verifiedAt: new Date().toISOString(),
      });
    }

    return corsJson(
      { success: false, message: "Invalid or expired OTP. Please check and try again." },
      { status: 400 }
    );
  } catch {
    console.error("Email OTP verify server error");
    return corsJson(
      { success: false, message: "Failed to verify OTP. Please try again." },
      { status: 500 }
    );
  }
}
