import { BrowserRouter } from "react-router-dom";
import { HyvaraLogo } from "@/polymet/components/hyvara-logo";

export default function HyvaraLogoRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-12 bg-background">
        {/* Light Background */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-foreground">
            Light Background
          </h2>
          <div className="bg-white border border-border rounded-xl p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Full Logo - Sizes</p>
              <div className="flex items-end gap-6">
                <HyvaraLogo variant="full" theme="light" size="sm" />
                <HyvaraLogo variant="full" theme="light" size="md" />
                <HyvaraLogo variant="full" theme="light" size="lg" />
                <HyvaraLogo variant="full" theme="light" size="xl" />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Icon Only - Sizes</p>
              <div className="flex items-end gap-6">
                <HyvaraLogo variant="icon" theme="light" size="sm" />
                <HyvaraLogo variant="icon" theme="light" size="md" />
                <HyvaraLogo variant="icon" theme="light" size="lg" />
                <HyvaraLogo variant="icon" theme="light" size="xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Dark Background */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-foreground">Dark Background</h2>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                Full Logo - Sizes (Inverted)
              </p>
              <div className="flex items-end gap-6">
                <HyvaraLogo variant="full" theme="dark" size="sm" />
                <HyvaraLogo variant="full" theme="dark" size="md" />
                <HyvaraLogo variant="full" theme="dark" size="lg" />
                <HyvaraLogo variant="full" theme="dark" size="xl" />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-400">Icon Only - Sizes</p>
              <div className="flex items-end gap-6">
                <HyvaraLogo variant="icon" theme="dark" size="sm" />
                <HyvaraLogo variant="icon" theme="dark" size="md" />
                <HyvaraLogo variant="icon" theme="dark" size="lg" />
                <HyvaraLogo variant="icon" theme="dark" size="xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Auto Theme (Default) */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-foreground">
            Auto Theme (Default)
          </h2>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">Full Logo</p>
              <HyvaraLogo variant="full" size="lg" />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-400">Icon Only</p>
              <HyvaraLogo variant="icon" size="lg" />
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
