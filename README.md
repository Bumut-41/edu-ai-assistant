# Eren K12 AI Asistanı

`@eren.k12.tr` Google hesaplarıyla giriş yapan kullanıcılar için Gemini destekli kurum yapay zeka asistanı.

## Özellikler

- Yalnızca `@eren.k12.tr` e-posta alanına izin veren Google OAuth girişi
- Öğretmen, öğrenci ve yönetim modları
- Gemini API ile akışlı sohbet
- Vercel üzerinde canlı yayın için hazır

## Hızlı başlangıç (yerel)

```bash
npm install
copy .env.example .env.local
npm run dev
```

## Ortam değişkenleri

| Değişken | Açıklama |
|----------|----------|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) API anahtarı |
| `AUTH_SECRET` | Rastgele güvenlik anahtarı (`openssl rand -base64 32`) |
| `AUTH_GOOGLE_ID` | Google Cloud OAuth Client ID |
| `AUTH_GOOGLE_SECRET` | Google Cloud OAuth Client Secret |
| `ALLOWED_EMAIL_DOMAIN` | `eren.k12.tr` |
| `AUTH_URL` | Canlı site URL'si (ör. `https://eren-ai.vercel.app`) |

## Google OAuth kurulumu

1. [Google Cloud Console](https://console.cloud.google.com/) → yeni proje oluşturun.
2. **APIs & Services → OAuth consent screen**
   - User Type: **Internal** (yalnızca `eren.k12.tr` Workspace kullanıcıları)
3. **Credentials → Create Credentials → OAuth client ID**
   - Application type: **Web application**
   - Authorized JavaScript origins:
     - `http://localhost:3000`
     - `https://SIZIN-VERCEL-URL.vercel.app`
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google`
     - `https://SIZIN-VERCEL-URL.vercel.app/api/auth/callback/google`
4. Client ID ve Secret değerlerini `.env.local` ve Vercel ortam değişkenlerine ekleyin.

## GitHub'a yükleme

```bash
git add .
git commit -m "Kurum AI asistanı: Gemini + @eren.k12.tr OAuth"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/edu-ai-assistant.git
git push -u origin main
```

## Vercel'de canlıya alma

1. [vercel.com](https://vercel.com) → **Add New Project**
2. GitHub reposunu bağlayın
3. Framework: **Next.js** (otomatik algılanır)
4. Environment Variables bölümüne tüm `.env.example` değerlerini ekleyin
5. Deploy edin
6. Deploy sonrası `AUTH_URL` değerini gerçek Vercel URL'siyle güncelleyin
7. Google OAuth redirect URI'lerine canlı URL'yi ekleyin

## Güvenlik

- Middleware tüm sayfaları korur
- `/api/chat` oturum ve domain kontrolü yapar
- Google `hd=eren.k12.tr` parametresi ile kurum hesabı seçimi yönlendirilir
- `signIn` callback'inde e-posta domaini tekrar doğrulanır
