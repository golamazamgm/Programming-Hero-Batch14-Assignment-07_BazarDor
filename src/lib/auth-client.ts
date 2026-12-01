import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    /** Uses the same origin automatically in the browser if NEXT_PUBLIC_BETTER_AUTH_URL is not set */
    ...(process.env.NEXT_PUBLIC_BETTER_AUTH_URL
        ? { baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL }
        : {}),
});

export const { signIn, signUp, useSession } = createAuthClient()