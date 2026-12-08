import { BookOpen } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '../context/AuthContext'
import { isAllowedUser } from '../lib/email'

const ERRORS = {
  'auth/email-already-in-use': 'This email already has an account. Please sign in instead.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/weak-password': 'Your password is too weak. Use at least 6 characters.',
  'auth/network-request-failed': 'Network problem. Check your internet connection.',
  'auth/operation-not-allowed': 'Email/password registration is not enabled in Firebase.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
}

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const { user, register, firebaseReady } = useAuth()

  if (isAllowedUser(user)) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setBusy(true)
    try {
      await register(name, email, password)
      setMessage('Account created! A verification email has been sent. Verify your institutional email, then sign in.')
      setName('')
      setEmail('')
      setPassword('')
    } catch (err) {
      setError(ERRORS[err.code] || err.message || 'Could not create account. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page-shell flex min-h-[75vh] items-center justify-center py-16">
      <Card className="w-full max-w-md p-2 sm:p-4">
        <CardHeader className="items-center text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-400/15 text-violet-300">
            <BookOpen size={26} />
          </span>
          <CardTitle className="font-display mt-3 text-2xl">Create your account</CardTitle>
          <CardDescription>Only @ac.bd institutional emails can register.</CardDescription>
        </CardHeader>
        <CardContent>
          {!firebaseReady && (
            <Alert variant="warning" className="mb-5">Firebase setup is needed. Check your .env file.</Alert>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Your name" autoComplete="name" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email">Institutional email</Label>
              <Input id="reg-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@iiuc.ac.bd" autoComplete="username" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-password">Password</Label>
              <Input id="reg-password" required minLength={6} type="password" value={password}
                onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters"
                autoComplete="new-password" className="h-11" />
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}
            {message && <Alert variant="success">{message}</Alert>}

            <Button type="submit" size="lg" className="h-11 w-full" disabled={busy || !firebaseReady}>
              {busy ? 'Creating account...' : 'Create account'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">
            Already a member?{' '}
            <Link to="/login" className="text-violet-300 hover:text-white">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
