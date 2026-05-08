import React, { useState } from 'react'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'

export default function RegisterPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (loading) return

    setError('')

    const formData = new FormData(e.currentTarget)
    const password = formData.get('password')
    const confirm = formData.get('confirmPassword')

    if (password && confirm && password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    // Backend currently handles registration via POST form navigation.
    try {
      e.currentTarget.submit()
    } catch {
      setError('Registration failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <main className="pt-24 pb-16">
      <div className="w-full px-6 sm:px-20">
        <div className="max-w-md mx-auto">
          <GlassCard className="p-8">
            <div className="text-indigo-300 text-sm tracking-widest uppercase">Get started</div>
            <h1 className="mt-3 text-3xl font-bold">Register</h1>
            <p className="mt-2 text-gray-300/90 text-sm">Create your account to begin mock interviews.</p>

            {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

            <form action="/register" method="POST" onSubmit={onSubmit} className="mt-6 space-y-4">
              <Input name="name" type="text" placeholder="Full Name" required aria-label="Full name" />
              <Input name="email" type="email" placeholder="Email" required aria-label="Email" />
              <Input name="password" type="password" placeholder="Password" required aria-label="Password" />
              <Input
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                required
                aria-label="Confirm password"
              />

              <Button variant="primary" className="w-full" disabled={loading}>
                {loading ? 'Creating account…' : 'Register'}
              </Button>
            </form>

            <p className="mt-5 text-sm text-gray-400 text-center">
              Already have an account?{' '}
              <a href="/login" className="text-indigo-300 hover:text-white transition">Login</a>
            </p>
          </GlassCard>
        </div>
      </div>
    </main>
  )
}

