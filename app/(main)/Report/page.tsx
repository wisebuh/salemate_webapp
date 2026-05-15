import type { Metadata } from 'next'
import ReportPage from './ReportPage'

export const metadata: Metadata = {
  title: 'Report',
  description: 'Your report',
}

export default function Report() {
  return <ReportPage />
}
