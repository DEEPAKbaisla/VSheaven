import NextAuth, { DefaultSession } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { Role } from "@/generated/prisma/enums";
import { ADMIN_EMAIL } from "@/lib/constants";
import { authConfig } from "./auth.config";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string | null;
    } & DefaultSession["user"];
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        const { findUserByEmail } = await import("@/lib/auth/users");
        const bcrypt = await import("bcryptjs");

        const user = await findUserByEmail(email);
        if (!user?.password_hash) {
          return null;
        }

        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) {
          return null;
        }

        const role =
          user.role ??
          (email === ADMIN_EMAIL ? Role.ADMIN : Role.USER);

        return {
          id: user.id,
          email: user.email,
          name: user.full_name ?? user.email,
          image: user.image ?? undefined,
          role,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        const { upsertOAuthUser } = await import("@/lib/auth/users");
        const profile = await upsertOAuthUser({
          email: user.email,
          fullName: user.name ?? user.email,
          image: user.image ?? null,
        });

        user.id = profile.id;
        user.role = profile.role;
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        if (user.email) {
          const { findUserByEmail } = await import("@/lib/auth/users");
          const profile = await findUserByEmail(user.email);
          if (profile) {
            token.id = profile.id;
            token.role =
              profile.role ??
              (user.email === ADMIN_EMAIL ? Role.ADMIN : Role.USER);
          }
        }
        token.name = user.name ?? token.name;
        token.email = user.email ?? token.email;
        token.picture = user.image ?? token.picture;
      }

      if (trigger === "update" && session) {
        token.name = session.name ?? token.name;
        token.picture = session.image ?? token.picture;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string | null) ?? null;
        session.user.name = token.name as string | null;
        session.user.email = token.email as string;
        session.user.image = token.picture as string | null;
      }

      return session;
    },
  },
});
