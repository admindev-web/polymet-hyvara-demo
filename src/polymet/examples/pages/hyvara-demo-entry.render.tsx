import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoEntry } from "@/polymet/pages/hyvara-demo-entry";

export default function HyvaraDemoEntryRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <HyvaraDemoEntry />
    </BrowserRouter>
  );
}
