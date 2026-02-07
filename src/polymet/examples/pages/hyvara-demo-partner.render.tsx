import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoPartner } from "@/polymet/pages/hyvara-demo-partner";

export default function HyvaraDemoPartnerRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <HyvaraDemoPartner />
    </BrowserRouter>
  );
}
