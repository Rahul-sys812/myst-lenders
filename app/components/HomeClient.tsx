"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import StatsBanner from "./StatsBanner";
import AboutUs from "./AboutUs";
import HowItWorks from "./HowItWorks";
import LoanCategories from "./LoanCategories";
import ServicesSection from "./ServicesSection";
import WhyChooseMyst from "./WhyChooseMyst";
import TestimonialsCarousel from "./TestimonialsCarousel";
import EmiCalculator from "./EmiCalculator";
import BlogSection from "./BlogSection";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import AuthModal from "./AuthModal";
import ProfileModal from "./ProfileModal";
import PaymentModal from "./PaymentModal";
import Dashboard from "./Dashboard";
import LegalModal from "./LegalModal";
import LoanCategoryModal from "./LoanCategoryModal";
import { UserProfile } from "../types";
import { useAuth } from "../context/AuthContext";
import { getNextUnlockStep, hasVerifiedPayment, isOtpVerified, isProfileComplete } from "@/lib/accessControl";

export default function HomeClient() {
  const {
    userProfile,
    hasOtpSession,
    isProfileCompleted,
    isLoggedIn,
    flowState,
    setFlowState,
    goToHome,
    goToDashboard,
    loginSuccess,
    completeProfile,
    completePayment,
    logout,
  } = useAuth();

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [evaluationRunId, setEvaluationRunId] = useState(0);
  const [selectedCategoryModal, setSelectedCategoryModal] = useState<string | null>(null);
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
    if (emailInput) {
      setInitialEmail(emailInput);
    }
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
      setFlowState("dashboard");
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white relative flex flex-col justify-between">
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
        onOpenCategory={(catId) => setSelectedCategoryModal(catId)}
      />

      <main className="flex-1">
        {flowState === "dashboard" ? (
          <Dashboard
            userProfile={userProfile}
            onLogout={logout}
            onEditProfile={() => {
              if (hasOtpSession) {
                setIsProfileOpen(true);
              } else {
                setIsAuthOpen(true);
              }
            }}
            onRequestAuth={() => setIsAuthOpen(true)}
            onRequestPayment={() => {
              if (!hasOtpSession) {
                setIsAuthOpen(true);
              } else if (!isProfileCompleted) {
                setIsProfileOpen(true);
              } else {
                setEvaluationRunId((prev) => prev + 1);
                setIsPaymentOpen(true);
              }
            }}
            onGoHome={goToHome}
          />
        ) : (
          <>
            <Hero onStartAuth={handleStartAuth} />
            <StatsBanner />
            <AboutUs onStartAuth={() => handleStartAuth()} />
            <HowItWorks onStartAuth={() => handleStartAuth()} />
            <LoanCategories
              onSelectCategory={(categoryId) => setSelectedCategoryModal(categoryId)}
            />
            <ServicesSection onStartAuth={() => handleStartAuth()} />
            <WhyChooseMyst onStart={() => handleStartAuth()} />
            <TestimonialsCarousel />
            <EmiCalculator onApply={() => handleStartAuth()} />
            <BlogSection />
            <FaqSection />
            <ContactSection showMap={false} />
          </>
        )}
      </main>

      <Footer
        onOpenLegal={(type) => setLegalModal({ isOpen: true, type })}
        onOpenContact={() => {
          const el = document.getElementById("contact");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenCategory={(catId) => setSelectedCategoryModal(catId)}
      />

      <FloatingActions />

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

      <LoanCategoryModal
        isOpen={Boolean(selectedCategoryModal)}
        categoryId={selectedCategoryModal}
        onClose={() => setSelectedCategoryModal(null)}
        onProceed={() => {
          setSelectedCategoryModal(null);
          if (isLoggedIn) {
            goToDashboard();
          } else {
            handleStartAuth();
          }
        }}
      />

      <LegalModal
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: "privacy" })}
      />
    </div>
  );
}
