import type { Metadata } from 'next'
import SignUpForm from './signUpForm'

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Sign up for an account',
}

export default function SignUpPage() {
  return <SignUpForm />
}