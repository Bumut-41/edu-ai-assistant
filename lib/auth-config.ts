export function getAuthConfigStatus() {
  const missing: string[] = [];

  if (!process.env.AUTH_SECRET?.trim()) {
    missing.push("AUTH_SECRET");
  }

  if (!process.env.AUTH_GOOGLE_ID?.trim()) {
    missing.push("AUTH_GOOGLE_ID");
  }

  if (!process.env.AUTH_GOOGLE_SECRET?.trim()) {
    missing.push("AUTH_GOOGLE_SECRET");
  }

  return {
    ok: missing.length === 0,
    missing,
  };
}
