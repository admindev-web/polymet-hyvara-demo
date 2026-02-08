import { BrowserRouter } from "react-router-dom";
import { PartnerDashboard } from "@/polymet/pages/partner-dashboard";

export default function PartnerDashboardRender() {
  return (
    <BrowserRouter>
      <PartnerDashboard />
    </BrowserRouter>
  );
}