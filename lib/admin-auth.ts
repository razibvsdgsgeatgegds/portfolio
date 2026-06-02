import { portfolio } from "@/lib/config"

export const adminAuth = {
  // Validate credentials
  validateCredentials: (username: string, password: string): boolean => {
    return (
      username === portfolio.admin.username &&
      password === portfolio.admin.password
    )
  },

  // Check if session is valid
  isSessionValid: (token: string): boolean => {
    if (!token) return false
    try {
      const decoded = JSON.parse(atob(token))
      return decoded.username === portfolio.admin.username && decoded.exp > Date.now()
    } catch {
      return false
    }
  },

  // Create session token
  createToken: (username: string): string => {
    const token = {
      username,
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    }
    return btoa(JSON.stringify(token))
  },

  // Get token from localStorage
  getToken: (): string | null => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("admin_token")
    }
    return null
  },

  // Save token to localStorage
  saveToken: (token: string): void => {
    if (typeof window !== "undefined") {
      localStorage.setItem("admin_token", token)
    }
  },

  // Clear token
  clearToken: (): void => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_token")
    }
  },
}
