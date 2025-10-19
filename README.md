# Time Capsule - Farcaster Mini App

Send messages to your future self! 🕰️

## Features
- ✅ Create time capsules with custom messages
- ✅ Choose when they open (1 day to 5 years)
- ✅ Beautiful UI with animations
- ✅ Fully responsive
- ✅ Works as Farcaster Mini App

## Deployment Steps

### 1. Setup Vercel Account
- Go to https://vercel.com
- Sign up/Login with GitHub

### 2. Deploy to Vercel
- Fork this repository
- In Vercel, click "New Project"
- Import your repository
- Click "Deploy"

### 3. Configure Environment Variables
After deployment:
- Go to your Vercel project settings
- Add environment variable:
  - NEXT_PUBLIC_APP_URL = your-app-url.vercel.app

### 4. Sign Your Manifest
- Go to https://base.dev/preview
- Navigate to "Account Association" tab
- Paste your domain (your-app-url.vercel.app)
- Click "Verify" and sign with your Farcaster wallet
- Copy the accountAssociation object

### 5. Update minikit.config.ts
- Update the accountAssociation object with your signed data
- Push changes to production

### 6. Test Your App
- Go to https://base.dev/preview
- Add your app URL
- Click launch to test

### 7. Publish to Farcaster
- Cast about your app with the link
- Users can launch it as a mini app!

## Local Development
```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Tech Stack
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Coinbase MiniKit

## Support
Built for Farcaster ecosystem 💜