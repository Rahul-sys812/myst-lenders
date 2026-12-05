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

export default function HomeClient() {
  const {
    userProfile,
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
    if (isLoggedIn) {
      goToDashboard();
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

    if (userProfile.hasPaidAssessment) {
      setFlowState("dashboard");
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
            onEditProfile={() => setIsProfileOpen(true)}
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
