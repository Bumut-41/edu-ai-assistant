import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const allowedDomain = (process.env.ALLOWED_EMAIL_DOMAIN ?? "eren.k12.tr").trim().toLowerCase();

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      authorization: {
        params: {
          hd: allowedDomain,
          prompt: "select_account",
        },
      },
    }),
  ],
  pages: {
    signIn: "/giris",
    error: "/giris",
  },
  callbacks: {
    signIn({ user, profile }) {
      const email = user.email ?? profile?.email;

      if (!email) {
        return false;
      }

      return email.toLowerCase().endsWith(`@${allowedDomain}`);
    },
    jwt({ token, user, profile }) {
      const email =
        user?.email ??
        (typeof profile?.email === "string" ? profile.email : undefined);

      if (email) {
        token.email = email;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user && typeof token.email === "string") {
        session.user.email = token.email;
      }

      return session;
    },
  },
  trustHost: true,
});
