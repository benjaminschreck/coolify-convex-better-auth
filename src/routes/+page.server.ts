import type { PageServerLoad } from "./$types";
import { api } from "$convex/_generated/api";
import { createConvexHttpClient } from "@mmailaender/convex-better-auth-svelte/sveltekit";

export const load: PageServerLoad = async ({ locals }) => {
  // Only fetch current user if there's an auth token
  if (!locals.token) {
    return { currentUser: null };
  }

  try {
    const client = createConvexHttpClient({ token: locals.token });
    const currentUser = await client.query(api.auth.getCurrentUser, {});
    return { currentUser };
  } catch (error) {
    // If there's an error (e.g., invalid token), return null
    console.error('Error fetching current user:', error);
    return { currentUser: null };
  }
};
