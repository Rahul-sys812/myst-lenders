import crypto from "crypto";
import { corsJson, corsOptionsResponse } from "@/lib/cors";
import {
  normalizeEmail,
  saveOtp,
  generateOtpToken,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  dispatchEmailOtp,
  OTP_TTL_SECONDS,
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
    const cleanEmail = normalizeEmail(rawEmail);

    if (!cleanEmail) {
      return corsJson(
        { success: false, message: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const waitSeconds = getOtpCooldownRemainingSeconds(cleanEmail);
    if (waitSeconds > 0) {
      return corsJson(
        {
          success: false,
          message: `Please wait ${waitSeconds}s before requesting another OTP.`,
        },
        { status: 429 }
      );
    }

    // Generate cryptographically random 6-digit OTP
    const generatedOtp = crypto.randomInt(100000, 1000000).toString();
    const dispatchResult = await dispatchEmailOtp(cleanEmail, generatedOtp);

    if (dispatchResult.ok) {
      const otpToken = generateOtpToken(cleanEmail, generatedOtp, OTP_TTL_SECONDS);
      saveOtp(cleanEmail, generatedOtp, OTP_TTL_SECONDS);
      markOtpSentCooldown(cleanEmail);
      return corsJson({
        success: true,
        message: `OTP sent successfully to ${cleanEmail}`,
        email: cleanEmail,
        provider: dispatchResult.provider,
        token: otpToken,
        expiresInSeconds: OTP_TTL_SECONDS,
      });
    }

    return corsJson(
      {
        success: false,
        message: dispatchResult.message,
      },
      { status: dispatchResult.status }
    );
  } catch {
    console.error("Email OTP send server error");
    return corsJson(
      { success: false, message: "Unable to send OTP email right now. Please try again." },
      { status: 500 }
    );
  }
}
