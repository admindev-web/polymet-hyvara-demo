import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoEntry } from "@/polymet/pages/hyvara-demo-entry";
import { HyvaraDemoBrand } from "@/polymet/pages/hyvara-demo-brand";
import { HyvaraDemoPartner } from "@/polymet/pages/hyvara-demo-partner";
import { PartnerDashboard } from "@/polymet/pages/partner-dashboard";

export default function HyvaraDemoPrototype() {
  // FORCE DARK MODE - Add 'dark' class to <html> element
  useEffect(() => {
    document.documentElement.classList.add('dark');
    // Remove light mode class if it exists
    document.documentElement.classList.remove('light');
    
    // Cleanup function to maintain dark mode
    return () => {
      document.documentElement.classList.add('dark');
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/demo" replace />} />
        <Route path="/demo" element={<HyvaraDemoEntry />} />
        <Route path="/demo/brand" element={<HyvaraDemoBrand />} />
        <Route path="/demo/partner" element={<HyvaraDemoPartner />} />
        <Route path="/partner/dashboard" element={<PartnerDashboard />} />
      </Routes>
    </Router>
  );
}
