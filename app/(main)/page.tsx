import type { Metadata } from 'next'
import Home from './Home/home'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to the home page',
}

export default function HomePage() {
  return <Home />
}