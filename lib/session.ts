import { auth } from "@/auth";

const allowedDomain = (process.env.ALLOWED_EMAIL_DOMAIN ?? "eren.k12.tr").trim().toLowerCase();

export async function requireInstitutionSession() {
  const session = await auth();

  if (!session?.user?.email) {
    return null;
  }

  const email = session.user.email.toLowerCase();

  if (!email.endsWith(`@${allowedDomain.toLowerCase()}`)) {
    return null;
  }

  return session;
}
