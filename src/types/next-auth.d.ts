// next-auth.d.ts

import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string; // optional
      role?: string; // custom field added in your session callback
    };
  }

  interface User {
    username?: string;
    role?: string;
  }

  interface JWT {
    username?: string;
    role?: string;
  }
}
