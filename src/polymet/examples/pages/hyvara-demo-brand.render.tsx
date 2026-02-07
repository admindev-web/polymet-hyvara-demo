import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoBrand } from "@/polymet/pages/hyvara-demo-brand";

export default function HyvaraDemoBrandRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <HyvaraDemoBrand />
    </BrowserRouter>
  );
}
