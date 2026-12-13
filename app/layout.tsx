import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s – rezza.io',
    default: 'UI pattern library for Generative AI product - Usage.so',
  },
  description: 'A comprehensive guides for designing UX for AI-powered products',
  openGraph: {
    title: 'UI pattern library for Generative AI product - Usage.so',
    description: 'A comprehensive guides for designing UX for AI-powered products',
    url: 'https://aiux.rezza.io',
    siteName: 'Rezza',
    images: [
      {
        url: 'https://aiux.rezza.io/og',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://aiux.rezza.io/og'],
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <head>
        <Script
          async
          src='https://www.googletagmanager.com/gtag/js?id=G-9X0JZENRVR'
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9X0JZENRVR');
          `}
        </Script>
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}