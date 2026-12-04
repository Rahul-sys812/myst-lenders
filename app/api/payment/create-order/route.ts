import Razorpay from "razorpay";
import { corsJson, corsOptionsResponse } from "@/lib/cors";
import { validateRazorpayAmountPaise } from "@/lib/razorpay";

export function OPTIONS() {
  return corsOptionsResponse();
}

export async function POST(req: Request) {
  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch {
    return corsJson(
      { success: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const amountCheck = validateRazorpayAmountPaise(body?.amount);
  if (!amountCheck.ok) {
    return corsJson({ success: false, message: amountCheck.message }, { status: 400 });
  }

  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "").trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();

  if (
    !keyId ||
    !keySecret ||
    keyId.includes("your_") ||
    keySecret.includes("your_")
  ) {
    return corsJson(
      { success: false, message: "Razorpay API credentials are not configured on the server." },
      { status: 401 }
    );
  }

  const currency = String(body?.currency || "INR").trim().toUpperCase() || "INR";
  const receipt = String(
    body?.receipt || `rcpt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
  )
    .trim()
    .slice(0, 40);

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: amountCheck.amount,
      currency,
      receipt,
      notes: {
        email: String(body?.email || ""),
        mobile: String(body?.mobile || ""),
        name: String(body?.name || ""),
        purpose: "MYST Money Lender Assessment Fee",
      },
    });

    return corsJson({
      success: true,
      order_id: order.id,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      key: keyId,
      isLive: true,
    });
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    const rawStatus = Number(error?.statusCode || error?.response?.status || 0);
    const description =
      error?.error?.description || error?.message || "Failed to create Razorpay payment order.";
    const isAuthError =
      rawStatus === 401 ||
      String(error?.error?.code || "").toUpperCase() === "BAD_REQUEST_ERROR" &&
        description.toLowerCase().includes("authentication");

    return corsJson(
      { success: false, message: description },
      { status: isAuthError || rawStatus === 401 ? 401 : 500 }
    );
  }
}
