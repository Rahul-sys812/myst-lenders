import type { UserProfile } from "@/app/types";

export type UnlockStep = "auth" | "profile" | "payment" | "unlocked";

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const PINCODE_REGEX = /^[1-9][0-9]{5}$/;
const FULL_NAME_REGEX = /^[a-zA-Z\s.]+$/;
const CITY_REGEX = /^[a-zA-Z\s]+$/;
const PAYMENT_ID_REGEX = /^(?!demo)[A-Za-z0-9_-]{8,}$/i;

const VALID_EMPLOYMENT_TYPES = new Set<UserProfile["employmentType"]>([
  "salaried",
  "self-employed",
  "freelancer",
]);

export function isOtpVerified(profile: Partial<UserProfile> | null | undefined): boolean {
  if (!profile || profile.isVerified !== true) return false;
  const email = typeof profile.email === "string" ? profile.email.trim() : "";
  const mobile = typeof profile.mobile === "string" ? profile.mobile.trim() : "";
  return Boolean(email || mobile);
}

export function isValidAdultDob(dob: string | undefined): boolean {
  if (typeof dob !== "string" || !dob.trim()) return false;
  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return false;

  const today = new Date();
  if (birthDate > today) return false;

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }

  return age >= 18 && age <= 80;
}

export function isProfileComplete(profile: Partial<UserProfile> | null | undefined): boolean {
  if (!profile) return false;

  const fullName = typeof profile.fullName === "string" ? profile.fullName.trim() : "";
  if (fullName.length < 3 || !FULL_NAME_REGEX.test(fullName)) return false;

  if (!isValidAdultDob(profile.dob)) return false;

  const pan = typeof profile.panNumber === "string" ? profile.panNumber.trim().toUpperCase() : "";
  if (!PAN_REGEX.test(pan)) return false;

  const cleanAadhaar =
    typeof profile.aadhaarNumber === "string" ? profile.aadhaarNumber.replace(/\D/g, "") : "";
  if (cleanAadhaar.length !== 12) return false;

  if (!profile.employmentType || !VALID_EMPLOYMENT_TYPES.has(profile.employmentType)) {
    return false;
  }

  const monthlyIncome = typeof profile.monthlyIncome === "string" ? profile.monthlyIncome.trim() : "";
  const workExperience = typeof profile.workExperience === "string" ? profile.workExperience.trim() : "";
  if (!monthlyIncome || !workExperience) return false;

  const addressLine1 = typeof profile.addressLine1 === "string" ? profile.addressLine1.trim() : "";
  const addressLine2 = typeof profile.addressLine2 === "string" ? profile.addressLine2.trim() : "";
  if (addressLine1.length < 3 || addressLine2.length < 3) return false;

  const city = typeof profile.city === "string" ? profile.city.trim() : "";
  if (city.length < 2 || !CITY_REGEX.test(city)) return false;

  const state = typeof profile.state === "string" ? profile.state.trim() : "";
  if (!state) return false;

  const cleanPin = typeof profile.pincode === "string" ? profile.pincode.replace(/\D/g, "") : "";
  if (!PINCODE_REGEX.test(cleanPin)) return false;

  return true;
}

export function hasVerifiedPayment(profile: Partial<UserProfile> | null | undefined): boolean {
  if (!profile || profile.hasPaidAssessment !== true) return false;

  const paymentId = typeof profile.paymentId === "string" ? profile.paymentId.trim() : "";
  const paymentDate = typeof profile.paymentDate === "string" ? profile.paymentDate.trim() : "";

  return PAYMENT_ID_REGEX.test(paymentId) && paymentDate.length > 0;
}

export function isAssessmentUnlocked(profile: Partial<UserProfile> | null | undefined): boolean {
  return isOtpVerified(profile) && isProfileComplete(profile) && hasVerifiedPayment(profile);
}

export function getNextUnlockStep(profile: Partial<UserProfile> | null | undefined): UnlockStep {
  if (!isOtpVerified(profile)) return "auth";
  if (!isProfileComplete(profile)) return "profile";
  if (!hasVerifiedPayment(profile)) return "payment";
  return "unlocked";
}

export function sanitizeStoredProfile(
  raw: unknown,
  fallback: Partial<UserProfile>
): Partial<UserProfile> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ...fallback };
  }
  const source = raw as Record<string, unknown>;
  const str = (key: keyof UserProfile, def = ""): string =>
    typeof source[key] === "string" ? (source[key] as string) : def;

  const employmentType = VALID_EMPLOYMENT_TYPES.has(
    source.employmentType as UserProfile["employmentType"]
  )
    ? (source.employmentType as UserProfile["employmentType"])
    : fallback.employmentType || "salaried";

  const candidate: Partial<UserProfile> = {
    ...fallback,
    email: str("email", fallback.email || ""),
    mobile: str("mobile", fallback.mobile || ""),
    isVerified: source.isVerified === true,
    fullName: str("fullName", fallback.fullName || ""),
    dob: str("dob", fallback.dob || ""),
    panNumber: str("panNumber", fallback.panNumber || ""),
    aadhaarNumber: str("aadhaarNumber", fallback.aadhaarNumber || ""),
    gender: str("gender", ""),
    employmentType,
    monthlyIncome: str("monthlyIncome", fallback.monthlyIncome || ""),
    workExperience: str("workExperience", fallback.workExperience || ""),
    companyName: str("companyName", ""),
    addressLine1: str("addressLine1", fallback.addressLine1 || ""),
    addressLine2: str("addressLine2", fallback.addressLine2 || ""),
    city: str("city", fallback.city || ""),
    state: str("state", fallback.state || ""),
    pincode: str("pincode", fallback.pincode || ""),
    hasPaidAssessment: source.hasPaidAssessment === true,
    paymentId: str("paymentId", ""),
    paymentOrderId: str("paymentOrderId", ""),
    paymentDate: str("paymentDate", ""),
  };

  if (!isOtpVerified(candidate)) {
    candidate.isVerified = false;
  }
  if (!hasVerifiedPayment(candidate)) {
    candidate.hasPaidAssessment = false;
    candidate.paymentId = "";
    candidate.paymentOrderId = "";
    candidate.paymentDate = "";
  }

  return candidate;
}
