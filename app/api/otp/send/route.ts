import crypto from "crypto";
import { corsJson, corsOptionsResponse } from "@/lib/cors";
import {
  normalizeIndianMobile,
  saveOtp,
  generateOtpToken,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  dispatchFast2SmsOtp,
} from "@/lib/otpStore";

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const cleanDigits = normalizeIndianMobile(body?.mobile || "");

    if (!cleanDigits) {
      return corsJson(
        { success: false, message: "Please enter a valid 10-digit Indian mobile number" },
        { status: 400 }
      );
    }

    const waitSeconds = getOtpCooldownRemainingSeconds(cleanDigits);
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
    const dispatchResult = await dispatchFast2SmsOtp(cleanDigits, generatedOtp);

    if (dispatchResult.ok) {
      const otpToken = generateOtpToken(cleanDigits, generatedOtp);
      saveOtp(cleanDigits, generatedOtp);
      markOtpSentCooldown(cleanDigits);
      return corsJson({
        success: true,
        message: `OTP sent successfully to +91 ${cleanDigits}`,
        provider: dispatchResult.provider,
        token: otpToken,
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
    console.error("OTP send server error");
    return corsJson(
      { success: false, message: "Unable to contact SMS gateway right now. Please try again." },
      { status: 500 }
    );
  }
}
