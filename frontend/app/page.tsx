import Link from 'next/link'
export default function Home() {
  return (
    <div>
      <p>Welcome! Please <Link href="/login">Login</Link> or <Link href="/register">Register</Link>.</p>
    </div>
  )
}
