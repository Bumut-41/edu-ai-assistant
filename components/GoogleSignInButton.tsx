"use client";

import { signIn } from "next-auth/react";

interface GoogleSignInButtonProps {
  callbackUrl?: string;
}

export function GoogleSignInButton({ callbackUrl = "/" }: GoogleSignInButtonProps) {
  return (
    <button
      type="button"
      onClick={() => signIn("google", { callbackUrl })}
      className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50"
    >
      <GoogleIcon />
      Google ile giriş yap
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="#EA4335"
        d="M12 10.2v3.6h5.1c-.2 1.2-1.6 3.5-5.1 3.5-3.1 0-5.6-2.5-5.6-5.6S8.9 6.1 12 6.1c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.8 3.7 14.6 2.7 12 2.7 7.2 2.7 3.3 6.6 3.3 11.4s3.9 8.7 8.7 8.7c5 0 8.3-3.5 8.3-8.5 0-.6-.1-1-.2-1.4H12z"
      />
      <path
        fill="#34A853"
        d="M3.7 7.5 6.5 9.6C7.4 7.5 9.5 6.1 12 6.1c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.8 3.7 14.6 2.7 12 2.7 7.2 2.7 3.3 6.6 3.3 11.4c0 1.5.4 2.9 1.1 4.1L3.7 7.5z"
      />
      <path
        fill="#4A90E2"
        d="M12 20.1c2.4 0 4.4-.8 5.9-2.1l-2.9-2.2c-.8.5-1.8.9-3 .9-2.3 0-4.2-1.5-4.9-3.6L3.7 16.5c1.5 3 4.6 5 8.3 5z"
      />
      <path
        fill="#FBBC05"
        d="M20.2 12.3c0-.5 0-1-.1-1.4H12v3.6h5.1c-.2 1.2-1.6 3.5-5.1 3.5-3.1 0-5.6-2.5-5.6-5.6S8.9 6.1 12 6.1c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.8 3.7 14.6 2.7 12 2.7 7.2 2.7 3.3 6.6 3.3 11.4s3.9 8.7 8.7 8.7c5 0 8.3-3.5 8.3-8.5 0-.6-.1-1-.2-1.4H12z"
        opacity="0"
      />
    </svg>
  );
}
