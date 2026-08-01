import { auth } from "@/auth";
import { getUserProfile, findUserByEmail } from "@/lib/auth/users";

export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user?.id && !session?.user?.email) return null;

  let profile = null;

  if (session?.user?.id) {
    try {
      profile = await getUserProfile(session.user.id);
    } catch (error) {
      console.error("getUserProfile error:", error);
    }
  }

  if (!profile && session?.user?.email) {
    try {
      profile = await findUserByEmail(session.user.email);
    } catch (error) {
      console.error("findUserByEmail error:", error);
    }
  }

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
