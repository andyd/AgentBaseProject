import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { ToastProvider } from '@/components/providers/toast-provider';
import { ErrorBoundary } from '@/components/common/error-boundary';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'WebApp - Modern Next.js Template',
    template: '%s | WebApp',
  },
  description:
    'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui. Start building your next web application with confidence.',
  keywords: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'shadcn/ui',
    'Web Development',
  ],
  authors: [{ name: 'WebApp Team' }],
  creator: 'WebApp Team',
  publisher: 'WebApp',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://webapp-template.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://webapp-template.vercel.app',
    title: 'WebApp - Modern Next.js Template',
    description:
      'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui.',
    siteName: 'WebApp',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebApp - Modern Next.js Template',
    description:
      'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui.',
    creator: '@webapp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorBoundary>
          <ThemeProvider defaultTheme="system" storageKey="ui-theme">
            {children}
            <ToastProvider />
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
