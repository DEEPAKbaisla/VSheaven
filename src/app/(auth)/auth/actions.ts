"use server";

import { signIn, signOut } from "@/auth";
import { createUser } from "@/lib/auth/users";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password" };
    }
    throw error;
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("name") as string;

  const result = await createUser({ email, password, fullName });

  if ("error" in result) {
    return { error: result.error };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Account created but sign in failed. Please try logging in." };
    }
    throw error;
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signout() {
  await signOut({ redirectTo: "/" });
}
