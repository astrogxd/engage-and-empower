// ========== NAVIGATION BAR COMPONENT ==========
// Handles site navigation and mobile menu

import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Navbar = ({ currentSection, setCurrentSection }) => {
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation items configuration
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "how-it-works", label: "How It Works" },
    { id: "team", label: "Team" },
    { id: "events", label: "Events" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ];

  // Bank account details for donations
  const bankAccounts = [
    {
      bank: "Standard Bank",
      accountName: "Engage & Empower NPC",
      accountNumber: "12345678901",
      branchCode: "051001",
      accountType: "Business Current Account",
    },
    {
      bank: "First National Bank",
      accountName: "Engage & Empower NPC",
      accountNumber: "98765432109",
      branchCode: "250655",
      accountType: "Non-Profit Account",
    },
  ];

  return (
    <>
      <nav className="bg-[var(--color-navy)] text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo/Brand */}
            <div className="text-xl md:text-2xl font-bold text-[var(--color-coral)]">
              Engage & Empower
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentSection(item.id)}
                  className={`hover:text-[var(--color-coral)] transition-colors duration-300 py-2 ${
                    currentSection === item.id
                      ? "text-[var(--color-coral)] border-b-2 border-[var(--color-coral)]"
                      : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Donate Button */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setShowDonateModal(true)}
                className="bg-[var(--color-coral)] text-white px-4 lg:px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition text-sm lg:text-base"
              >
                Donate
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-3">
              <button
                onClick={() => setShowDonateModal(true)}
                className="bg-[var(--color-coral)] text-white px-3 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition text-sm"
              >
                Donate
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 hover:bg-[var(--color-navy)] rounded-lg transition"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ========== MOBILE MENU OVERLAY ========== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[var(--color-navy)] z-50 md:hidden">
          {/* Header with close button */}
          <div className="flex justify-between items-center p-4 border-b border-gray-700">
            <div className="text-xl font-bold text-[var(--color-coral)]">
              Engage & Empower
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 hover:bg-gray-800 rounded-lg transition"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Mobile Navigation Items */}
          <div className="p-4">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-4 rounded-lg transition-colors duration-300 flex items-center ${
                    currentSection === item.id
                      ? "bg-[var(--color-electric-blue)] text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <span className="flex-1 text-lg font-medium">
                    {item.label}
                  </span>
                  {currentSection === item.id && (
                    <div className="w-2 h-2 bg-[var(--color-coral)] rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Contact Info */}
            <div className="mt-8 p-4 bg-gray-800 rounded-lg">
              <h3 className="text-[var(--color-mustard)] font-semibold mb-3">
                Contact Us
              </h3>
              <div className="space-y-2">
                <a
                  href="tel:+27795067371"
                  className="flex items-center text-gray-300 hover:text-white transition"
                >
                  <PhoneIcon sx={{ fontSize: 18, marginRight: 2 }} />
                  <span>+27 79 506 7371</span>
                </a>
                <a
                  href="mailto:zandimbethe@gmail.com"
                  className="flex items-center text-gray-300 hover:text-white transition"
                >
                  <EmailIcon sx={{ fontSize: 18, marginRight: 2 }} />
                  <span>zandimbethe@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Quick Donate Button in Mobile Menu */}
            <button
              onClick={() => {
                setShowDonateModal(true);
                setMobileMenuOpen(false);
              }}
              className="w-full mt-6 bg-[var(--color-coral)] text-white py-4 rounded-lg font-semibold hover:bg-opacity-90 transition text-lg"
            >
              Make a Donation
            </button>
          </div>
        </div>
      )}

      {/* ========== DONATE MODAL ========== */}
      {showDonateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-[var(--color-navy)]">
                  Support Our Mission
                </h3>
                <button
                  onClick={() => setShowDonateModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Introduction */}
              <p className="text-gray-600 mb-6">
                Your donation helps us provide technology access, mentorship,
                and innovation opportunities to underserved youth. Thank you for
                your support!
              </p>

              {/* Bank Accounts */}
              <div className="space-y-4 mb-6">
                <h4 className="text-lg font-semibold text-[var(--color-navy)]">
                  Bank Transfer Details
                </h4>
                {bankAccounts.map((account, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <h5 className="font-semibold text-[var(--color-coral)] mb-2">
                      {account.bank}
                    </h5>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-medium">Account Name:</span>{" "}
                        {account.accountName}
                      </p>
                      <p>
                        <span className="font-medium">Account Number:</span>{" "}
                        {account.accountNumber}
                      </p>
                      <p>
                        <span className="font-medium">Branch Code:</span>{" "}
                        {account.branchCode}
                      </p>
                      <p>
                        <span className="font-medium">Account Type:</span>{" "}
                        {account.accountType}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Reference:</strong> Please use your name or company
                  name as reference
                  <br />
                  <strong>Tax Deductible:</strong> We are a registered
                  non-profit. Donations may be tax deductible.
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowDonateModal(false)}
                className="w-full mt-6 bg-[var(--color-navy)] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
