# Domain Manager

A simple micro SaaS web application for tracking domain registrations and their WHOIS information, built with Next.js and designed mobile-first.

## Features

- **Domain Management**: Add, remove, and track multiple domains
- **WHOIS Data**: Automatically fetch and display domain registration details:
  - Registrar information
  - Creation date
  - Expiration date
  - Domain status
  - Name servers
- **Expiration Alerts**: Visual indicators for domains expiring soon (within 30 days)
- **Mobile-First Design**: Optimized for mobile devices with responsive layout
- **Local Storage**: Persist domain data in browser storage (no authentication required)
- **Refresh Functionality**: Re-fetch WHOIS data on demand

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS
- **WHOIS Data**: whois-json package
- **Date Handling**: date-fns
- **Storage**: Browser localStorage

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Add a domain**: Enter a domain name (e.g., `example.com`) in the input field and click "Add Domain"
2. **View domain info**: The app will automatically fetch and display WHOIS information
3. **Refresh data**: Click the refresh icon on any domain card to update WHOIS information
4. **Remove domains**: Click the delete icon to remove a domain from your list

## Architecture

The application is structured for easy extension:

```
├── app/
│   ├── api/whois/route.ts    # API endpoint for WHOIS data
│   └── page.tsx              # Main dashboard page
├── components/
│   ├── DomainCard.tsx        # Individual domain display component
│   └── DomainForm.tsx        # Domain input form component
├── lib/
│   ├── storage.ts            # Local storage utilities
│   └── whois.ts              # WHOIS data fetching client
└── types/
    └── domain.ts             # TypeScript type definitions
```

## Future Enhancements

This architecture is designed to easily support future features:

- **User Authentication**: Add user accounts and domain ownership
- **Notifications**: Email/SMS alerts for expiring domains
- **Paid Plans**: Premium features and usage limits
- **Domain Monitoring**: Track domain changes and renewals
- **Export Functionality**: Export domain lists and reports
- **API Integration**: Connect with domain registrars for automated renewals

## Development

- **Linting**: `npm run lint`
- **Type Checking**: Build the project to check types
- **Production Build**: `npm run build && npm start`

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Notes

- WHOIS data is fetched server-side via API routes to avoid CORS issues
- Domain data is stored locally in browser storage
- No authentication required for the initial version
- Mobile-first responsive design optimized for touch interfaces
