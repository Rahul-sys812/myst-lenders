"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import AuthModal from "./AuthModal";
import ProfileModal from "./ProfileModal";
import PaymentModal from "./PaymentModal";
import LegalModal from "./LegalModal";
import { UserProfile } from "../types";
import { useAuth } from "../context/AuthContext";
import { getNextUnlockStep, hasVerifiedPayment, isOtpVerified, isProfileComplete } from "@/lib/accessControl";

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  const {
    userProfile,
    hasOtpSession,
    isProfileCompleted,
    isLoggedIn,
    loginSuccess,
    completeProfile,
    completePayment,
    logout,
    goToDashboard,
    goToHome,
  } = useAuth();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [evaluationRunId, setEvaluationRunId] = useState(0);
  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; type: "privacy" | "terms" }>({
    isOpen: false,
    type: "privacy",
  });

  const [initialEmail, setInitialEmail] = useState("");

  const handleStartAuth = (emailInput?: string) => {
    const nextStep = getNextUnlockStep(userProfile);
    if (nextStep === "unlocked") {
      goToDashboard();
      return;
    }
    if (nextStep === "profile") {
      setIsProfileOpen(true);
      return;
    }
    if (nextStep === "payment") {
      setEvaluationRunId((prev) => prev + 1);
      setIsPaymentOpen(true);
      return;
    }
    if (emailInput) setInitialEmail(emailInput);
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = (verifiedEmail: string) => {
    loginSuccess(verifiedEmail);
    setIsAuthOpen(false);
    const updatedProfile: Partial<UserProfile> = {
      ...userProfile,
      email: (verifiedEmail || "").trim().toLowerCase(),
      isVerified: true,
    };
    const nextStep = getNextUnlockStep(updatedProfile);
    if (nextStep === "unlocked") {
      goToDashboard();
    } else if (nextStep === "payment") {
      setEvaluationRunId((prev) => prev + 1);
      setIsPaymentOpen(true);
    } else {
      setIsProfileOpen(true);
    }
  };

  const handleProfileComplete = (updatedDetails: Partial<UserProfile>) => {
    completeProfile(updatedDetails);
    setIsProfileOpen(false);
    const nextProfile: Partial<UserProfile> = { ...userProfile, ...updatedDetails };
    if (!isOtpVerified(nextProfile)) {
      setIsAuthOpen(true);
      return;
    }
    if (!isProfileComplete(nextProfile)) {
      setIsProfileOpen(true);
      return;
    }
    if (hasVerifiedPayment(nextProfile)) {
      goToDashboard();
      return;
    }
    setEvaluationRunId((prev) => prev + 1);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = ({
    paymentId,
    orderId,
  }: {
    paymentId: string;
    orderId?: string;
    amount: number;
  }) => {
    completePayment(paymentId, orderId);
    setIsPaymentOpen(false);
  };

  return (
    <div className="min-h-screen bg-white relative flex flex-col justify-between">
      <div>
        <Navbar
          onOpenModal={() => {
            if (isLoggedIn) {
              goToDashboard();
            } else {
              handleStartAuth();
            }
          }}
          isLoggedIn={isLoggedIn}
          onLogout={logout}
          onGoToDashboard={goToDashboard}
          onGoHome={goToHome}
        />
        <main>{children}</main>
      </div>

      <Footer onOpenLegal={(type) => setLegalModal({ isOpen: true, type })} />
      <FloatingActions />

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialEmail={initialEmail}
        onSuccess={handleAuthSuccess}
      />
      <ProfileModal
        isOpen={isProfileOpen && hasOtpSession}
        onClose={() => setIsProfileOpen(false)}
        email={userProfile.email || initialEmail}
        mobile={userProfile.mobile || ""}
        initialProfile={userProfile}
        onComplete={handleProfileComplete}
      />
      <PaymentModal
        isOpen={isPaymentOpen && hasOtpSession && isProfileCompleted}
        onClose={() => setIsPaymentOpen(false)}
        userProfile={userProfile}
        evaluationRunId={evaluationRunId}
        onPaymentSuccess={handlePaymentSuccess}
      />
      <LegalModal
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: "privacy" })}
      />
    </div>
  );
}
