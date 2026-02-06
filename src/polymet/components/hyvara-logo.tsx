import { cn } from "@/lib/utils";

export interface HyvaraLogoProps {
  variant?: "full" | "icon";
  theme?: "light" | "dark" | "auto";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  full: {
    sm: "h-6",
    md: "h-8",
    lg: "h-10",
    xl: "h-12",
  },
  icon: {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
    xl: "h-12 w-12",
  },
};

export function HyvaraLogo({
  variant = "full",
  theme = "auto",
  size = "md",
  className,
}: HyvaraLogoProps) {
  // Logo URLs for different themes
  // Light theme: black text/hexagons with orange accents (user's original logos)
  // Dark theme: white text/hexagons with orange accents (orange stays orange)
  const logoUrls = {
    light: {
      full: "https://assets.polymet.ai/wilful-red-554582", // User's original: Black text + orange/black hexagons
      icon: "https://assets.polymet.ai/outdoor-sapphire-701884", // User's original: Orange/black hexagons
    },
    dark: {
      full: "https://v3b.fal.media/files/b/0a8d6288/Jz5EWEEatF_v9cc3RryIp.jpg", // White text + orange/white hexagons
      icon: "https://v3b.fal.media/files/b/0a8d6288/OP16c-wPmaeXS686lYs5t.jpg", // Orange/white hexagons
    },
  };

  // Auto theme defaults to dark for Hyvara
  const effectiveTheme = theme === "auto" ? "dark" : theme;
  const logoUrl = logoUrls[effectiveTheme][variant];

  return (
    <img
      src={logoUrl}
      alt="Hyvara"
      className={cn(
        variant === "icon" ? sizeMap.icon[size] : sizeMap.full[size],
        "object-contain",
        className
      )}
    />
  );
}
