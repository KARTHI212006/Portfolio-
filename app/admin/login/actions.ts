"use server";

import { redirect } from "next/navigation";
import { login } from "@/lib/auth";

export interface LoginState {
  error?: string;
  /** Echoed back so React's post-action form reset does not clear what the user typed. */
  email?: string;
}

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = form.get("email");
  const password = form.get("password");
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return { error: "Enter your email and password.", email: typeof email === "string" ? email : "" };
  }
  if (email.length > 254 || password.length > 200) return { error: "Incorrect email or password.", email: email.slice(0, 254) };

  const result = await login(email, password);
  if (!result.ok) return { error: result.error, email };
  redirect("/admin");
}
