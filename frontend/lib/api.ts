import Cookies from 'js-cookie'

const BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000'

async function request(path: string, options: any = {}) {
  const headers: any = { 'Content-Type':'application/json', ...(options.headers || {}) }
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: 'no-store',
  })
  if (!res.ok) {
    const txt = await res.text()
    throw new Error(txt || res.statusText)
  }
  return res.json()
}

export const api = request

export async function apiAuth(path: string, options: any = {}) {
  const token = Cookies.get('token')
  const headers = { ...(options.headers || {}), Authorization: `Bearer ${token}` }
  return request(path, { ...options, headers })
}
