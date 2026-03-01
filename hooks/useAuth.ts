'use client'

import { useAuthStore } from '@/lib/stores/auth-store'

export function useAuth() {
  const { user, isAuthenticated, login, logout } = useAuthStore()
  return { user, isAuthenticated, login, logout }
}

