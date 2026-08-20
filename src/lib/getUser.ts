import { auth } from "@/auth";
import { getUserProfile, findUserByEmail } from "@/lib/auth/users";

export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user) return null;

  let profile = null;

  // Try to get profile by ID first (if it's a valid UUID)
  if (session?.user?.id) {
    try {
      profile = await getUserProfile(session.user.id);
    } catch (error) {
      console.error("getUserProfile error:", error);
    }
  }

  // Fallback: try to get profile by email from session
  if (!profile && session?.user?.email) {
    try {
      profile = await findUserByEmail(session.user.email);
    } catch (error) {
      console.error("findUserByEmail error:", error);
    }
  }

  // If we have a profile from DB, use it
  if (profile) {
    return {
      user: {
        id: profile.id,
        email: profile.email,
        user_metadata: {
          full_name: profile.full_name,
          avatar_url: profile.image,
          role: profile.role,
        },
      },
      role: profile.role,
    };
  }

  // Fallback: use session data directly (includes role from JWT)
  if (session?.user?.role) {
    return {
      user: {
        id: session.user.id,
        email: session.user.email ?? "",
        user_metadata: {
          full_name: session.user.name,
          avatar_url: session.user.image,
          role: session.user.role,
        },
      },
      role: session.user.role,
    };
  }

  return null;
}
