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

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  const {
    userProfile,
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
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    if (emailInput) setInitialEmail(emailInput);
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = (verifiedEmail: string) => {
    loginSuccess(verifiedEmail);
    setIsAuthOpen(false);
    if (userProfile.hasPaidAssessment) {
      goToDashboard();
    } else {
      setIsProfileOpen(true);
    }
  };

  const handleProfileComplete = (updatedDetails: Partial<UserProfile>) => {
    completeProfile(updatedDetails);
    setIsProfileOpen(false);
    setEvaluationRunId((prev) => prev + 1);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = ({ paymentId }: { paymentId: string; amount: number }) => {
    completePayment(paymentId);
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
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        email={userProfile.email || initialEmail}
        mobile={userProfile.mobile || ""}
        onComplete={handleProfileComplete}
      />
      <PaymentModal
        isOpen={isPaymentOpen}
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
