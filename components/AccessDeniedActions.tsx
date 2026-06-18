"use client";

import { signOut } from "next-auth/react";

export function AccessDeniedActions() {
  return (
    <button
      type="button"
      onClick={() => void signOut({ callbackUrl: "/giris" })}
      className="mt-4 w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 transition hover:bg-red-100"
    >
      Farklı hesapla tekrar dene (çıkış yap)
    </button>
  );
}
