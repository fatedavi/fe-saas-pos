import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { ROLES } from '@/config/roles'
import { env } from '@/config/env'
import { api } from '@/lib/api'
import { clearSession, getSession, setSession } from '@/lib/storage'

const AuthContext = createContext(null)

const MERCHANT = {
  id: 'm-ruang-tenang',
  name: 'Ruang Tenang',
  slug: 'ruang-tenang',
}

const MOCK_USERS = {
  'admin@santaipos.id': {
    id: 'u-platform-admin',
    name: 'Arif Rahman',
    email: 'admin@santaipos.id',
    role: ROLES.PLATFORM_ADMIN,
  },
  'admin@kopiruangtenang.id': {
    id: 'u-platform-admin',
    name: 'Ahmad Fauzi',
    email: 'admin@kopiruangtenang.id',
    role: ROLES.PLATFORM_ADMIN,
  },
  'owner@ruangtenang.id': {
    id: 'u-owner',
    name: 'Rani Prameswari',
    email: 'owner@ruangtenang.id',
    role: ROLES.OWNER,
    merchant: MERCHANT,
  },
  'manager@ruangtenang.id': {
    id: 'u-manager',
    name: 'Bagas Prasetyo',
    email: 'manager@ruangtenang.id',
    role: ROLES.MANAGER,
    merchant: MERCHANT,
  },
  'kasir@ruangtenang.id': {
    id: 'u-cashier',
    name: 'Nadia Putri',
    email: 'kasir@ruangtenang.id',
    role: ROLES.CASHIER,
    merchant: MERCHANT,
  },
  'gudang@ruangtenang.id': {
    id: 'u-warehouse',
    name: 'Yoga Saputra',
    email: 'gudang@ruangtenang.id',
    role: ROLES.WAREHOUSE,
    merchant: MERCHANT,
  },
}

export const DEMO_ACCOUNTS = [
  { email: 'admin@santaipos.id', label: 'Admin Platform', role: ROLES.PLATFORM_ADMIN },
  { email: 'owner@ruangtenang.id', label: 'Pemilik', role: ROLES.OWNER },
  { email: 'manager@ruangtenang.id', label: 'Manajer', role: ROLES.MANAGER },
  { email: 'kasir@ruangtenang.id', label: 'Kasir', role: ROLES.CASHIER },
  { email: 'gudang@ruangtenang.id', label: 'Staff Gudang', role: ROLES.WAREHOUSE },
]

export function AuthProvider({ children }) {
  const [session, setSessionState] = useState(() => getSession())

  const login = useCallback(async ({ email, password }) => {
    const normalizedEmail = String(email || '').trim().toLowerCase()
    const user = MOCK_USERS[normalizedEmail]

    if (!user || !String(password || '').trim()) {
      throw new Error('Email atau kata sandi tidak sesuai.')
    }

    const nextSession = {
      user,
      token: `mock-${user.id}-${Date.now()}`,
      mock: true,
    }

    setSession(nextSession)
    setSessionState(nextSession)
    return nextSession
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setSessionState(null)
  }, [])

  const value = useMemo(() => ({
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAuthenticated: Boolean(session?.user),
    login,
    logout,
  }), [session, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider')
  }
  return context
}
