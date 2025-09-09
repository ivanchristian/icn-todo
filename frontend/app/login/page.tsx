'use client'
import { useState } from 'react'
import { useAppDispatch } from '../../store/hooks'
import { loginThunk } from '../../store/features/authSlice'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const dispatch = useAppDispatch()
  const router = useRouter()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const res = await dispatch(loginThunk({ email, password }))
    if ((res as any).error) setError('Invalid credentials')
    else router.push('/dashboard')
  }

  return (
    <form onSubmit={onSubmit} style={{display:'grid', gap:8}}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <p style={{color:'red'}}>{error}</p>}
      <button type="submit">Login</button>
    </form>
  )
}
