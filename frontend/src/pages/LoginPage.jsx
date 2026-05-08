import React, { useState } from 'react'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'

export default function LoginPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (loading) return

    setError('')
    setLoading(true)

    // Backend currently handles login via POST form navigation.
    // Keep native submit for compatibility with existing backend routes.
    try {
      e.currentTarget.submit()
    } catch {
      setError('Login failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <main className="pt-24 pb-16">
      <div className="w-full px-6 sm:px-20">
        <div className="max-w-md mx-auto">
          <GlassCard className="p-8">
            <div className="text-indigo-300 text-sm tracking-widest uppercase">Welcome back</div>
            <h1 className="mt-3 text-3xl font-bold">Login</h1>
            <p className="mt-2 text-gray-300/90 text-sm">Practice smarter interviews with AI feedback.</p>

            {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

            <form action="/login" method="POST" onSubmit={onSubmit} className="mt-6 space-y-4">
              <Input name="email" type="email" placeholder="Email" required aria-label="Email" />
              <Input name="password" type="password" placeholder="Password" required aria-label="Password" />

              <Button variant="primary" className="w-full" disabled={loading}>
                {loading ? 'Logging in…' : 'Login'}
              </Button>
            </form>

            <p className="mt-5 text-sm text-gray-400 text-center">
              Don’t have an account?{' '}
              <a href="/register" className="text-indigo-300 hover:text-white transition">Register</a>
            </p>
          </GlassCard>
        </div>
      </div>
    </main>
  )
}

