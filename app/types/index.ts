export type LenderCategory = "salaried" | "self_employed" | "payday";

export interface Lender {
  id: string;
  name: string;
  logo: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  loanType: string;
  minAmount: number;
  maxAmount: number;
  interestRate: number; // in %
  interestRateDisplay: string;
  tenureMonths: string;
  processingFee: string;
  approvalTime: string;
  category: LenderCategory;
  minSalary: number;
  rbiRegistered: boolean;
  features: string[];
  applyUrl: string;
}

export interface UserProfile {
  email: string;
  mobile?: string;
  isVerified: boolean;
  // Personal Details
  fullName: string;
  dob: string;
  panNumber: string;
  aadhaarNumber: string;
  gender?: string;
  // Employment Details
  employmentType: "salaried" | "self-employed" | "freelancer";
  monthlyIncome: string;
  workExperience: string;
  companyName?: string;
  // Address Details
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  // Payment Status
  hasPaidAssessment: boolean;
  paymentId?: string;
  paymentOrderId?: string;
  paymentDate?: string;
}

export type AuthStep = "idle" | "email" | "otp";
export type ProfileStep = "personal" | "employment" | "address";
export type FlowState = "landing" | "auth" | "profile" | "payment" | "dashboard";
