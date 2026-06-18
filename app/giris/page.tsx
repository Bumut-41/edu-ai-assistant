import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { AccessDeniedActions } from "@/components/AccessDeniedActions";
import { getAuthConfigStatus } from "@/lib/auth-config";

const errorMessages: Record<string, string> = {
  AccessDenied:
    "Bu hizmet yalnızca @eren.k12.tr e-posta adresi ile giriş yapan kurum kullanıcılarına açıktır.",
  Configuration: "Kimlik doğrulama yapılandırması eksik. Lütfen yöneticinize başvurun.",
  Default: "Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.",
};

interface LoginPageProps {
  searchParams: Promise<{
    error?: string;
    callbackUrl?: string;
  }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const authConfig = getAuthConfigStatus();
  const errorKey = params.error ?? "";
  const errorMessage = errorMessages[errorKey] ?? (errorKey ? errorMessages.Default : null);
  const callbackUrl = params.callbackUrl ?? "/";

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-lg items-center px-4 py-10">
      <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-blue-600">Eren K12</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Kurum AI Asistanı
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Devam etmek için kurum Google hesabınızla giriş yapın. Yalnızca{" "}
          <span className="font-semibold text-slate-800">@eren.k12.tr</span>{" "}
          e-posta adresleri kabul edilir.
        </p>

        {errorMessage ? (
          <div className="mt-5">
            <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </p>
            {errorKey === "AccessDenied" ? <AccessDeniedActions /> : null}
          </div>
        ) : null}

        {!authConfig.ok ? (
          <div className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <p className="font-medium">Sunucu yapılandırması eksik</p>
            <p className="mt-2 leading-6">
              Vercel ortam değişkenlerinde şu değerler tanımlı değil:{" "}
              <span className="font-mono">{authConfig.missing.join(", ")}</span>
            </p>
            <p className="mt-2 leading-6">
              Vercel → Settings → Environment Variables bölümünden ekleyip
              projeyi yeniden deploy edin.
            </p>
          </div>
        ) : null}

        <div className="mt-8">
          <GoogleSignInButton callbackUrl={callbackUrl} disabled={!authConfig.ok} />
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Google Education Fundamentals hesabınızla güvenli oturum açarsınız.
          Bu platform kurum içi kullanım için tasarlanmıştır.
        </p>
      </div>
    </div>
  );
}
