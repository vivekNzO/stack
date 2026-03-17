"use server";

import { redirect } from "next/navigation";
import { signIn } from "@/auth";

export async function signInWithGoogle(formData: FormData) {
  const callbackUrl = (formData.get("callbackUrl") as string) || "/saved";
  await signIn("google", { redirectTo: callbackUrl });
}

export async function signInWithGitHub(formData: FormData) {
  const callbackUrl = (formData.get("callbackUrl") as string) || "/saved";
  await signIn("github", { redirectTo: callbackUrl });
}

export async function loginAdmin(
  _prev: { error?: string } | null,
  formData: FormData
): Promise<{ error?: string } | null> {
  const password = formData.get("password");
  const callbackUrl = (formData.get("callbackUrl") as string) || "/admin";
  if (typeof password !== "string" || !password.trim()) {
    return { error: "Password is required" };
  }
  const result = await signIn("credentials", {
    password: password.trim(),
    redirectTo: callbackUrl,
    redirect: false,
  });
  if (result?.error) {
    return { error: "Invalid password" };
  }
  if (result?.url) {
    redirect(result.url);
  }
  redirect(callbackUrl);
}
