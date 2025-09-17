import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CoreX - AI Athlete Performance Analysis",
  description: "AI-powered athlete performance analysis system for Sports Authority of India",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#10b981",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CoreX" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full bg-background text-foreground overflow-x-hidden`}
      >
        <div className="flex flex-col h-full">
          {children}
        </div>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--color-bg-800)',
              color: 'var(--color-white)',
              border: '1px solid var(--color-olive-deep)',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
            },
            success: {
              style: {
                background: 'var(--color-bg-800)',
                color: 'var(--color-primary)',
                border: '1px solid var(--color-primary)',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(202, 245, 84, 0.2)',
              },
            },
            error: {
              style: {
                background: 'var(--color-bg-800)',
                color: '#ff6b6b',
                border: '1px solid #ff6b6b',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(255, 107, 107, 0.2)',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
