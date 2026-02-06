import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import { HyvaraRoleSwitcher } from "@/polymet/components/hyvara-role-switcher";
import type { UserRole } from "@/polymet/data/hyvara-mock-data";

export default function HyvaraRoleSwitcherRender() {
  const [currentRole, setCurrentRole] = useState<UserRole>("brand");

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Role Switcher
            </h2>
            <p className="text-slate-400">
              Global role toggle for demo and testing purposes
            </p>
          </div>

          <div className="flex items-center justify-between p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
            <div>
              <p className="text-sm font-medium text-white">Current Role</p>
              <p className="text-xs text-slate-400 mt-1">
                {currentRole === "brand"
                  ? "Brand Account Executive"
                  : "Partner Account Executive"}
              </p>
            </div>
            <HyvaraRoleSwitcher
              currentRole={currentRole}
              onRoleChange={setCurrentRole}
            />
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
            <h3 className="text-lg font-semibold text-white">
              Role-Specific Changes
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium text-orange-400 mb-2">
                  Brand AE View
                </p>
                <ul className="space-y-1 text-slate-400">
                  <li>• See partner matches</li>
                  <li>• Request presales help</li>
                  <li>• View deal intent signals</li>
                  <li>• Assign accounts to partners</li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-orange-400 mb-2">
                  Partner AE View
                </p>
                <ul className="space-y-1 text-slate-400">
                  <li>• See brand matches</li>
                  <li>• Respond to requests</li>
                  <li>• Set deal intent</li>
                  <li>• Accept account assignments</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
