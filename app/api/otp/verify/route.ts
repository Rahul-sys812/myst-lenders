import { corsJson, corsOptionsResponse } from "@/lib/cors";
import { normalizeIndianMobile, verifyStoredOtp, verifyOtpToken } from "@/lib/otpStore";

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const cleanDigits = normalizeIndianMobile(body?.mobile || "");
    const cleanOtp = (body?.otp || "").toString().trim();
    const token = typeof body?.token === "string" ? body.token : "";

    if (!cleanDigits) {
      return corsJson(
        { success: false, message: "Invalid mobile number" },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(cleanOtp)) {
      return corsJson(
        { success: false, message: "Please enter a valid 6-digit OTP" },
        { status: 400 }
      );
    }

    if ((token && verifyOtpToken(cleanDigits, cleanOtp, token)) || verifyStoredOtp(cleanDigits, cleanOtp)) {
      return corsJson({
        success: true,
        message: "Mobile verified successfully",
        mobile: cleanDigits,
        verifiedAt: new Date().toISOString(),
      });
    }

    return corsJson(
      { success: false, message: "Invalid or expired OTP. Please check and try again." },
      { status: 400 }
    );
  } catch (error: any) {
    return corsJson(
      { success: false, message: error?.message || "Failed to verify OTP" },
      { status: 500 }
    );
  }
}
