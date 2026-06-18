import { signOutUser } from "@/app/giris/signout-action";

export function AccessDeniedActions() {
  return (
    <form action={signOutUser} className="mt-4">
      <button
        type="submit"
        className="w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 transition hover:bg-red-100"
      >
        Farklı hesapla tekrar dene (çıkış yap)
      </button>
    </form>
  );
}
