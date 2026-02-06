import { BrowserRouter } from "react-router-dom";
import { HyvaraDemo } from "@/polymet/pages/hyvara-demo";

export default function HyvaraDemoRender() {
  return (
    <BrowserRouter>
      <HyvaraDemo />
    </BrowserRouter>
  );
}
