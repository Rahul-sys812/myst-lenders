import crypto from "crypto";
import nodemailer from "nodemailer";

interface OtpEntry {
  otp: string;
  expiresAt: number;
}

const globalForOtp = globalThis as unknown as {
  otpStore?: Map<string, OtpEntry>;
  otpCooldown?: Map<string, number>;
};

export const otpStore = globalForOtp.otpStore ?? new Map<string, OtpEntry>();
export const otpCooldown = globalForOtp.otpCooldown ?? new Map<string, number>();

if (process.env.NODE_ENV !== "production") {
  globalForOtp.otpStore = otpStore;
  globalForOtp.otpCooldown = otpCooldown;
}

export const OTP_TTL_SECONDS = 300; // 5 minutes
const OTP_COOLDOWN_MS = 30 * 1000;

const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

/**
 * Normalizes and validates an email address (trimmed + lowercase).
 * Rejects header injection characters and malformed domains.
 */
export function normalizeEmail(input: string): string | null {
  if (typeof input !== "string") return null;
  if (/[\r\n]/.test(input)) return null;
  const normalized = input.trim().toLowerCase();
  if (!normalized || normalized.length > 254) return null;
  const [localPart, domainPart] = normalized.split("@");
  if (!localPart || !domainPart || localPart.length > 64) return null;
  if (!EMAIL_REGEX.test(normalized)) return null;
  const tld = domainPart.split(".").pop() || "";
  if (tld.length < 2 || !/^[a-z]+$/.test(tld)) return null;
  return normalized;
}

/**
 * Normalizes any Indian mobile input (retained for optional backward compatibility).
 */
