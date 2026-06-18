import { signOut } from "@/auth";

export async function signOutUser() {
  "use server";

  await signOut({ redirectTo: "/giris" });
}
