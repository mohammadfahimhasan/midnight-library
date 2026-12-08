import { createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'

import { auth, firebaseReady } from '../firebase/config'
import { isAllowedUser, isInstitutionalEmail } from '../lib/email'

const AuthContext = createContext(null)

const DOMAIN_MESSAGE = 'Use your institutional email ending in @ac.bd.'
export const NOT_VERIFIED_CODE = 'app/email-not-verified'

function notVerifiedError() {
  const error = new Error('Please verify your institutional email before signing in. Check your inbox (and spam folder).')
  error.code = NOT_VERIFIED_CODE
  return error
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth && firebaseReady))
  // While register()/login() run their own checks, the listener must not sign
  // the user out in the middle of sending the verification email.
  const busyRef = useRef(false)

  useEffect(() => {
    if (!auth || !firebaseReady) return undefined

    // Firebase restores the saved session on refresh, so a valid user stays signed in.
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (busyRef.current) return
      try {
        if (!currentUser) {
          setUser(null)
          return
        }
        try {
          await reload(currentUser) // pick up emailVerified changes
        } catch (error) {
          // A network failure on refresh must not sign out a valid user.
          if (error?.code !== 'auth/network-request-failed') throw error
        }
        const latest = auth.currentUser
        if (isAllowedUser(latest)) {
          setUser(latest)
        } else {
          setUser(null)
          await signOut(auth)
        }
      } catch (error) {
        console.error('Authentication state error:', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
  }, [])

  function assertReady() {
    if (!firebaseReady || !auth) throw new Error('Firebase is not configured correctly.')
  }

  async function register(name, email, password) {
    assertReady()
    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanName) throw new Error('Please enter your full name.')
    if (!isInstitutionalEmail(cleanEmail)) throw new Error(DOMAIN_MESSAGE)

    busyRef.current = true
    try {
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password)
      await updateProfile(credential.user, { displayName: cleanName })
      await sendEmailVerification(credential.user)
      await signOut(auth) // must verify the email first
      setUser(null)
      return { verificationSent: true }
    } finally {
      busyRef.current = false
    }
  }

  async function login(email, password) {
    assertReady()
    const cleanEmail = email.trim().toLowerCase()
    if (!isInstitutionalEmail(cleanEmail)) throw new Error(DOMAIN_MESSAGE)

    busyRef.current = true
    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password)
      await reload(credential.user)
      const latest = auth.currentUser
      if (!latest?.emailVerified) {
        await signOut(auth)
        setUser(null)
        throw notVerifiedError()
      }
      if (!isAllowedUser(latest)) {
        await signOut(auth)
        setUser(null)
        throw new Error(DOMAIN_MESSAGE)
      }
      setUser(latest)
      return latest
    } finally {
      busyRef.current = false
    }
  }

  // Lets a user who never received the first email ask for another one.
  async function resendVerification(email, password) {
    assertReady()
    const cleanEmail = email.trim().toLowerCase()
    if (!isInstitutionalEmail(cleanEmail)) throw new Error(DOMAIN_MESSAGE)

    busyRef.current = true
    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password)
      await reload(credential.user)
      if (!auth.currentUser?.emailVerified) {
        await sendEmailVerification(credential.user)
      }
      await signOut(auth)
      setUser(null)
    } finally {
      busyRef.current = false
    }
  }

  async function logout() {
    if (auth) await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, resendVerification, logout, firebaseReady }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside AuthProvider')
  return value
}
