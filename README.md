# Domain Manager

A powerful domain management SaaS application for tracking domain registrations and their WHOIS information, built with Next.js, Firebase, and designed with a mobile-first approach.

## Features

- **User Authentication**: Secure Firebase authentication with email/password
- **Personal Dashboard**: Each user has their own private domain portfolio
- **Domain Management**: Add, remove, and track multiple domains
- **WHOIS Data**: Automatically fetch and display domain registration details:
  - Registrar information
  - Creation date
  - Expiration date
  - Domain status
  - Name servers
- **Expiration Alerts**: Visual indicators for domains expiring soon (within 30 days)
- **Mobile-First Design**: Optimized for mobile devices with responsive layout
- **Cloud Storage**: Secure Firebase Firestore database for persistent data
- **Refresh Functionality**: Re-fetch WHOIS data on demand
- **SEO Optimized**: Complete meta tags and structured data for search engines

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Styling**: Tailwind CSS, Heroicons
- **WHOIS Data**: whois-json package
- **Date Handling**: date-fns

## Firebase Setup

### 1. Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `domainmanager`
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Authentication

1. In your Firebase project, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** authentication
3. Under **Authorized domains**, add:
   - `localhost` (for development)
   - `domainmanager-self.vercel.app` (for production)

### 3. Set up Firestore Database

1. Go to **Firestore Database** → **Create database**
2. Choose **Start in test mode** (we'll set up proper rules later)
3. Select a location closest to your users
4. Click "Done"

### 4. Get Firebase Configuration

1. Go to **Project Settings** (gear icon) → **General** tab
2. Scroll down to "Your apps" and click **Web** icon (`</>`)
3. Register your app with name: `Domain Manager`
4. Copy the Firebase configuration object

### 5. Configure Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Update `.env.local` with your Firebase configuration:
   ```bash
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=domainmanager.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=domainmanager
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=domainmanager.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
   ```

### 6. Set up Firestore Security Rules

In the Firebase Console, go to **Firestore Database** → **Rules** and replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Users can access their own domains
      match /domains/{domainId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

Click **Publish** to save the rules.

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** (see Firebase setup above)

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Sign up/Sign in**: Create an account or sign in with your email and password
2. **Access your dashboard**: After authentication, you'll be redirected to your personal dashboard
3. **Add a domain**: Enter a domain name (e.g., `example.com`) in the input field and click "Add Domain"
4. **View domain info**: The app will automatically fetch and display WHOIS information
5. **Refresh data**: Click the refresh icon on any domain card to update WHOIS information
6. **Remove domains**: Click the delete icon to remove a domain from your list
7. **Secure data**: All your domains are stored securely in your personal Firebase account

## Architecture

The application is structured for easy extension:

```
├── app/
│   ├── api/whois/route.ts    # API endpoint for WHOIS data
│   ├── dashboard/page.tsx    # Protected user dashboard
│   ├── login/page.tsx        # Authentication page
│   ├── layout.tsx            # Root layout with auth provider
│   └── page.tsx              # SEO-optimized landing page
├── components/
│   ├── DomainCard.tsx        # Individual domain display component
│   └── DomainForm.tsx        # Domain input form component
├── contexts/
│   └── AuthContext.tsx       # Firebase authentication context
├── lib/
│   ├── firebase.ts           # Firebase configuration
│   ├── storage.ts            # Local storage utilities (legacy)
│   └── whois.ts              # WHOIS data fetching client
└── types/
    └── domain.ts             # TypeScript type definitions
```

## Deployment

### Production Environment Variables

For production deployment on Vercel, set these environment variables:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_production_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=domainmanager.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=domainmanager
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=domainmanager.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_production_app_id
```

### Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set the environment variables in Vercel dashboard
3. Deploy automatically on each push to main branch

Production URL: https://domainmanager-self.vercel.app

## Future Enhancements

This architecture is designed to easily support future features:

- **Email Notifications**: Automated alerts for expiring domains
- **Paid Plans**: Premium features and usage limits
- **Domain Monitoring**: Track domain changes and renewals
- **Export Functionality**: Export domain lists and reports
- **API Integration**: Connect with domain registrars for automated renewals
- **Team Features**: Share domain portfolios with team members
- **Advanced Analytics**: Domain performance tracking and insights

## Development

- **Linting**: `npm run lint`
- **Type Checking**: Build the project to check types
- **Production Build**: `npm run build && npm start`

## Security Features

- **Firebase Authentication**: Secure user authentication with email/password
- **Firestore Security Rules**: Database-level security ensuring users can only access their own data
- **Environment Variables**: Sensitive configuration stored securely
- **Client-side Protection**: Authentication state management and route protection

## Notes

- WHOIS data is fetched server-side via API routes to avoid CORS issues
- Domain data is stored securely in Firebase Firestore with user-specific access
- Firebase Authentication provides secure user management
- Mobile-first responsive design optimized for touch interfaces
- SEO optimized with comprehensive meta tags and structured data
