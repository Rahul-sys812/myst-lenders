"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBanner from "./components/StatsBanner";
import AboutUs from "./components/AboutUs";
import HowItWorks from "./components/HowItWorks";
import LoanCategories from "./components/LoanCategories";
import ServicesSection from "./components/ServicesSection";
import WhyChooseMyst from "./components/WhyChooseMyst";
import TestimonialsCarousel from "./components/TestimonialsCarousel";
import EmiCalculator from "./components/EmiCalculator";
import BlogSection from "./components/BlogSection";
import FaqSection from "./components/FaqSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import AuthModal from "./components/AuthModal";
import ProfileModal from "./components/ProfileModal";
import PaymentModal from "./components/PaymentModal";
import Dashboard from "./components/Dashboard";
import LegalModal from "./components/LegalModal";
import LoanCategoryModal from "./components/LoanCategoryModal";
import { UserProfile, FlowState } from "./types";
import { useAuth } from "./context/AuthContext";

export default function Home() {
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

  // Flow handlers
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
    <main className="min-h-screen bg-white relative">
      {/* 1. Sticky Navbar with updated links & dropdown */}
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

      {/* Main Flow: Dashboard or Complete Homepage Experience */}
      {flowState === "dashboard" ? (
        <Dashboard
          userProfile={userProfile}
          onLogout={logout}
          onEditProfile={() => setIsProfileOpen(true)}
          onGoHome={goToHome}
        />
      ) : (
        <>
          {/* 3. Primary Hero Section with Background Banner Graphic & Phone Mockup */}
          <Hero onStartAuth={handleStartAuth} />

          {/* 4. Stats Banner (Trust Metrics) */}
          <StatsBanner />

          {/* 5. About Us Section (Story & RBI alignment) */}
          <AboutUs onStartAuth={() => handleStartAuth()} />

          {/* 6. How It Works (4-Step Process) */}
          <HowItWorks onStartAuth={() => handleStartAuth()} />

          {/* 7. Loan Categories (with Generated Illustrations & Details) */}
          <LoanCategories
            onSelectCategory={(categoryId) => setSelectedCategoryModal(categoryId)}
          />

          {/* 8. Core Discovery Services (AI matching, CIBIL diagnostic, fraud shield) */}
          <ServicesSection onStartAuth={() => handleStartAuth()} />

          {/* 9. Why Choose MYST (2L+ customers proof & comparison table) */}
          <WhyChooseMyst onStart={() => handleStartAuth()} />

          {/* 10. Testimonials Carousel (Real borrower reviews & loan disbursements) */}
          <TestimonialsCarousel />

          {/* 11. Interactive EMI Calculator */}
          <EmiCalculator onApply={() => handleStartAuth()} />

          {/* 12. Financial Insights & Guides (Blog) */}
          <BlogSection />

          {/* 13. Frequently Asked Questions */}
          <FaqSection />

          {/* 14. Contact Us Section (Form + Office addresses, map removed for home page) */}
          <ContactSection showMap={false} />
        </>
      )}

      {/* 15. Footer (Trust & Security Strip + Sylgrin Organic Curved Dark Footer) */}
      <Footer
        onOpenLegal={(type) => setLegalModal({ isOpen: true, type })}
        onOpenContact={() => {
          const el = document.getElementById("contact");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenCategory={(catId) => setSelectedCategoryModal(catId)}
      />

      {/* 16. Floating Action Buttons: WhatsApp, Call, Scroll To Top/Bottom */}
      <FloatingActions />

      {/* Modal 1: Email Login & 6-Digit OTP */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialEmail={initialEmail}
        onSuccess={handleAuthSuccess}
      />

      {/* Modal 2: Multi-Step Profile Wizard (Images 04, 05 & 06) */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        email={userProfile.email || initialEmail}
        mobile={userProfile.mobile || ""}
        onComplete={handleProfileComplete}
      />

      {/* Modal 3: Profile Evaluation + ₹99 Assessment Fee Card */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        userProfile={userProfile}
        evaluationRunId={evaluationRunId}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Modal 4: Loan Category Detailed Modal */}
      <LoanCategoryModal
        isOpen={Boolean(selectedCategoryModal)}
        categoryId={selectedCategoryModal}
        onClose={() => setSelectedCategoryModal(null)}
        onProceed={(catId) => {
          setSelectedCategoryModal(null);
          if (isLoggedIn) {
            goToDashboard();
          } else {
            handleStartAuth();
          }
        }}
      />

      {/* Modal 5: Legal & Compliance Policy */}
      <LegalModal
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: "privacy" })}
      />
    </main>
  );
}
