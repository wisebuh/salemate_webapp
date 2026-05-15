import type { Metadata } from 'next'
import DashboardPage from './DashboardPage'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your dashboard',
}

export default function ForgotPasswordPage() {
  return <DashboardPage />
}