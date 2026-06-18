'use client'

import { getToken, removeToken } from '@/lib/auth'

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://les.2developer.my.id'

async function request(endpoint, options = {}) {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (res.status === 401) {
    removeToken()
    window.location.href = '/login'
    throw new Error('Sesi telah berakhir. Silakan login kembali.')
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error.message || `Gagal: ${res.status}`)
  }

  return res.json()
}

export async function apiGet(endpoint) {
  return request(endpoint, { method: 'GET' })
}

export async function apiPost(endpoint, body) {
  return request(endpoint, { method: 'POST', body: JSON.stringify(body) })
}

export async function apiPut(endpoint, body) {
  return request(endpoint, { method: 'PUT', body: JSON.stringify(body) })
}

export async function apiDelete(endpoint) {
  return request(endpoint, { method: 'DELETE' })
}