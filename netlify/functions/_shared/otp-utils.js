const crypto = require("crypto");
const nodemailer = require("nodemailer");

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, apikey",
};

const OTP_TTL_SECONDS = 300; // 5 minutes
const OTP_COOLDOWN_MS = 30 * 1000;
const otpStoreMap = new Map();
const otpCooldownMap = new Map();

const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

function normalizeEmail(input) {
  if (typeof input !== "string") return null;
  if (/[\r\n]/.test(input)) return null;
  const normalized = input.trim().toLowerCase();
  if (!normalized || normalized.length > 254) return null;
  const parts = normalized.split("@");
  if (parts.length !== 2) return null;
  const [localPart, domainPart] = parts;
  if (!localPart || !domainPart || localPart.length > 64) return null;
  if (!EMAIL_REGEX.test(normalized)) return null;
  const tld = domainPart.split(".").pop() || "";
  if (tld.length < 2 || !/^[a-z]+$/.test(tld)) return null;
  return normalized;
}

function normalizeIndianMobile(input) {
  const digits = String(input || "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function normalizeOtpKey(identifier) {
  const trimmed = String(identifier || "").trim().toLowerCase();
  if (trimmed.includes("@")) {
    return normalizeEmail(trimmed) || trimmed;
  }
  const mobile = normalizeIndianMobile(trimmed);
  return mobile || trimmed;
}

function getOtpSecret() {
  return (
    process.env.OTP_SECRET ||
    (process.env.SMTP_PASS || "").replace(/\s+/g, "") ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  ).trim();
}

function safeCompareHex(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function generateOtpToken(identifier, otp, ttlSeconds = OTP_TTL_SECONDS) {
  const secret = getOtpSecret();
  if (!secret) {
    throw new Error("Server OTP signing secret is not configured.");
  }
  const cleanKey = normalizeOtpKey(identifier);
  const cleanOtp = String(otp || "").trim();
  const expiresAt = Date.now() + ttlSeconds * 1000;
  const payload = `${cleanKey}:${cleanOtp}:${expiresAt}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${expiresAt}.${hmac}`;
}

function verifyOtpToken(identifier, inputOtp, token) {
  const secret = getOtpSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [expiresAtStr, signature] = token.split(".");
  const expiresAt = parseInt(expiresAtStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) return false;
  const cleanKey = normalizeOtpKey(identifier);
  const cleanOtp = String(inputOtp || "").trim();
  const expectedPayload = `${cleanKey}:${cleanOtp}:${expiresAt}`;
  const expectedHmac = crypto
    .createHmac("sha256", secret)
    .update(expectedPayload)
    .digest("hex");
  return safeCompareHex(signature, expectedHmac);
}

function saveOtp(identifier, otp, ttlSeconds = OTP_TTL_SECONDS) {
  const cleanKey = normalizeOtpKey(identifier);
  otpStoreMap.set(cleanKey, {
    otp: String(otp || "").trim(),
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

function verifyStoredOtp(identifier, inputOtp) {
  const cleanKey = normalizeOtpKey(identifier);
  const entry = otpStoreMap.get(cleanKey);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpStoreMap.delete(cleanKey);
    return false;
  }
  if (safeCompareHex(entry.otp, String(inputOtp || "").trim())) {
    otpStoreMap.delete(cleanKey);
    return true;
  }
  return false;
}

function getOtpCooldownRemainingSeconds(identifier) {
  const cleanKey = normalizeOtpKey(identifier);
  const lastSentAt = otpCooldownMap.get(cleanKey) || 0;
  const elapsed = Date.now() - lastSentAt;
  if (elapsed < OTP_COOLDOWN_MS) {
    return Math.ceil((OTP_COOLDOWN_MS - elapsed) / 1000);
  }
  return 0;
}

function markOtpSentCooldown(identifier) {
  const cleanKey = normalizeOtpKey(identifier);
  otpCooldownMap.set(cleanKey, Date.now());
}

const SUPPORT_REPLY_TO_EMAIL = "contact@mystmoney.in";
const BRAND_NAME = "MYST Money";
const BRAND_WEBSITE = "https://mystmoney.in";

function resolveSmtpConfig() {
  const configuredHost = (process.env.SMTP_HOST || "").trim();
  const host = configuredHost || "smtp.gmail.com";

  const parsedPort = Number.parseInt((process.env.SMTP_PORT || "").trim(), 10);
  const port =
    Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort <= 65535
      ? parsedPort
      : host === "smtp.gmail.com"
        ? 465
        : 587;

  const rawSecure = (process.env.SMTP_SECURE || "").trim().toLowerCase();
  const secure =
    rawSecure === "true" || rawSecure === "1"
      ? true
      : rawSecure === "false" || rawSecure === "0"
        ? false
        : port === 465;

  const user = (process.env.SMTP_USER || "").trim();
  const rawPass = (process.env.SMTP_PASS || "").trim();
  // Google App Passwords are 16 chars and often pasted with spaces
  const pass = host === "smtp.gmail.com" ? rawPass.replace(/\s+/g, "") : rawPass;

  const rawFrom = (process.env.SMTP_FROM || "").trim();
  const fromAddress = rawFrom || user;
  const fromHeader =
    fromAddress.includes("<") && fromAddress.includes(">")
      ? fromAddress
      : `${BRAND_NAME} <${fromAddress}>`;

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromAddress,
    fromHeader,
    replyTo: SUPPORT_REPLY_TO_EMAIL,
  };
}

function buildMystOtpEmailContent(otp) {
  const cleanOtp = String(otp || "").replace(/\D/g, "").slice(0, 6);
  const year = new Date().getFullYear();

  const text = [
    `${BRAND_NAME} - Email Verification Code`,
    "",
    `Use the 6-digit verification code below to confirm your email address and continue on ${BRAND_NAME}:`,
    "",
    `Verification Code: ${cleanOtp}`,
    "",
    `This code is valid for 5 minutes. For your security, do not share this code with anyone. ${BRAND_NAME} representatives will never ask for your verification code.`,
    "",
    "If you did not request this verification code, you can safely ignore this email.",
    "",
    "---",
    BRAND_NAME,
    `Website: ${BRAND_WEBSITE}`,
    `Support: ${SUPPORT_REPLY_TO_EMAIL}`,
    `This is an automated transactional message from ${BRAND_NAME}.`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${BRAND_NAME} Verification Code</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f6f5;padding:28px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
          <tr>
            <td style="background-color:#156330;padding:22px 28px;text-align:left;">
              <div style="font-size:19px;font-weight:700;letter-spacing:0.3px;color:#ffffff;">${BRAND_NAME}</div>
              <div style="font-size:12px;color:#dcfce7;margin-top:4px;">Account &amp; Application Verification</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h1 style="margin:0 0 12px;font-size:19px;font-weight:700;line-height:1.3;color:#111827;">Confirm your email address</h1>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#374151;">
                Use the 6-digit verification code below to verify your email address and continue your application on <strong>${BRAND_NAME}</strong>.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:22px;">
                <tr>
                  <td align="center" style="background-color:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:18px 16px;">
                    <div style="font-size:12px;font-weight:600;color:#156330;margin-bottom:8px;">One-Time Verification Code</div>
                    <div style="font-family:'Courier New',Courier,monospace;font-size:30px;font-weight:700;letter-spacing:6px;color:#0f4a24;">${cleanOtp}</div>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#374151;">
                This code is valid for <strong>5 minutes</strong>. For your security, do not share this code with anyone. ${BRAND_NAME} representatives will never ask for your verification code.
              </p>
              <p style="margin:0;font-size:12px;line-height:1.5;color:#6b7280;">
                If you did not request this verification code, you can safely ignore this email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f9fafb;padding:18px 28px;border-top:1px solid #e5e7eb;text-align:left;font-size:11px;line-height:1.6;color:#6b7280;">
              <div style="font-weight:600;color:#374151;">
                ${BRAND_NAME} &bull; <a href="${BRAND_WEBSITE}" style="color:#156330;text-decoration:none;">${BRAND_WEBSITE}</a>
              </div>
              <div style="margin-top:4px;">
                Need assistance? Reply to this email or contact <a href="mailto:${SUPPORT_REPLY_TO_EMAIL}" style="color:#374151;text-decoration:underline;">${SUPPORT_REPLY_TO_EMAIL}</a>.
              </div>
              <div style="margin-top:6px;color:#9ca3af;">
                This is an automated transactional message sent for your email verification on ${BRAND_NAME}. &copy; ${year} ${BRAND_NAME}.
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { text, html };
}

function createSmtpTransporter(config) {
  const resolved = { ...resolveSmtpConfig(), ...(config || {}) };
  return nodemailer.createTransport({
    host: resolved.host,
    port: resolved.port,
    secure: resolved.secure,
    auth: {
      user: resolved.user,
      pass: resolved.pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 12000,
  });
}

async function dispatchEmailOtp(email, otp, customTransporter) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) {
    return {
      ok: false,
      status: 400,
      message: "Please enter a valid email address.",
    };
  }

  const smtpConfig = resolveSmtpConfig();

  if (!smtpConfig.user || !smtpConfig.pass) {
    return {
      ok: false,
      status: 500,
      message:
        "Email OTP service is not configured on the server (missing SMTP_USER or SMTP_PASS).",
    };
  }

  const cleanOtp = String(otp || "").replace(/\D/g, "").slice(0, 6);
  const { text, html } = buildMystOtpEmailContent(cleanOtp);

  try {
    const transporter = customTransporter || createSmtpTransporter(smtpConfig);

    await transporter.sendMail({
      from: smtpConfig.fromHeader,
      to: cleanEmail,
      replyTo: smtpConfig.replyTo,
      subject: `Your ${BRAND_NAME} verification code: ${cleanOtp}`,
      text,
      html,
    });

    return {
      ok: true,
      provider: smtpConfig.host === "smtp.gmail.com" ? "nodemailer_gmail_smtp" : "nodemailer_smtp",
    };
  } catch (err) {
    console.error("Email OTP SMTP dispatch error:", {
      host: smtpConfig.host,
      port: smtpConfig.port,
      code: err && err.code,
      responseCode: err && err.responseCode,
    });

    const isAuthFailure =
      (err && err.code === "EAUTH") ||
      (err && (err.responseCode === 535 || err.responseCode === 534));

    return {
      ok: false,
      status: isAuthFailure ? 500 : 502,
      message: isAuthFailure
        ? smtpConfig.host === "smtp.gmail.com"
          ? "Email service authentication failed. Check server SMTP_USER and Gmail App Password (SMTP_PASS)."
          : "Email service authentication failed. Check server SMTP_USER and SMTP_PASS."
        : "Unable to send OTP email right now. Please try again.",
    };
  }
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
    body: JSON.stringify(payload),
  };
}

module.exports = {
  CORS_HEADERS,
  OTP_TTL_SECONDS,
  normalizeEmail,
  normalizeIndianMobile,
  safeCompareHex,
  generateOtpToken,
  verifyOtpToken,
  saveOtp,
  verifyStoredOtp,
  getOtpCooldownRemainingSeconds,
  markOtpSentCooldown,
  resolveSmtpConfig,
  createSmtpTransporter,
  buildMystOtpEmailContent,
  dispatchEmailOtp,
  jsonResponse,
};
