import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma/client";
import { Role } from "@/generated/prisma/enums";
import { ADMIN_EMAIL } from "@/lib/constants";

export type ProfileUser = {
  id: string;
  email: string;
  role: string | null;
  full_name?: string | null;
  password_hash?: string | null;
  image?: string | null;
};

export async function findUserByEmail(email: string): Promise<ProfileUser | null> {
  const user = await prisma.profile.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      role: true,
      fullName: true,
      passwordHash: true,
      image: true,
    },
  });

  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    full_name: user.fullName,
    password_hash: user.passwordHash,
    image: user.image,
  };
}

export async function createUser({
  email,
  password,
  fullName,
}: {
  email: string;
  password: string;
  fullName: string;
}): Promise<{ success: true } | { error: string }> {
  const existing = await findUserByEmail(email);
  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const role = email === ADMIN_EMAIL ? Role.ADMIN : Role.USER;

  try {
    await prisma.profile.create({
      data: {
        email,
        role,
        fullName,
        passwordHash,
      },
    });

    return { success: true };
  } catch (error: any) {
    console.error("createUser error:", error);
    return { error: error.message ?? "Failed to create user" };
  }
}

export async function upsertOAuthUser({
  email,
  fullName,
  image,
}: {
  email: string;
  fullName: string;
  image: string | null;
}): Promise<ProfileUser> {
  const existing = await findUserByEmail(email);

  if (existing) {
    const user = await prisma.profile.update({
      where: { email },
      data: {
        fullName,
        image,
      },
      select: {
        id: true,
        email: true,
        role: true,
        fullName: true,
        image: true,
      },
    });

    return {
      id: user.id,
      email: user.email,
      role: user.role,
      full_name: user.fullName,
      image: user.image,
    };
  }

  const role = email === ADMIN_EMAIL ? Role.ADMIN : Role.USER;

  const user = await prisma.profile.create({
    data: {
      email,
      role,
      fullName,
      image,
    },
    select: {
      id: true,
      email: true,
      role: true,
      fullName: true,
      image: true,
    },
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    full_name: user.fullName,
    image: user.image,
  };
}

export async function getUserProfile(userId: string): Promise<ProfileUser | null> {
  // Validate UUID format before querying
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(userId)) {
    return null;
  }

  const user = await prisma.profile.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      role: true,
      fullName: true,
      image: true,
    },
  });

  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    role: user.role,
    full_name: user.fullName,
    image: user.image,
  };
}

