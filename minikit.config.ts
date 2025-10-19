import { MiniAppManifest } from '@coinbase/minikit-js';

const manifest: MiniAppManifest = {
    name: 'Time Capsule',
    subtitle: 'Send messages to your future self',
    description: 'Create time capsules that open in the future. Write messages to yourself and set when they should be revealed.',
    icon: {
        svg: '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" rx="40" fill="url(#grad)"/><defs><linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" /><stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" /></linearGradient></defs><text x="100" y="130" font-size="80" text-anchor="middle" fill="white">🕰️</text></svg>',
    },
    splashBackgroundColor: '#7c3aed',
    homeUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://your-app.vercel.app',
    accountAssociation: {
        // This will be filled after signing
        header: '',
        payload: '',
        signature: ''
    }
};

export default manifest;

// ===================================
// FILE: .env.example
// ===================================
# Copy this to.env.local
NEXT_PUBLIC_APP_URL = https://your-vercel-app.vercel.app

// ===================================
// FILE: app/layout.tsx
// ===================================
import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Time Capsule - Farcaster Mini App',
    description: 'Send messages to your future self',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang= "en" >
        <body className={ inter.className }> { children } </body>
            </html>
  )
}
