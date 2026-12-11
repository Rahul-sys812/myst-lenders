import crypto from "crypto";

export const MIN_RAZORPAY_AMOUNT_PAISE = 100;
const RAZORPAY_KEY_ID_REGEX = /^rzp_(?:live|test)_[A-Za-z0-9_]+$/;

export function isValidRazorpayKeyId(keyId: string): boolean {
  return RAZORPAY_KEY_ID_REGEX.test(keyId.trim());
}

export function isLiveRazorpayKey(keyId: string): boolean {
  return keyId.trim().startsWith("rzp_live_");
}

export function normalizeRazorpayCurrency(rawCurrency: unknown): string {
  const cleaned = String(rawCurrency || "INR").trim().toUpperCase();
  return /^[A-Z]{3}$/.test(cleaned) ? cleaned : "INR";
}

export function validateRazorpayAmountPaise(
  rawAmount: unknown
): { ok: true; amount: number } | { ok: false; message: string } {
  if (rawAmount === undefined || rawAmount === null || rawAmount === "") {
    return {
      ok: false,
      message: "Amount (in paise) is required and must be at least 100 paise.",
    };
  }
  const parsed = Number(rawAmount);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < MIN_RAZORPAY_AMOUNT_PAISE) {
    return {
      ok: false,
      message: "Invalid amount: minimum order amount is 100 paise (INR 1).",
    };
  }
  return { ok: true, amount: parsed };
}

export function verifyRazorpayHmacSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  keySecret: string
): boolean {
  if (!orderId || !paymentId || !signature || !keySecret) {
    return false;
  }
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(signature.trim(), "utf8");
  if (expectedBuf.length === 0 || expectedBuf.length !== actualBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
