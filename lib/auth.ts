import { z } from "zod"
import Cookies from "js-cookie"

// In a real app, you would use a secure hashing algorithm and store this in a database
const ADMIN_USERNAME = "muhammadrazidev"
const ADMIN_PASSWORD = "devdevrazi@!"

// Session duration in days (1 day)
const SESSION_DURATION = 1

export const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
})

export async function login(formData: FormData) {
  const validatedFields = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid credentials",
    }
  }

  const { username, password } = validatedFields.data

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return {
      success: false,
      message: "Invalid username or password",
    }
  }

  // Set a cookie
  Cookies.set("admin_session", "authenticated", {
    expires: SESSION_DURATION,
    path: "/",
    secure: process.env.NODE_ENV === "production",
  })

  return {
    success: true,
    message: "Login successful",
  }
}

export function logout() {
  Cookies.remove("admin_session", { path: "/" })
  window.location.href = "/admin/login"
}

export function isAuthenticated() {
  return Cookies.get("admin_session") === "authenticated"
}

export function requireAuth() {
  if (typeof window !== "undefined" && !isAuthenticated()) {
    window.location.href = "/admin/login"
    return false
  }
  return true
}
