import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const allowedDomain = process.env.ALLOWED_EMAIL_DOMAIN ?? "eren.k12.tr";

export const { handlers, auth, signIn, signOut } = NextAuth({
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

      return email.toLowerCase().endsWith(`@${allowedDomain.toLowerCase()}`);
    },
    session({ session, token }) {
      if (session.user && token.email) {
        session.user.email = token.email;
      }

      return session;
    },
    jwt({ token, user }) {
      if (user?.email) {
        token.email = user.email;
      }

      return token;
    },
  },
  trustHost: true,
});
