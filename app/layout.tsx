import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Domain Manager - Track Your Domains Like a Pro",
  description: "Manage domain registrations, monitor expiration dates, and get WHOIS information all in one powerful dashboard. Never lose a domain again.",
  keywords: "domain management, domain tracking, whois lookup, domain expiration, domain monitoring",
  authors: [{ name: "Domain Manager Team" }],
  openGraph: {
    title: "Domain Manager - Track Your Domains Like a Pro",
    description: "Manage domain registrations, monitor expiration dates, and get WHOIS information all in one powerful dashboard.",
    url: "https://domainmanager-self.vercel.app",
    siteName: "Domain Manager",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Domain Manager - Track Your Domains Like a Pro",
    description: "Manage domain registrations, monitor expiration dates, and get WHOIS information all in one powerful dashboard.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
