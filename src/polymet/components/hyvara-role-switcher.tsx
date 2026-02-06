import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserRole } from "@/polymet/data/hyvara-mock-data";

export interface HyvaraRoleSwitcherProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  className?: string;
}

export function HyvaraRoleSwitcher({
  currentRole,
  onRoleChange,
  className,
}: HyvaraRoleSwitcherProps) {
  const roleLabels: Record<UserRole, string> = {
    brand: "Brand Account Executive",
    partner: "Partner Account Executive",
  };

  const roleDescriptions: Record<UserRole, string> = {
    brand: "Adobe Account Executive managing partner relationships",
    partner: "Partner Account Executive collaborating with Adobe",
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className={`border-orange-500/30 bg-slate-900/50 hover:bg-slate-800 hover:border-orange-500/50 ${className}`}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-sm text-slate-300">
              {roleLabels[currentRole]}
            </span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-80 bg-slate-900 border-slate-800"
      >
        <DropdownMenuLabel className="text-slate-400 text-xs uppercase tracking-wider">
          Demo & Testing Mode
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-800" />

        <DropdownMenuItem
          onClick={() => onRoleChange("brand")}
          className={`cursor-pointer ${
            currentRole === "brand"
              ? "bg-orange-500/10 text-orange-400"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <div className="flex flex-col gap-1 py-2">
            <div className="flex items-center gap-2">
              {currentRole === "brand" && (
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              )}
              <span className="font-medium">Brand Account Executive</span>
            </div>
            <span className="text-xs text-slate-400">
              {roleDescriptions.brand}
            </span>
          </div>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => onRoleChange("partner")}
          className={`cursor-pointer ${
            currentRole === "partner"
              ? "bg-orange-500/10 text-orange-400"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <div className="flex flex-col gap-1 py-2">
            <div className="flex items-center gap-2">
              {currentRole === "partner" && (
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              )}
              <span className="font-medium">Partner Account Executive</span>
            </div>
            <span className="text-xs text-slate-400">
              {roleDescriptions.partner}
            </span>
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-slate-800" />

        <div className="px-2 py-2">
          <p className="text-xs text-slate-500">
            Role switching changes language, dashboards, available actions, and
            data visibility for testing purposes.
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