export function normalizeIndianMobile(input: string): string | null {
  const digits = (input || "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function normalizeOtpKey(identifier: string): string {
  const trimmed = (identifier || "").trim().toLowerCase();
  if (trimmed.includes("@")) {
    return normalizeEmail(trimmed) || trimmed;
  }
  const mobile = normalizeIndianMobile(trimmed);
  return mobile || trimmed;
}

export function getOtpSecret(): string {
  return (
    process.env.OTP_SECRET ||
    (process.env.SMTP_PASS || "").replace(/\s+/g, "") ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    ""
  ).trim();
}

function safeCompareHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a || "", "utf8");
  const bufB = Buffer.from(b || "", "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Generates a signed, stateless HMAC-SHA256 token for serverless & local environments.
 * Keyed by normalized lowercase email (or identifier) with a 5-minute default TTL.
 */
export function generateOtpToken(
  identifier: string,
  otp: string,
  ttlSeconds = OTP_TTL_SECONDS
): string {
  const secret = getOtpSecret();
  if (!secret) {
    throw new Error("Server OTP signing secret is not configured.");
  }
  const cleanKey = normalizeOtpKey(identifier);
  const expiresAt = Date.now() + ttlSeconds * 1000;
  const payload = `${cleanKey}:${otp.trim()}:${expiresAt}`;
  const hmac = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${expiresAt}.${hmac}`;
}

/**
 * Verifies a signed, stateless token without requiring shared server memory.
 */
export function verifyOtpToken(identifier: string, inputOtp: string, token?: string): boolean {
  const secret = getOtpSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [expiresAtStr, signature] = token.split(".");
  const expiresAt = parseInt(expiresAtStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) {
    return false;
  }
  const cleanKey = normalizeOtpKey(identifier);
  const expectedPayload = `${cleanKey}:${inputOtp.trim()}:${expiresAt}`;
  const expectedHmac = crypto
    .createHmac("sha256", secret)
    .update(expectedPayload)
    .digest("hex");
  return safeCompareHex(signature, expectedHmac);
}

/**
 * Stores a 6-digit OTP in memory keyed by normalized lowercase email (5-minute default expiry).
 */
export function saveOtp(identifier: string, otp: string, ttlSeconds = OTP_TTL_SECONDS) {
  const cleanKey = normalizeOtpKey(identifier);
  otpStore.set(cleanKey, {
    otp,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

/**
 * Verifies and invalidates an in-memory OTP for the normalized email key.
 */
export function verifyStoredOtp(identifier: string, inputOtp: string): boolean {
  const cleanKey = normalizeOtpKey(identifier);
  const entry = otpStore.get(cleanKey);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(cleanKey);
    return false;
  }
  if (safeCompareHex(entry.otp, inputOtp.trim())) {
    otpStore.delete(cleanKey);
    return true;
  }
  return false;
}

/**
 * Enforces a short per-email cooldown on a warm server instance to prevent
 * accidental rapid duplicate OTP email dispatches.
 */
export function getOtpCooldownRemainingSeconds(identifier: string): number {
  const cleanKey = normalizeOtpKey(identifier);
  const lastSentAt = otpCooldown.get(cleanKey) || 0;
  const elapsed = Date.now() - lastSentAt;
  if (elapsed < OTP_COOLDOWN_MS) {
    return Math.ceil((OTP_COOLDOWN_MS - elapsed) / 1000);
  }
  return 0;
}

export function markOtpSentCooldown(identifier: string) {
  const cleanKey = normalizeOtpKey(identifier);
  otpCooldown.set(cleanKey, Date.now());
}

const SUPPORT_REPLY_TO_EMAIL = "contact@mystmoney.in";
const BRAND_NAME = "MYST Money";
const BRAND_WEBSITE = "https://mystmoney.in";

export interface ResolvedSmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromAddress: string;
  fromHeader: string;
  replyTo: string;
}

/**
 * Resolves SMTP connection and sender settings from environment variables.
 * Falls back cleanly to Gmail SMTP (smtp.gmail.com, port 465, secure: true)
 * when SMTP_HOST is not configured.
 */
export function resolveSmtpConfig(): ResolvedSmtpConfig {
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

/**
 * Builds clean, responsive HTML and plain-text email content for MYST Money OTP verification.
 * Designed for high inbox deliverability without promotional or spam-trigger phrasing.
 */
export function buildMystOtpEmailContent(otp: string) {
  const cleanOtp = otp.replace(/\D/g, "").slice(0, 6);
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

/**
 * Creates a Nodemailer SMTP transporter using resolved server env settings
 * (custom SMTP_* variables or Gmail fallback).
 */
export function createSmtpTransporter(config?: Partial<ResolvedSmtpConfig>) {
  const resolved = { ...resolveSmtpConfig(), ...config };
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

/**
 * Backward-compatible helper that creates a Nodemailer SMTP transporter
 * using the supplied user/pass and current SMTP host/port settings.
 */
export function createGmailTransporter(smtpUser: string, smtpPass: string) {
  return createSmtpTransporter({ user: smtpUser, pass: smtpPass });
}

/**
 * Dispatches a 6-digit OTP email via Nodemailer SMTP (configurable SMTP_* env vars
 * with Gmail smtp.gmail.com:465 SSL fallback).
 */
export async function dispatchEmailOtp(
  email: string,
  otp: string,
  customTransporter?: { sendMail: (options: Record<string, any>) => Promise<any> }
) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) {
    return {
      ok: false as const,
      status: 400,
      message: "Please enter a valid email address.",
    };
  }

  const smtpConfig = resolveSmtpConfig();

  if (!smtpConfig.user || !smtpConfig.pass) {
    return {
      ok: false as const,
      status: 500,
      message:
        "Email OTP service is not configured on the server (missing SMTP_USER or SMTP_PASS).",
    };
  }

  const cleanOtp = otp.replace(/\D/g, "").slice(0, 6);
  const { text, html } = buildMystOtpEmailContent(cleanOtp);

  try {
    const transporter = customTransporter ?? createSmtpTransporter(smtpConfig);

    await transporter.sendMail({
      from: smtpConfig.fromHeader,
      to: cleanEmail,
      replyTo: smtpConfig.replyTo,
      subject: `Your ${BRAND_NAME} verification code: ${cleanOtp}`,
      text,
      html,
    });

    return {
      ok: true as const,
      provider: smtpConfig.host === "smtp.gmail.com" ? "nodemailer_gmail_smtp" : "nodemailer_smtp",
    };
  } catch (err: any) {
    console.error("Email OTP SMTP dispatch error:", {
      host: smtpConfig.host,
      port: smtpConfig.port,
      code: err?.code,
      responseCode: err?.responseCode,
    });

    const isAuthFailure =
      err?.code === "EAUTH" || err?.responseCode === 535 || err?.responseCode === 534;

    return {
      ok: false as const,
      status: isAuthFailure ? 500 : 502,
      message: isAuthFailure
        ? smtpConfig.host === "smtp.gmail.com"
          ? "Email service authentication failed. Check server SMTP_USER and Gmail App Password (SMTP_PASS)."
          : "Email service authentication failed. Check server SMTP_USER and SMTP_PASS."
        : "Unable to send OTP email right now. Please try again.",
    };
  }
}
