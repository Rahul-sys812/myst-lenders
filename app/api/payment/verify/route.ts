import { corsJson, corsOptionsResponse } from "@/lib/cors";
import { verifyRazorpayHmacSignature } from "@/lib/razorpay";

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return corsJson(
      { success: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const razorpay_order_id = String(body?.razorpay_order_id || "").trim();
  const razorpay_payment_id = String(body?.razorpay_payment_id || "").trim();
  const razorpay_signature = String(body?.razorpay_signature || "").trim();

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return corsJson(
      {
        success: false,
        message: "Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature.",
      },
      { status: 400 }
    );
  }

  const razorpayKeySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();
  if (!razorpayKeySecret || razorpayKeySecret.includes("your_")) {
    return corsJson(
      { success: false, message: "Razorpay key secret is not configured on the server." },
      { status: 500 }
    );
  }

  const isSignatureValid = verifyRazorpayHmacSignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    razorpayKeySecret
  );

  if (!isSignatureValid) {
    return corsJson(
      { success: false, message: "Invalid payment signature. Verification failed." },
      { status: 400 }
    );
  }

  return corsJson({
    success: true,
    message: "Payment verified successfully",
    order_id: razorpay_order_id,
    paymentId: razorpay_payment_id,
  });
}
