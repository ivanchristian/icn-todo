'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '../../lib/api'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      const res = await api('/auth/register', { method:'POST', body: { email, password } })
      if (res.id) router.push('/login')
    } catch (e:any) {
      setError(e.message || 'Register failed')
    }
  }

  return (
    <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
      <h2>Register</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <p style={{color:'red'}}>{error}</p>}
      <button type="submit">Create account</button>
    </form>
  )
}
