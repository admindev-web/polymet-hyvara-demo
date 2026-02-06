import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoEntry } from "@/polymet/pages/hyvara-demo-entry";

export default function HyvaraDemoEntryRender() {
  return (
    <BrowserRouter>
      <HyvaraDemoEntry />
    </BrowserRouter>
  );
}
