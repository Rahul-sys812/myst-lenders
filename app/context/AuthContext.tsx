"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { UserProfile, FlowState } from "../types";
import { MotionProvider } from "../components/MotionPrimitives";
import {
  hasVerifiedPayment,
  isAssessmentUnlocked,
  isOtpVerified,
  isProfileComplete,
  sanitizeStoredProfile,
} from "@/lib/accessControl";

export const defaultUserProfile: UserProfile = {
  email: "",
  mobile: "",
  isVerified: false,
  fullName: "",
  dob: "",
  panNumber: "",
  aadhaarNumber: "",
  employmentType: "salaried",
  monthlyIncome: "₹50,000 – ₹1,00,000",
  workExperience: "2 – 5 Years",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "Maharashtra",
  pincode: "",
  hasPaidAssessment: false,
};

interface AuthContextType {
  userProfile: Partial<UserProfile>;
  setUserProfile: React.Dispatch<React.SetStateAction<Partial<UserProfile>>>;
  hasOtpSession: boolean;
  isProfileCompleted: boolean;
  hasPaymentCompleted: boolean;
  isLoggedIn: boolean;
  flowState: FlowState;
  setFlowState: (flow: FlowState) => void;
  goToHome: () => void;
  goToDashboard: () => void;
  loginSuccess: (verifiedEmail: string) => void;
  completeProfile: (updatedDetails: Partial<UserProfile>) => void;
  completePayment: (paymentId: string, orderId?: string) => void;
  logout: () => void;
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_PROFILE = "myst_user_profile";
const STORAGE_KEY_FLOW = "myst_flow_state";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<Partial<UserProfile>>(defaultUserProfile);
  const latestProfileRef = useRef<Partial<UserProfile>>(defaultUserProfile);
  const [flowState, setFlowStateState] = useState<FlowState>("landing");
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Load persistent auth state from localStorage on client mount
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
      const storedFlow = localStorage.getItem(STORAGE_KEY_FLOW);

      let loadedProfile: Partial<UserProfile> = { ...defaultUserProfile };
      if (storedProfile) {
        const parsed = JSON.parse(storedProfile);
        loadedProfile = sanitizeStoredProfile(parsed, defaultUserProfile);
        latestProfileRef.current = loadedProfile;
        setUserProfile(loadedProfile);
      }

      const unlocked = isAssessmentUnlocked(loadedProfile);

      // Check URL query parameters (e.g. ?view=dashboard)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const view = params.get("view");
        if (view === "dashboard" && unlocked) {
          setFlowStateState("dashboard");
        } else if (view === "landing" || view === "home") {
          setFlowStateState("landing");
        } else if (storedFlow === "dashboard" && unlocked) {
          setFlowStateState("dashboard");
        } else {
          setFlowStateState("landing");
          if (view === "dashboard") {
            window.history.replaceState(null, "", window.location.pathname || "/");
          }
          if (storedFlow === "dashboard") {
            localStorage.removeItem(STORAGE_KEY_FLOW);
          }
        }
      }
    } catch (e) {
      console.error("Error loading auth state from localStorage:", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save flowState to state and storage (dashboard strictly gated behind OTP + Profile + ₹99 Payment)
  const setFlowState = useCallback((flow: FlowState) => {
    const targetFlow: FlowState =
      flow === "dashboard" && !isAssessmentUnlocked(latestProfileRef.current) ? "landing" : flow;
    setFlowStateState(targetFlow);
    try {
      localStorage.setItem(STORAGE_KEY_FLOW, targetFlow);
    } catch { }
  }, []);

  // Sync userProfile to localStorage and ref whenever it changes
  const saveProfile = useCallback((profile: Partial<UserProfile>) => {
    latestProfileRef.current = profile;
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch { }
  }, []);

  const hasOtpSession = isOtpVerified(userProfile);
  const isProfileCompleted = isProfileComplete(userProfile);
  const hasPaymentCompleted = hasVerifiedPayment(userProfile);

  // Strict unlock status: requires verified email OTP + complete profile KYC + verified ₹99 payment
  const isLoggedIn = hasOtpSession && isProfileCompleted && hasPaymentCompleted;

  // Navigation helpers
  const goToHome = useCallback(() => {
    setFlowState("landing");
    if (pathname !== "/") {
      router.push("/");
    } else {
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, [pathname, router, setFlowState]);

  const goToDashboard = useCallback(() => {
    if (!isAssessmentUnlocked(latestProfileRef.current)) {
      setFlowStateState("landing");
      try {
        localStorage.setItem(STORAGE_KEY_FLOW, "landing");
      } catch { }
      if (pathname !== "/") {
        router.push("/");
      } else if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/");
      }
      return;
    }

    setFlowStateState("dashboard");
    try {
      localStorage.setItem(STORAGE_KEY_FLOW, "dashboard");
    } catch { }
    if (pathname === "/") {
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/?view=dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      router.push("/?view=dashboard");
    }
  }, [pathname, router]);

  const loginSuccess = useCallback(
    (verifiedEmail: string) => {
      const normalizedEmail = (verifiedEmail || "").trim().toLowerCase();
      const updated: Partial<UserProfile> = {
        ...latestProfileRef.current,
        email: normalizedEmail,
        isVerified: true,
      };
      saveProfile(updated);
      setUserProfile(updated);
    },
    [saveProfile]
  );

  const completeProfile = useCallback(
    (updatedDetails: Partial<UserProfile>) => {
      const updated: Partial<UserProfile> = {
        ...latestProfileRef.current,
        ...updatedDetails,
      };
      saveProfile(updated);
      setUserProfile(updated);
    },
    [saveProfile]
  );

  const completePayment = useCallback(
    (paymentId: string, orderId?: string) => {
      const cleanPaymentId = (paymentId || "").trim();
      const current = latestProfileRef.current;
      if (cleanPaymentId.length < 8 || !isOtpVerified(current) || !isProfileComplete(current)) {
        return;
      }
      const updated: Partial<UserProfile> = {
        ...current,
        hasPaidAssessment: true,
        paymentId: cleanPaymentId,
        ...(orderId ? { paymentOrderId: orderId.trim() } : {}),
        paymentDate: new Date().toLocaleDateString("en-IN"),
      };
      if (!isAssessmentUnlocked(updated)) {
        return;
      }
      saveProfile(updated);
      setUserProfile(updated);
      setFlowStateState("dashboard");
      try {
        localStorage.setItem(STORAGE_KEY_FLOW, "dashboard");
      } catch { }
      if (pathname !== "/") {
        router.push("/?view=dashboard");
      } else if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/?view=dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname, router, saveProfile]
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY_PROFILE);
      localStorage.removeItem(STORAGE_KEY_FLOW);
    } catch { }
    latestProfileRef.current = defaultUserProfile;
    setUserProfile(defaultUserProfile);
    setFlowStateState("landing");
    if (pathname !== "/") {
      router.push("/");
    } else if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, router]);

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        setUserProfile,
        hasOtpSession,
        isProfileCompleted,
        hasPaymentCompleted,
        isLoggedIn,
        flowState,
        setFlowState,
        goToHome,
        goToDashboard,
        loginSuccess,
        completeProfile,
        completePayment,
        logout,
        isInitialized,
      }}
    >
      <MotionProvider>{children}</MotionProvider>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
