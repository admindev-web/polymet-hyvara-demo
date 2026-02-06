import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { HyvaraDemoEntry } from "@/polymet/pages/hyvara-demo-entry";
import { HyvaraDemoBrand } from "@/polymet/pages/hyvara-demo-brand";
import { HyvaraDemoPartner } from "@/polymet/pages/hyvara-demo-partner";

export default function HyvaraDemoPrototype() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/demo" replace />} />
        <Route path="/demo" element={<HyvaraDemoEntry />} />
        <Route path="/demo/brand" element={<HyvaraDemoBrand />} />
        <Route path="/demo/partner" element={<HyvaraDemoPartner />} />
      </Routes>
    </Router>
  );
}
