"use client";

import type { UserRole } from "@/lib/types";
import { roleDescriptions, roleLabels } from "@/lib/prompts";

const roles: UserRole[] = ["teacher", "student", "admin"];

interface RoleSelectorProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
  disabled?: boolean;
}

export function RoleSelector({ value, onChange, disabled }: RoleSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {roles.map((role) => {
        const active = value === role;

        return (
          <button
            key={role}
            type="button"
            disabled={disabled}
            onClick={() => onChange(role)}
            className={[
              "rounded-2xl border px-4 py-3 text-left transition",
              active
                ? "border-blue-500 bg-blue-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-slate-300",
              disabled ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            <div className="text-sm font-semibold text-slate-900">
              {roleLabels[role]}
            </div>
            <div className="mt-1 text-xs leading-5 text-slate-500">
              {roleDescriptions[role]}
            </div>
          </button>
        );
      })}
    </div>
  );
}
