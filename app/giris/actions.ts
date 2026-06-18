import { signIn } from "@/auth";

export async function signInWithGoogle(callbackUrl: string) {
  "use server";

  await signIn("google", { redirectTo: callbackUrl });
}
