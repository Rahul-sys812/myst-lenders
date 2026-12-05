"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { UserProfile, FlowState } from "../types";
import { MotionProvider } from "../components/MotionPrimitives";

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
  isLoggedIn: boolean;
  flowState: FlowState;
  setFlowState: (flow: FlowState) => void;
  goToHome: () => void;
  goToDashboard: () => void;
  loginSuccess: (verifiedEmail: string) => void;
  completeProfile: (updatedDetails: Partial<UserProfile>) => void;
  completePayment: (paymentId: string) => void;
  logout: () => void;
  isInitialized: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_PROFILE = "myst_user_profile";
const STORAGE_KEY_FLOW = "myst_flow_state";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfile] = useState<Partial<UserProfile>>(defaultUserProfile);
  const [flowState, setFlowStateState] = useState<FlowState>("landing");
  const [isInitialized, setIsInitialized] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Load persistent auth state from localStorage on client mount
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
      const storedFlow = localStorage.getItem(STORAGE_KEY_FLOW);

      if (storedProfile) {
        const parsed = JSON.parse(storedProfile);
        setUserProfile((prev) => ({ ...prev, ...parsed }));
      }

      // Check URL query parameters (e.g. ?view=dashboard)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const view = params.get("view");
        if (view === "dashboard") {
          setFlowStateState("dashboard");
        } else if (view === "landing" || view === "home") {
          setFlowStateState("landing");
        } else if (storedFlow === "dashboard") {
          setFlowStateState("dashboard");
        }
      }
    } catch (e) {
      console.error("Error loading auth state from localStorage:", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save flowState to state and storage
  const setFlowState = useCallback((flow: FlowState) => {
    setFlowStateState(flow);
    try {
      localStorage.setItem(STORAGE_KEY_FLOW, flow);
    } catch { }
  }, []);

  // Sync userProfile to localStorage whenever it changes after initialization
  const saveProfile = useCallback((profile: Partial<UserProfile>) => {
    try {
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch { }
  }, []);

  // Compute login status (primary auth via verified email, backward compatible with existing mobile sessions)
  const isLoggedIn = Boolean(
    userProfile?.hasPaidAssessment ||
    (userProfile?.isVerified && (userProfile?.email || userProfile?.mobile))
  );

  // Navigation helpers
  const goToHome = useCallback(() => {
    setFlowState("landing");
    if (pathname === "/") {
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      router.push("/");
    }
  }, [pathname, router, setFlowState]);

  const goToDashboard = useCallback(() => {
    setFlowState("dashboard");
    if (pathname === "/") {
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/?view=dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      router.push("/?view=dashboard");
    }
  }, [pathname, router, setFlowState]);

  const loginSuccess = useCallback(
    (verifiedEmail: string) => {
      const normalizedEmail = (verifiedEmail || "").trim().toLowerCase();
      setUserProfile((prev) => {
        const updated = {
          ...prev,
          email: normalizedEmail,
          isVerified: true,
        };
        saveProfile(updated);
        return updated;
      });
    },
    [saveProfile]
  );

  const completeProfile = useCallback(
    (updatedDetails: Partial<UserProfile>) => {
      setUserProfile((prev) => {
        const updated = {
          ...prev,
          ...updatedDetails,
        };
        saveProfile(updated);
        return updated;
      });
    },
    [saveProfile]
  );

  const completePayment = useCallback(
    (paymentId: string) => {
      setUserProfile((prev) => {
        const updated: Partial<UserProfile> = {
          ...prev,
          hasPaidAssessment: true,
          paymentId,
          paymentDate: new Date().toLocaleDateString("en-IN"),
        };
        saveProfile(updated);
        return updated;
      });
      setFlowState("dashboard");
      if (pathname !== "/") {
        router.push("/?view=dashboard");
      } else if (typeof window !== "undefined") {
        window.history.replaceState(null, "", "/?view=dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [pathname, router, saveProfile, setFlowState]
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY_PROFILE);
      localStorage.removeItem(STORAGE_KEY_FLOW);
    } catch { }
    setUserProfile(defaultUserProfile);
    setFlowState("landing");
    if (pathname !== "/") {
      router.push("/");
    } else if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, router, setFlowState]);

  return (
    <AuthContext.Provider
      value={{
        userProfile,
        setUserProfile,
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
