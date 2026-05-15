import type { Metadata } from 'next'
import SalesPage from './SalesPage'

export const metadata: Metadata = {
  title: 'Sales',
  description: 'Your sales',
}


export default function Sales() {
  return <SalesPage />
}
