import { useEffect } from "react";
import HyvaraDemoPrototype from "@/polymet/prototypes/hyvara-demo-prototype";

export default function HyvaraDemoPrototypeRender() {
  // FORCE DARK MODE - Add 'dark' class to <html> element
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return <HyvaraDemoPrototype />;
}
