import { BookOpen, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NOT_VERIFIED_CODE, useAuth } from '../context/AuthContext'
import { isAllowedUser } from '../lib/email'

const ERRORS = {
  'auth/invalid-credential': 'Incorrect email or password. Please check your details.',
  'auth/user-not-found': 'No account found with this email. Please register first.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes before trying again.',
  'auth/network-request-failed': 'Network problem. Check your internet connection.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/invalid-email': 'Please enter a valid email address.',
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [needsVerification, setNeedsVerification] = useState(false)
  const [busy, setBusy] = useState(false)

  const { user, login, resendVerification, firebaseReady } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/dashboard'

  if (isAllowedUser(user)) return <Navigate to="/dashboard" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setNeedsVerification(false)
    setBusy(true)
    try {
      await login(email, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      if (err.code === NOT_VERIFIED_CODE) setNeedsVerification(true)
      setError(ERRORS[err.code] || err.message || 'Could not sign in. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function handleResend() {
    setError('')
    setInfo('')
    setBusy(true)
    try {
      await resendVerification(email, password)
      setInfo('A new verification email has been sent. Verify it, then sign in.')
    } catch (err) {
      setError(ERRORS[err.code] || err.message || 'Could not resend the email.')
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
          <CardTitle className="font-display mt-3 text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in with your institutional email.</CardDescription>
        </CardHeader>
        <CardContent>
          {!firebaseReady && (
            <Alert variant="warning" className="mb-5">Firebase setup is needed. Check your .env file.</Alert>
          )}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@iiuc.ac.bd" autoComplete="username" className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input id="password" required minLength={6} type={show ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="Your password"
                  autoComplete="current-password" className="h-11 pr-11" />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-slate-200">
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && <Alert variant="destructive">{error}</Alert>}
            {info && <Alert variant="success">{info}</Alert>}
            {needsVerification && (
              <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={handleResend}>
                Resend verification email
              </Button>
            )}

            <Button type="submit" size="lg" className="h-11 w-full" disabled={busy || !firebaseReady}>
              {busy ? 'Please wait...' : 'Sign in'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">
            New here?{' '}
            <Link to="/register" className="text-violet-300 hover:text-white">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
