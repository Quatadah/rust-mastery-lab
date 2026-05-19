import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe auth config for middleware only.
 * Do not import Prisma, bcrypt, or other Node-only modules here.
 */
export const authConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const pathname = nextUrl.pathname;
      const isPublic =
        pathname === "/" ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname.startsWith("/api/auth");

      if (!auth?.user && !isPublic) {
        return false;
      }

      if (
        auth?.user &&
        (pathname === "/login" || pathname === "/register")
      ) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      return true;
    },
  },
} satisfies NextAuthConfig;
