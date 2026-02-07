import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { PartnerDashboard } from "@/polymet/pages/partner-dashboard";

export default function PartnerDashboardRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <PartnerDashboard />
    </BrowserRouter>
  );
}