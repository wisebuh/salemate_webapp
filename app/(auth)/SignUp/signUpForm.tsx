'use client';
import React, { useState, useEffect } from 'react'
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
} from 'firebase/auth'
import { Loader } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase' 
import { useRouter } from 'next/navigation'



type Country = {
  name: string
  dial_code: string
  code: string
  flag: string
}

const toFlag = (code: string) =>
  code.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)))

export default function SignUpForm() {
  const router = useRouter() // ✅ moved to top of component
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [verifyEmail, setVerifyEmail] = useState(false)
  const [countries, setCountries] = useState<Country[]>([])
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const [countryLoading, setCountryLoading] = useState(true)

  const { name, email, phone, password, confirmPassword } = form

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch('https://countriesnow.space/api/v0.1/countries/codes')
        const json = await res.json()
        const parsed: Country[] = (json.data as any[])
          .filter(c => c.dial_code)
          .map(c => ({ name: c.name, dial_code: c.dial_code, code: c.code, flag: toFlag(c.code) }))
          .sort((a, b) => a.name.localeCompare(b.name))
        setCountries(parsed)
        setSelectedCountry(parsed.find(c => c.code === 'NG') ?? parsed[0])
      } catch {
        const fallback = { name: 'Nigeria', dial_code: '+234', code: 'NG', flag: '🇳🇬' }
        setCountries([fallback])
        setSelectedCountry(fallback)
      } finally {
        setCountryLoading(false)
      }
    }
    fetchCountries()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) { setError("Passwords don't match."); return }
    
    setLoading(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(user, { displayName: name })

      // FIX: Store phone number in Firestore instead of calling updatePhoneNumber,
      // which requires a full SMS/reCAPTCHA verification flow.
      await setDoc(doc(db, 'users', user.uid), {
        name,
        email,
        phone: `${selectedCountry?.dial_code ?? ''}${phone}`,
        createdAt: new Date().toISOString(),
        role: 'member',
      }, { merge: true })

      await sendEmailVerification(user)
      setVerifyEmail(true)
    } catch (err: any) {
      console.error("Email Sign Up Error:", err);
      setError(firebaseError(err.code) || err.message);
    } finally {
      setLoading(false)
    }
  }


// inside SignUp()

