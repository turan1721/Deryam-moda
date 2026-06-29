import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'DERYAM MODA | Kendi stilini yarat', description: 'Premium Türkçe moda e-ticaret sitesi.' }
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="tr"><body>{children}</body></html> }
