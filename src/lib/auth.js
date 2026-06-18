'use client'

const TOKEN_KEY = 'les_privat_token'
const AUTH_COOKIE = 'les_privat_auth'

export function getToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token) {
  if (typeof window === 'undefined') return
  localStorage.setItem(TOKEN_KEY, token)
  // Set a simple cookie flag for server-side proxy protection
  document.cookie = `${AUTH_COOKIE}=1; path=/; max-age=${7 * 24 * 60 * 60}; sameSite=lax`
}

export function removeToken() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(TOKEN_KEY)
  // Delete the auth cookie
  document.cookie = `${AUTH_COOKIE}=; path=/; max-age=0`
}

export function isAuthenticated() {
  return !!getToken()
}