const crypto = require("crypto");
const { jsonResponse, safeCompareHex } = require("./_shared/otp-utils");

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return jsonResponse(200, { ok: true });
  }
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { success: false, message: "Method Not Allowed" });
  }

  let body = {};
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, { success: false, message: "Invalid JSON request body." });
  }

  const razorpay_order_id = String(body.razorpay_order_id || "").trim();
  const razorpay_payment_id = String(body.razorpay_payment_id || "").trim();
  const razorpay_signature = String(body.razorpay_signature || "").trim();

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return jsonResponse(400, {
      success: false,
      message: "Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature.",
    });
  }

  const keySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();
  if (!keySecret || keySecret.includes("your_")) {
    return jsonResponse(500, {
      success: false,
      message: "Razorpay key secret is not configured on the server.",
    });
  }

  try {
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (!safeCompareHex(razorpay_signature, expectedSignature)) {
      return jsonResponse(400, {
        success: false,
        message: "Invalid payment signature. Verification failed.",
      });
    }

    return jsonResponse(200, {
      success: true,
      message: "Payment verified successfully",
      order_id: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    console.error("Netlify Payment Verify Error:", error);
    return jsonResponse(500, {
      success: false,
      message: "Payment verification failed.",
    });
  }
};