const handleGoogleSignUp = async () => {
  setLoading(true)
  setError('')

  try {
    const provider = new GoogleAuthProvider()

    const result = await signInWithPopup(auth, provider)

    const user = result.user

    // Create / update Firestore user document
    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        provider: 'google',
        createdAt: new Date().toISOString(),
        role: 'member',
      },
      { merge: true }
    )

    router.push('/Dashboard')

  } catch (err: any) {
    console.error("Google Sign Up Error:", err);
    setError(firebaseError(err.code) || err.message);
  } finally {
    setLoading(false)
  }
}
  if (verifyEmail) {
    return (
        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">
            <svg className="h-7 w-7 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0L12 13.5 2.25 6.75" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Check your inbox</h1>
          <p className="text-sm text-gray-500 mb-1">We sent a verification link to</p>
          <p className="text-sm font-medium text-gray-800 mb-6">{email}</p>
          <p className="text-xs text-gray-400 mb-6">
            Click the link in the email to activate your account. It may take a minute — check your spam folder too.
          </p>
          <ResendButton email={email} />
          <p className="text-xs text-center text-gray-400 mt-6">
            Already verified?{' '}
            <a href="/Login" className="text-blue-600 hover:underline">Sign in</a>
          </p>
        </div>
    )
  }

  return (
      <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Create an account</h1>
        <p className="text-sm text-gray-500 mb-6">Sign up to get started</p>

        <button
          onClick={handleGoogleSignUp}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition mb-4 disabled:opacity-50"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-4">
          <hr className="flex-1 border-gray-100" />
          <span className="text-xs text-gray-400">or</span>
          <hr className="flex-1 border-gray-100" />
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              name="name" type="text" placeholder="John Doe"
              value={name} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email" type="email" placeholder="you@example.com"
              value={email} onChange={handleChange} required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
            <div className="flex gap-2">
              <div className="relative shrink-0">
                <select
                  disabled={countryLoading}
                  value={selectedCountry?.code ?? ''}
                  onChange={e => {
                    const found = countries.find(c => c.code === e.target.value)
                    if (found) setSelectedCountry(found)
                  }}
                  className="h-full appearance-none border border-gray-200 rounded-lg pl-3 pr-7 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer disabled:opacity-60 transition"
                >
                  {countryLoading ? (
                    <option>Loading…</option>
                  ) : (
                    countries.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.dial_code}
                      </option>
                    ))
                  )}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                  <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              <input
                name="phone" type="tel" placeholder="8012345670"
                value={phone} onChange={handleChange} required
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
            {phone && selectedCountry && (
              <p className="text-xs text-gray-400 mt-1">
                Full number: {selectedCountry.dial_code}{phone}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="flex w-full border border-gray-200 rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
              <input
                name="password" type={showPassword ? 'text' : 'password'}
                placeholder="Min. 6 characters" value={password}
                onChange={handleChange} required minLength={6}
                className="w-full border-none py-2.5 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                className="py-2.5 flex items-center text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? (
                    // Eye-off icon
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
                    </svg>
                  ) : (
                    // Eye icon
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
            <div className="flex w-full border border-gray-200 rounded-lg px-3 focus-within:ring-2 focus-within:ring-blue-500 transition">
              <input
                name="confirmPassword" type={showConfirm ? 'text' : 'password'}
                placeholder="Min. 6 characters" value={confirmPassword}
                onChange={handleChange} required minLength={6}
                className="w-full border-none py-2.5 text-sm outline-none"
                onPaste={()=>setError("Not allowed!")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(p => !p)}
                className="py-2.5 flex items-center text-gray-400 hover:text-gray-600 transition"
              >
               {showConfirm ? (
                    // Eye-off icon
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
                    </svg>
                  ) : (
                    // Eye icon
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
              </button>
            </div>
            {confirmPassword && (
              <p className={`text-xs mt-1 ${password === confirmPassword ? 'text-green-500' : 'text-red-400'}`}>
                {password === confirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
              </p>
            )}
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || password !== confirmPassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:opacity-50"
          >
            {loading ? <Loader className='animate-spin mx-auto'/>: 'Create account'}
          </button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-6">
          Already have an account?{' '}
          <a href="/Login" className="text-blue-600 hover:underline">Sign in</a>
        </p>
      </div>
  )
}

function ResendButton({ email }: { email: string }) {
  const [cooldown, setCooldown] = useState(0)
  const [resendLoading, setResendLoading] = useState(false)
  const [resendMsg, setResendMsg] = useState('')

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const handleResend = async () => {
    if (cooldown > 0 || !auth.currentUser) return
    setResendLoading(true)
    setResendMsg('')
    try {
      await sendEmailVerification(auth.currentUser)
      setResendMsg('Email resent!')
      setCooldown(60)
    } catch {
      setResendMsg('Could not resend. Try again later.')
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <div className="space-y-1">
      <button
        onClick={handleResend}
        disabled={cooldown > 0 || resendLoading}
        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition disabled:opacity-50"
      >
        {resendLoading ? 'Sending…' : cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend verification email'}
      </button>
      {resendMsg && <p className="text-xs text-center text-green-500">{resendMsg}</p>}
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11 0 19.7-8 19.7-20 0-1.3-.1-2.7-.3-4z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 19 13 24 13c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34 6.5 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-1.9 13.4-5l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.2 0-9.6-3-11.4-7.2l-6.6 5.1C9.5 39.5 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.6 4.6-4.9 6l6.2 5.2C40.7 35.5 44 30.2 44 24c0-1.3-.1-2.7-.4-4z"/>
    </svg>
  )
}

function firebaseError(code: string): string {
  const map: Record<string, string> = {
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/network-request-failed': 'Network error. Check your connection.',
    'auth/popup-closed-by-user': 'Sign-in popup was closed.',
    'auth/unauthorized-domain': 'Domain not authorized in Firebase. Please use localhost or add your IP to Firebase Console.',
  }
  return map[code] ?? null;
}