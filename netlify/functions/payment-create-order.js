const { jsonResponse } = require("./_shared/otp-utils");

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

  if (body.amount === undefined || body.amount === null || body.amount === "") {
    return jsonResponse(400, {
      success: false,
      message: "Amount (in paise) is required and must be at least 100 paise.",
    });
  }

  const amountPaise = Number(body.amount);
  if (!Number.isFinite(amountPaise) || !Number.isInteger(amountPaise) || amountPaise < 100) {
    return jsonResponse(400, {
      success: false,
      message: "Invalid amount: minimum order amount is 100 paise (INR 1).",
    });
  }

  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "").trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();

  if (
    !keyId ||
    !keySecret ||
    keyId.includes("your_") ||
    keySecret.includes("your_")
  ) {
    return jsonResponse(401, {
      success: false,
      message: "Razorpay API credentials are not configured on the server.",
    });
  }

  const currency = String(body.currency || "INR").trim().toUpperCase() || "INR";
  const receipt = String(
    body.receipt || `rcpt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
  )
    .trim()
    .slice(0, 40);

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency,
        receipt,
        notes: {
          email: String(body.email || ""),
          mobile: String(body.mobile || ""),
          name: String(body.name || ""),
          purpose: "MYST Money Lender Assessment Fee",
        },
      }),
      signal: controller.signal,
    });

    const rawText = await res.text();
    let order = {};
    try {
      order = JSON.parse(rawText);
    } catch {
      order = { error: { description: rawText.slice(0, 160) } };
    }

    if (!res.ok) {
      const description =
        (order.error && order.error.description) ||
        order.message ||
        "Failed to create Razorpay payment order.";
      const isAuthFail =
        res.status === 401 || description.toLowerCase().includes("authentication");
      return jsonResponse(isAuthFail ? 401 : 500, {
        success: false,
        message: description,
      });
    }

    return jsonResponse(200, {
      success: true,
      order_id: order.id,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      key: keyId,
      isLive: true,
    });
  } catch (error) {
    console.error("Netlify Payment Create Order Error:", error);
    return jsonResponse(500, {
      success: false,
      message: "Failed to create Razorpay payment order.",
    });
  } finally {
    clearTimeout(timeout);
  }
};
